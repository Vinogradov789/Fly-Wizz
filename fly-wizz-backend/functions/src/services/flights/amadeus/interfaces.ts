import { ETravelClass } from "enums";

export enum EResultVariant {
  LESS_THAN_30_MINUTES = "LESS_THAN_30_MINUTES",
  BETWEEN_30_AND_60_MINUTES = "BETWEEN_30_AND_60_MINUTES",
  BETWEEN_60_AND_120_MINUTES = "BETWEEN_60_AND_120_MINUTES",
  OVER_120_MINUTES_OR_CANCELLED = "OVER_120_MINUTES_OR_CANCELLED",
}

export interface IPredictDelayResponse {
  data: IPredictDelay
}

export type IPredictDelay = [
  {
    id: string
    delayProbability: string
    cancelationProbability: string
    generelizedCancelationProbability: string 
    result: EResultVariant.LESS_THAN_30_MINUTES
  },
  {
    id: string
    delayProbability: string
    cancelationProbability: string
    generelizedCancelationProbability: string 
    result: EResultVariant.BETWEEN_30_AND_60_MINUTES
  },
  {
    id: string
    delayProbability: string
    cancelationProbability: string
    generelizedCancelationProbability: string 
    result: EResultVariant.BETWEEN_60_AND_120_MINUTES
  },
  {
    id: string
    delayProbability: string
    cancelationProbability: string
    generelizedCancelationProbability: string 
    result: EResultVariant.OVER_120_MINUTES_OR_CANCELLED
  }
];

export interface IAuthResponse {
  type: string
  username: string
  client_id: string
  expires_in: number
  token_type: string
  access_token: string
  application_name: string
}

export interface IDelayPayload {
  duration: string
  carrierCode: string
  arrivalTime: string
  arrivalDate: string
  flightNumber: string
  departureDate: string
  departureTime: string
  originLocationCode: string
  destinationLocationCode: string
}

export interface IAirportDelayPayload {
  date: string
  airportCode: string
}

export interface IFlightsPayload {
  departureDate: string
  originLocationCode: string
  destinationLocationCode: string

  max?: number
  adults?: number
  infants?: number
  nonStop?: boolean
  children?: number
  returnDate?: string
  currencyCode?: string
  travelClass?: ETravelClass
  excludesAirlineCodes?: string
  includedAirlineCodes?: string
}

export interface IAirportDelay {
  id: string
  type: string
  result: string
  subType: string
  probability: string
}

export interface IGetAirportsPayload {
  query: string
}

export interface IGetAirportsResponse {
  data: Location[]
}

export interface IAirportDelayResponse {
  data: IAirportDelay
}

export interface IFlightOfferResponse {
  data: IFlightOffer[]
  dictionaries: IDictionaries
}

export interface IFlightOffer {
  id: string
  type: string
  source: string
  lastTicketingDate: string
  numberOfBookableSeats: number
  validatingAirlineCodes: string[]

  oneWay: boolean
  nonHomogeneous: boolean
  instantTicketingRequired: boolean

  price: IPrice
  itineraries: IItinerary[]
  pricingOptions: IPricingOptions
  travelerPricings: ITravelerPricing[]
}

export interface IItinerary {
  duration: string
  segments: ISegment[]
}

export interface ISegment {
  id: string
  number: string
  duration: string
  carrierCode: string
  numberOfStops: number
  blacklistedInEU: boolean

  aircraft: IAircraft
  operating: IOperatingCarrier
  arrival: IAirportAmadeusInfo
  departure: IAirportAmadeusInfo
}

export interface IAirportAmadeusInfo {
  at: string
  iataCode: string
  terminal?: string
}

export interface IAircraft {
  code: string
}

export interface IOperatingCarrier {
  carrierCode: string
}

export interface IPrice {
  fees: IFee[]
  base: string
  total: string
  currency: string
  grandTotal: string
}

export interface IFee {
  type: string
  amount: string
}

export interface IPricingOptions {
  fareType: string[]
  includedCheckedBagsOnly: boolean
}

export interface ITravelerPricing {
  travelerId: string
  fareOption: string
  travelerType: string
  price: ITravelerPrice
  fareDetailsBySegment: IFareDetailsBySegment[]
}

export interface ITravelerPrice {
  base: string
  total: string
  currency: string
}

export interface IFareDetailsBySegment {
  cabin: string
  class: string
  segmentId: string
  fareBasis: string
  includedCheckedBags: ICheckedBags
}

export interface ICheckedBags {
  weight: number;
  weightUnit: string;
}

export interface IDictionaries {
  aircraft: {
    [code: string]: string
  }

  carriers: {
    [code: string]: string
  }

  currencies: {
    [currency: string]: string
  }

  locations: {
    [iataCode: string]: ILocation
  }
}

export interface ILocation {
  cityCode: string
  countryCode: string
}

interface Location {
  type: string
  subType: string
  name: string
  detailedName: string
  id: string
  self: Self
  timeZoneOffset: string
  iataCode: string
  geoCode: GeoCode
  address: Address
  analytics: Analytics
}

interface Self {
  href: string
  methods: string[]
}

interface GeoCode {
  latitude: number
  longitude: number
}

interface Address {
  cityName: string
  cityCode: string
  countryName: string
  countryCode: string
  regionCode: string
}

interface Analytics {
  travelers: Travelers
}

interface Travelers {
  score: number
}
