import {
  IPredictDelay,
  IPublishedArrival,
  IActualGateArrival,
  IPublishedDeparture,
  IActualGateDeparture,
} from "services";

import { IMap } from "interfaces";
import { EDatabase, EServices } from "enums";
import { EAggregatedTime, EAggregatedAirlines } from "entities";

export interface IPrepareMap {
  airlineCode: string
  arrivalCode: string
  flightNumber: string
  departureCode: string
}

export interface ICalculateMap extends IProcessRoute {
  date_to: string
  date_from: string
}

export interface IGeneralizing {
  airlineCode: string
}

export interface IGetCalculated {
  airlineCode: string
  arrivalCode: string
  departureCode: string
}

export interface IProcessRoutes {
  airlineCode: string
}

export interface IProcessRoute {
  airlineCode: string
  arrivalCode: string
  departureCode: string
}

export interface IAggregateParams {
  max: number
  adults: number
  service: EServices
  arrivalCode: string
  historyMap?: IMap<any>
  departureCode: string
  departureDate: string
  collection: EDatabase
  airline: EAggregatedAirlines
  dateRangeType: EAggregatedTime
}

export interface IAggregateGetFlights {
  max: number
  adults: number
  service: EServices
  arrivalCode: string
  departureCode: string
  departureDate: string
  collection: EDatabase
}

export interface IAggregateMapParams {
  airline: string
  arrivalCode: string
  historyMap?: IMap<any>
  departureCode: string
  departureDate: string
  flightNumber?: string
}

export interface ICompleteAggregationParams {
  collection: EDatabase
  airline: EAggregatedAirlines
  dateRangeType: EAggregatedTime
}

export interface IAnalyzeParams {
  prediction: IPredictDelay
  publishedArrival: IPublishedArrival
  actualGateArrival: IActualGateArrival
  publishedDeparture: IPublishedDeparture
  actualGateDeparture: IActualGateDeparture
}

interface IRoute {
  arrivalCode: string
  departureCode: string
}

export interface ICoverRoutesParams {
  routes: IRoute[]
  airlineCode: string
  scheduledArrivalDate: string
  scheduledDepartureDate: string
}

export const DefaultKeys = [
  "generalizedDelay", 
  "generalizedCancelationCount",
  "generalizedCancelationPercentage"
];