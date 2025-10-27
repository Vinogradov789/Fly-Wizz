import { ESection } from "pages/SkyCast/Prediction/interfaces";

export enum EResultVariant {
  LESS_THAN_30_MINUTES = "LESS_THAN_30_MINUTES",
  BETWEEN_30_AND_60_MINUTES = "BETWEEN_30_AND_60_MINUTES",
  BETWEEN_60_AND_120_MINUTES = "BETWEEN_60_AND_120_MINUTES",
  OVER_120_MINUTES_OR_CANCELLED = "OVER_120_MINUTES_OR_CANCELLED",
}

export enum ESupportedAirlineCodes {
  W6 = "W6",
  FR = "FR",
  U2 = "U2",
  W9 = "W9",
  W4 = "W4",
  BA = "BA",
  AY = "AY",
}

type TTime = string

interface IAirport {
  id: string
  time: TTime
  name: string
}

export interface IAirportInfo {
  airport: {
    id: string
    name: string
  };
  city: string
  country: string
  country_code: string
  image: string
  thumbnail: string
}

export interface IAirportData {
  departure: IAirportInfo[]
  arrival: IAirportInfo[]
}

export interface IArrivalDate {
  dateUtc: string
  dateLocal: string
}

export interface IDepartureDate {
  dateUtc: string
  dateLocal: string
}

export enum EStatus {
  L = "L",
  U = "U",
  C = "C",
  D = "D",
  S = "S",
  R = "R",
  DN = "DN",
  NO = "NO",
}

export const StatusMap: Record<EStatus, string> = {
  [EStatus.L]: "Landed",
  [EStatus.U]: "Unknown",
  [EStatus.C]: "Canceled",
  [EStatus.D]: "Diverted",
  [EStatus.S]: "Scheduled",
  [EStatus.R]: "Redirected",
  [EStatus.DN]: "Data Needed",
  [EStatus.NO]: "Not Operational",
}

export interface IFlyFlight {
  stops: number
  status: EStatus
  section: ESection
  isWetlease: boolean
  arrivalTime: string
  serviceType: string
  flightNumber: string
  departureTime: string
  referenceCode: string
  delayProbability: string
  arrivalAirportFsCode: string
  departureAirportFsCode: string
  cancelationProbability: string
  flightEquipmentIataCode: string

  arrivalDate: IArrivalDate
  departureDate: IDepartureDate
  carrierFsCode: ESupportedAirlineCodes 

  codeshares: string[]
  serviceClasses: string[]
  trafficRestrictions: string[]
}