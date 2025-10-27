type TTime = string

export enum ECurrency {
  USD = "USD"
}

export enum EHl {
  EN = "en"
}

export enum EGoogleType {
  ONE_WAY = 2,
  ROUND_TRIP = 1,
  MULTI_CITY = 3,
}

export enum EEngine {
  GOOGLE_ENGINE = "google_flights"
}

export interface IFlightsPayload {
  type: EGoogleType
  arrival_id: string
  departure_id: string
  outbound_date: string

  return_date?: string
  include_airlines?: string
  exclude_airlines?: string
}

export interface IFlightsResponse {
  best_flights: IBestFlight[]
  other_flights: IOtherFlight[]
}

interface IAirport {
  id: string
  time: TTime
  name: string
}

interface IFlight {
  airline: string
  legroom: string
  duration: number
  airplane: string
  overnight?: boolean
  extensions: string[]
  airline_logo: string
  travel_class: string
  flight_number: string
  arrival_airport: IAirport
  departure_airport: IAirport
  ticket_also_sold_by?: string[]
  often_delayed_by_over_30_min?: boolean
}

interface ILayover {
  id: string
  name: string
  duration: number
  overnight?: boolean
}

export interface IBestFlight {
  type: string
  price: number
  flights: IFlight[]
  layovers: ILayover[]
  airline_logo: string
  total_duration: number
  departure_token: string
  carbon_emissions: ICarbonEmissions
}

export interface IOtherFlight {
  type: string
  price: number
  flights: IFlight[]
  layovers: ILayover[]
  airline_logo: string
  total_duration: number
  departure_token: string
  carbon_emissions: ICarbonEmissions
}

interface ICarbonEmissions {
  this_flight: number
  difference_percent: number
  typical_for_this_route: number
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

export interface IAirportsResponse {
  airports: IAirportData[]
}

interface ILayover {
  id: string
  name: string
  duration: number
  overnight?: boolean
}

export interface IBestFlight {
  type: string
  price: number
  flights: IFlight[]
  layovers: ILayover[]
  airline_logo: string
  total_duration: number
  departure_token: string
  carbon_emissions: ICarbonEmissions
}

export interface IOtherFlight {
  type: string
  price: number
  flights: IFlight[]
  layovers: ILayover[]
  airline_logo: string
  total_duration: number
  departure_token: string
  carbon_emissions: ICarbonEmissions
}

interface ICarbonEmissions {
  this_flight: number
  difference_percent: number
  typical_for_this_route: number
}
