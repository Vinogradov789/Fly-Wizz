import { EAirlines } from "enums";
import { IMap } from "./common";

export enum EResultVariant {
  LESS_THAN_30_MINUTES = "LESS_THAN_30_MINUTES",
  BETWEEN_30_AND_60_MINUTES = "BETWEEN_30_AND_60_MINUTES",
  BETWEEN_60_AND_120_MINUTES = "BETWEEN_60_AND_120_MINUTES",
  OVER_120_MINUTES_OR_CANCELLED = "OVER_120_MINUTES_OR_CANCELLED",
}

export const CodeSharesSupport = [
  EAirlines.BA,
  EAirlines.AY,
];

export const WizzAirCodes = [
  EAirlines.W4, 
  EAirlines.W6, 
  EAirlines.W9, 
  EAirlines.WMT,
];

export const WizzAirCodesMap = {
  [EAirlines.WMT]: EAirlines.W4,
  [EAirlines.WZZ]: EAirlines.W6,
  [EAirlines.WUK]: EAirlines.W9,
}

export type IPredictDelay = [
  {
    id: string
    probability: string
    result: EResultVariant.LESS_THAN_30_MINUTES
  },
  {
    id: string
    probability: string
    result: EResultVariant.BETWEEN_30_AND_60_MINUTES
  },
  {
    id: string
    probability: string
    result: EResultVariant.BETWEEN_60_AND_120_MINUTES
  },
  {
    id: string
    probability: string
    result: EResultVariant.OVER_120_MINUTES_OR_CANCELLED
  }
];

export interface IGeneralized {
  generalizedCount: number 
  generalizedDelay: number
  generalizedUnknowCount: number
  generalizedCancelationCount: number
}

export interface IHistoryPrediction {
  delay: number
  count: number
  unknowCount: number
  cancelationCount: number
  lessThan30Count?: number
  between30And60Count?: number
  between60And120Count?: number
  over120OrCancelledCount?: number
}

export interface IAirports {
  label: string
  value: string
}

export interface IGetAirportsParams {
  query: string
}

export type IHistoryPredictionMap = IGeneralized & IMap<IHistoryPrediction>

export interface IBaseFlightParams {
  /* Flight */
  airlineCode: string
  flightNumber: string

  /* Airport Params */
  arrivalCode: string
  departureCode: string
}

