export enum EAviationType {
  ARRIVAL = "arrival",
  DEPARTURE = "departure"
}

export interface IFlight {
  number: string
  iataNumber: string
  icaoNumber: string
}

interface IAirline {
  name: string
  iataCode: string
  icaoCode: string
}

export interface IAirportInfo {
  delay?: number
  iataCode: string
  icaoCode: string
  scheduledTime: string
  estimatedTime?: string
}

export interface IFlightPayload {
  arrIata: string
  depIata: string
  flightIata: string
}

export interface IFutureFlightPayload {
  date: string
  iataCode: string
  type: EAviationType

  flight_num?: string
  airline_iata?: string
}

export interface IAircraftInfo {
  icao24: string
  icaoCode: string
  iataCode: string
  regNumber: string
}

export interface IFutureFlightResponse extends IFlightResponse {
  weekday: string
}

export interface IAirportsResponse {
  GMT: number
  nameAirport: string
  nameCountry: string
  codeIataCity: string
  codeIataAirport: string
  codeIcaoAirport: string
  codeIso2Country: string
}

export interface IFlightResponse {
  flight: IFlight
  airline: IAirline
  arrival: IAirportInfo
  departure: IAirportInfo
  aircraft: IAircraftInfo
  status: string
}

export interface IFlightHistoryPayload {
  code: string
  type: EAviationType

  date_to?: string
  date_from?: string
  flight_num?: string
  airline_iata?: string
}

export interface IFlightHistoryResponse extends IFlightResponse {}
