import { v4 as uuid } from "uuid";

import {
  ERoute,
  GoogleService,
  IPredictDelay,
  CiriumService,
  EResultVariant,
} from "services";

import { FlightStatus } from "services/flights/cirium/interfaces";

import {
  IFlightsParams,
  IPredictParams,
  IFlightsResponse,
} from "../interfaces";

import { 
  splitDate, 
  multipleFilters 
} from "utils";

import { CiriumController } from "./cirium";
import { AviationController } from "./aviation";
import { IHistoryPredictionMap } from "interfaces";
import { CalculationController } from "./calculation.controller";
import { AirlinesDelayMapController } from "controllers/aggregations/controllers/maps";

export class FlightsController {
  cirimSerivce = new CiriumService();
  googleService = new GoogleService();

  ciriumController = new CiriumController();
  aviationController = new AviationController();
  calculationController = new CalculationController();

  private calcCancelProb({
    base,
    delay,
    weight,
    coeffs,
    section,
  }: any): string {
    if (base === 0) {
      return Math.min(Math.round(delay * coeffs[section]), 100).toString();
    }

    return Math.min(Math.min(base + weight, 100) + Math.round(delay * coeffs[section]), 100).toString();
  }

  async predictDelay(params: IPredictParams): Promise<IPredictDelay> {
    const { map, flightNumber } = params;

    const flight = map[flightNumber] || {
      delay: map.generalizedDelay,
      count: map.generalizedCount,
      unknowCount: map.generalizedUnknowCount || 0,
      cancelationCount: map.generalizedCancelationCount || 0,
    };

    const count = flight.count > 0 ? flight.count : 1;

    const baseCancelationProbability = Math.round(
      ((flight.cancelationCount + flight.unknowCount) / count) * 100
    );

    const generalizedUnknowCount = map.generalizedUnknowCount || 0;
    const generalizedCancelationCount = map.generalizedCancelationCount || 0;
    const generalizedCount = map.generalizedCount > 0 ? map.generalizedCount : 1;

    const generalizedCancelationProbability = Math.round(
      ((generalizedCancelationCount + generalizedUnknowCount) / generalizedCount) * 100
    );

    const lessThan30 = flight.lessThan30Count || 0;
    const between30And60 = flight.between30And60Count || 0;
    const between60And120 = flight.between60And120Count || 0;
    const over120OrCancelled = flight.over120OrCancelledCount || 0;

    const sectionCoefficients = {
      [EResultVariant.LESS_THAN_30_MINUTES]: 0.00,
      [EResultVariant.BETWEEN_30_AND_60_MINUTES]: 0.10,
      [EResultVariant.BETWEEN_60_AND_120_MINUTES]: 0.15,
      [EResultVariant.OVER_120_MINUTES_OR_CANCELLED]: 0.20,
    };

    return [
      {
        id: uuid(),
        result: EResultVariant.LESS_THAN_30_MINUTES,
        cancelationProbability: this.calcCancelProb({
          weight: 0,
          coeffs: sectionCoefficients,
          base: baseCancelationProbability,
          section: EResultVariant.LESS_THAN_30_MINUTES,
          delay: Math.round((lessThan30 / count) * 100),
        }),
        delayProbability: Math.round((lessThan30 / count) * 100).toString(),
        generelizedCancelationProbability: generalizedCancelationProbability.toString(),
      },
      {
        id: uuid(),
        result: EResultVariant.BETWEEN_30_AND_60_MINUTES,
        cancelationProbability: this.calcCancelProb({
          weight: 8,
          coeffs: sectionCoefficients,
          base: baseCancelationProbability,
          section: EResultVariant.BETWEEN_30_AND_60_MINUTES,
          delay: Math.min(Math.round((between30And60 * 1.3 / count) * 100), 100),
        }),
        generelizedCancelationProbability: generalizedCancelationProbability.toString(),
        delayProbability: Math.min(Math.round((between30And60 * 1.3 / count) * 100), 100).toString(),
      },
      {
        id: uuid(),
        result: EResultVariant.BETWEEN_60_AND_120_MINUTES,
        cancelationProbability: this.calcCancelProb({
          weight: 18,
          coeffs: sectionCoefficients,
          base: baseCancelationProbability,
          section: EResultVariant.BETWEEN_60_AND_120_MINUTES,
          delay: Math.min(Math.round((between60And120 * 1.4 / count) * 100), 100),
        }),
        generelizedCancelationProbability: generalizedCancelationProbability.toString(),
        delayProbability: Math.min(Math.round((between60And120 * 1.4 / count) * 100), 100).toString(),
      },
      {
        id: uuid(),
        result: EResultVariant.OVER_120_MINUTES_OR_CANCELLED,
        cancelationProbability: this.calcCancelProb({
          weight: 23,
          coeffs: sectionCoefficients,
          base: baseCancelationProbability,
          section: EResultVariant.OVER_120_MINUTES_OR_CANCELLED,
          delay: Math.min(Math.round((over120OrCancelled * 2.0 / count) * 100), 100),
        }),
        generelizedCancelationProbability: generalizedCancelationProbability.toString(),
        delayProbability: Math.min(Math.round((over120OrCancelled * 2.0 / count) * 100), 100).toString(),
      },
    ];
  }

  async getFlights(params: IFlightsParams): Promise<IFlightsResponse> {
    const categorizedFlights: IFlightsResponse = {
      [EResultVariant.LESS_THAN_30_MINUTES]: [],
      [EResultVariant.BETWEEN_30_AND_60_MINUTES]: [],
      [EResultVariant.BETWEEN_60_AND_120_MINUTES]: [],
      [EResultVariant.OVER_120_MINUTES_OR_CANCELLED]: [],
    };

    const arrivalFlights = await this.cirimSerivce.getFlightsStats({
      ...params,
      route: ERoute.ARR,
      ...splitDate(params.scheduledArrivalDate)
    });

    const flights = arrivalFlights
      .flightStatuses
      .reduce<FlightStatus[]>((acc, flight) => multipleFilters(acc, flight, params), []);

    const map: IHistoryPredictionMap = await AirlinesDelayMapController.getCalculated(params); 

    if (!map) return categorizedFlights;
    
    for (const flight of flights) {
      const predictedDelay = await this.predictDelay({ 
        map,
        flightNumber: `${flight.carrierFsCode}${flight.flightNumber}`,
      });

      const maxProbabilityResult = predictedDelay.reduce((max, curr) => {
        return parseFloat(curr.delayProbability) > parseFloat(max.delayProbability) ? curr : max;
      });

      categorizedFlights[maxProbabilityResult.result].push({
        ...flight,
        delayProbability: maxProbabilityResult.delayProbability, 
        cancelationProbability: maxProbabilityResult.cancelationProbability,
        generelizedCancelationProbability: maxProbabilityResult.generelizedCancelationProbability,
      });
    }

    for (const category in categorizedFlights) {
      categorizedFlights[category as EResultVariant].sort((a, b) => {
        const aTime = new Date(a.arrivalDate.dateUtc).getTime();
        const bTime = new Date(b.departureDate.dateUtc).getTime();

        return aTime - bTime;
      });
    }

    return categorizedFlights;
  }
}
