import {
  IBaseFlightParams,
  IHistoryPredictionMap
} from "interfaces";

export enum EStatus {
  LANDED = "landed",
  UNKNOWN = "unknown",
  CANCELLED = "cancelled",
}

export interface IGeneralizedMap {
  cancelationCount: number
  generalizedDelay: number
  generalizedUnknowCount: number
  generalizedCancelationCount: number
}

export interface IHistoryMap {
  delay: number
  count: number
  unknowCount: number
  cancelationCount: number
  lessThan30Count?: number
  between30And60Count?: number
  between60And120Count?: number
  over120OrCancelledCount?: number
}

export interface IPredictParams extends IBaseFlightParams {
  oftenDelay: boolean
  calculateMap?: boolean
  calculateRealtime?: boolean
  map: IHistoryPredictionMap
}

export interface IHistoryParams {
  arrivalCode: string
  airlineCode: string
  departureCode: string

  date_to?: string
  date_from?: string
  flightNumber?: string
}
