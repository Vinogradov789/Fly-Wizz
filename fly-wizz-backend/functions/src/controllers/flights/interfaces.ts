import { EResultVariant } from "services";
import { EServices, ETravelClass } from "enums";
import { FlightStatus } from "services/flights/cirium/interfaces";
import { IBaseFlightParams, IHistoryPredictionMap } from "interfaces";

export enum ECalculatedType {
  ROUTE_GENERALIZED = "ROUTE_GENERALIZED",
  AIRLINE_GENERALIZED = "AIRLINE_GENERALIZED",
  FLIGHT_NUMBER_GENERALIZED = "FLIGHT_NUMBER_GENERALIZED",
}

export interface IFlightProbability extends FlightStatus {
  delayProbability: string
  cancelationProbability: string
  generelizedCancelationProbability: string
}

export interface IAirportsParams {
  city: string
}

export interface IPredictParams {
  flightNumber: string
  map: IHistoryPredictionMap
}

export interface IFlightsParams extends Omit<IBaseFlightParams, 'flightNumber'> {
  service: EServices
  airlineCode: string
  scheduledArrivalDate: string
  scheduledDepartureDate: string

  stops?: number
  adults?: number
  infants?: number
  children?: number
  returnDate?: string
  currencyCode?: string
  travelClass?: ETravelClass
}

export type IFlightsResponse = Record<EResultVariant, IFlightProbability[]>
