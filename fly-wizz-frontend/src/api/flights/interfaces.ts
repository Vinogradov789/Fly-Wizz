import {
  IFlyFlight,
  EResultVariant,
} from "interfaces";

export interface IAirportsResponse {
  fs: string
  iata: string
  icao: string
  name: string
  city: string
  active: boolean
  latitude: number
  cityCode: string
  stateCode: string
  longitude: number
  localTime: string
  weatherUrl: string
  regionName: string
  countryCode: string
  countryName: string
  elevationFeet: number
  delayIndexUrl: string
  utcOffsetHours: number
  classification: number
  timeZoneRegionName: string
}

export interface IGetFlightsParams {
  max: number
  type: number
  stops: number
  adults: number
  service: string
  airlineCode: string
  arrivalCode: string
  departureCode: string
  scheduledArrivalDate: string
}

export interface IPredictDelayParams {
  duration: string
  carrierCode: string
  airlineCode: string
  flightNumber: string
  aircraftCode: string
  arrivalAirportCode: string
  departureAirportCode: string
  scheduledArrivalDate: string
  scheduledDepartureDate: string
}

export type IGetFlightsResponse = Record<EResultVariant, IFlyFlight[]>

export interface IPredictDelayResponse {}
