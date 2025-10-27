import { IPredictDelay } from "services";

export enum EAggregationStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED"
}

export enum EAggregatedAirlines {
  BA = "BA",
  EJ = "EJ",
  RA = "RA",
  WA = "WA",
}

export enum EAggregatedTime {
  ONE_DAY = "one-day",
  ONE_WEEK = "one-week",
  ONE_MONTH = "one-month",
}

interface IArrival {
  date: string
  time: string
  actualTime: string|null
}

interface IDeparture {
  date: string
  time: string
  actualTime: string|null
}

export interface IAggregationFlight {
  id: string
  aircraftCode: string
  flightNumber: string
  departureDate: string

  arrival: IArrival
  departure: IDeparture
  prediction: IPredictDelay
  status: EAggregationStatus
}

export interface IAirlineAggregation {
  [EAggregatedTime.ONE_DAY]: IAggregationFlight
  [EAggregatedTime.ONE_WEEK]: IAggregationFlight
  [EAggregatedTime.ONE_MONTH]: IAggregationFlight
}

export interface IAggregationDTO {
  [EAggregatedAirlines.EJ]: IAirlineAggregation
  [EAggregatedAirlines.BA]: IAirlineAggregation
  [EAggregatedAirlines.RA]: IAirlineAggregation
  [EAggregatedAirlines.WA]: IAirlineAggregation
}
