import {
  EAviationType,
  CiriumService,
  IAirportsResponse,
  AviationEdgeService,
  AviationWeatherService,
} from "services";

import {
  EStatus,
  IHistoryMap,
  IHistoryParams,
} from "./interfaces";

import { EAirlines } from "enums";
import { IAirportsParams } from "controllers";
import { IMap, IHistoryPredictionMap, WizzAirCodes } from "interfaces";

export class AviationController {
  ciriumService = new CiriumService();
  aviationEdgeService = new AviationEdgeService();
  aviationWeatherService = new AviationWeatherService();

  async getAirports(params: IAirportsParams): Promise<IAirportsResponse> {
    const { city } = params;

    return this.aviationEdgeService.getAirports(city);
  }

  async getHistoricalPrediction(params: IHistoryParams): Promise<IHistoryPredictionMap> {
    const arrival = await this.aviationEdgeService.getFlightHistoryData({
      code: params.arrivalCode,
      type: EAviationType.ARRIVAL,
      ...(params.date_to ? { date_to: params.date_to } : {}),
      ...(params.date_from ? { date_from: params.date_from } : {}),
    }) ?? [];

    let arrivalMap: IMap<IHistoryMap> = {};

    for (const history of arrival) {
      const isWizzParams = WizzAirCodes.includes(params.airlineCode.toUpperCase() as EAirlines);

      const isWizzHistory = Boolean(
        history.airline.iataCode.includes(EAirlines.W4)
        || history.airline.iataCode.includes(EAirlines.W6) 
        || history.airline.iataCode.includes(EAirlines.W9)
        || history.airline.iataCode.includes(EAirlines.WZZ)
        || history.airline.iataCode.includes(EAirlines.WUK)
        || history.airline.iataCode.includes(EAirlines.WMT) 
      );

      const isEqualAirline = history.airline.iataCode.toLowerCase() === params.airlineCode.toLowerCase(); 

      const isMashed = Boolean(isWizzParams && isWizzHistory);

      const flightNumber = !isMashed 
        ? history.flight.iataNumber.toUpperCase()
        : params.airlineCode + history.flight.number;

      if (
        (!isMashed && !isEqualAirline) ||
        history.arrival.iataCode.toLowerCase() !== params.arrivalCode.toLowerCase() ||
        history.departure.iataCode.toLowerCase() !== params.departureCode.toLowerCase()  
      ) continue;

      const isUnknow = EStatus.UNKNOWN === history.status.toLocaleLowerCase();
      const isCancelled = EStatus.CANCELLED === history.status.toLocaleLowerCase();

      const delay = (Number(history.departure.delay) || 0) + (Number(history.arrival.delay) || 0);

      let lessThan30 = 0, 
      between30And60 = 0,
      between60And120 = 0, 
      over120OrCancelled = 0;

      if (delay <= 30) lessThan30 = 1;
      else if (delay <= 60) between30And60 = 1;
      else if (delay <= 120) between60And120 = 1;
      else {
        over120OrCancelled = 1;
      } 

      if (isUnknow || isCancelled) over120OrCancelled = 1; 

      if (arrivalMap[flightNumber]) {
        arrivalMap[flightNumber] = {
          ...arrivalMap[flightNumber],
          count: arrivalMap[flightNumber].count + 1,
          delay: arrivalMap[flightNumber].delay + delay,

          unknowCount: (arrivalMap[flightNumber].unknowCount || 0) + (isUnknow ? 1 : 0),
          cancelationCount: (arrivalMap[flightNumber].cancelationCount || 0) + (isCancelled ? 1 : 0),

          lessThan30Count: (arrivalMap[flightNumber].lessThan30Count || 0) + lessThan30,
          between30And60Count: (arrivalMap[flightNumber].between30And60Count || 0) + between30And60,
          between60And120Count: (arrivalMap[flightNumber].between60And120Count || 0) + between60And120,
          over120OrCancelledCount: (arrivalMap[flightNumber].over120OrCancelledCount || 0) + over120OrCancelled,
        }
      } else {
        arrivalMap[flightNumber] = {
          delay,
          count: 1,

          unknowCount: isUnknow ? 1 : 0,
          cancelationCount: isCancelled ? 1 : 0,

          lessThan30Count: lessThan30,
          between30And60Count: between30And60,
          between60And120Count: between60And120,
          over120OrCancelledCount: over120OrCancelled,
        };
      }
    }

    let generalizedCount = 0;
    let generalizedDelay = 0;
    let generalizedUnknowCount = 0;
    let generalizedCancelationCount = 0;

    for (const flightNumber in arrivalMap) {
      generalizedCount += arrivalMap[flightNumber].count;
      generalizedDelay += arrivalMap[flightNumber].delay;
      generalizedUnknowCount += arrivalMap[flightNumber].unknowCount || 0;
      generalizedCancelationCount += arrivalMap[flightNumber].cancelationCount || 0;
    }

    return {
      ...arrivalMap,
      generalizedCount,
      generalizedDelay,
      generalizedUnknowCount,
      generalizedCancelationCount,
    } as IHistoryPredictionMap;
  }
}
