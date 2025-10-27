export enum ERoute {
  ARR = "arr",
  DEP = "dep",
}

export enum EStatus {
  "A" = "Active",
  "L" =  "Landed",
  "U" = "Unknown",
  "C" = "Canceled",
  "D" = "Diverted",
  "S" = "Scheduled",
  "R" = "Redirected",
  "DN" = "Data Needed",
  "NO" = "Not Operational",
}

interface Airline {
  fs: string
  iata: string
  icao: string
  name: string
  active: boolean
  category: string
}

interface Airport {
  fs: string
  faa: string
  iata: string
  icao: string
  city: string
  name: string
  cityCode: string
  street1?: string
  localTime: string
  regionName: string
  stateCode?: string
  regionIata: string
  weatherZone: string
  countryCode: string
  countryName: string
  timeZoneRegionName: string

  latitude: number
  longitude: number
  elevationFeet: number
  classification: number
  utcOffsetHours: number

  active: boolean
}

interface Appendix {
  airlines: Airline[]
  airports: Airport[]
  equipments: Equipment[]
}

interface ArrivalDate {
  dateUtc: string
  dateLocal: string
}

interface Codeshare {
  fsCode: string
  flightNumber: string
  relationship: string
}

interface DepartureDate {
  dateUtc: string
  dateLocal: string
}

interface Equipment {
  name: string
  iata: string

  jet: boolean
  regional: boolean
  widebody: boolean
  turboProp: boolean
}

interface FlightDurations {
  scheduledBlockMinutes: number
}

interface FlightEquipment {
  actualEquipmentIataCode: string
  scheduledEquipmentIataCode: string
}

export interface FlightStatus {
  status: EStatus 
  flightId: number
  flightNumber: string
  carrierFsCode: string
  primaryCarrierFsCode: string
  arrivalAirportFsCode: string
  departureAirportFsCode: string
  operatingCarrierFsCode: string

  schedule: Schedule
  codeshares: Codeshare[]
  arrivalDate: ArrivalDate
  departureDate: DepartureDate
  flightDurations: FlightDurations
  flightEquipment: FlightEquipment
  operationalTimes: IOperationalTimes
}

export interface FlightSchedule {
  codeshares: Codeshare[]

  stops: number

  isWetlease: boolean
  isCodeshare: boolean

  arrivalTime: string
  serviceType: string
  flightNumber: string
  carrierFsCode: string
  departureTime: string
  referenceCode: string
  serviceClasses: string[]
  trafficRestrictions: string[]
  arrivalAirportFsCode: string
  flightEquipmentIataCode: string
  departureAirportFsCode: string
}

export interface IOperationalTimes {
  publishedArrival: IPublishedArrival
  actualGateArrival: IActualGateArrival
  publishedDeparture: IPublishedDeparture
  actualGateDeparture: IActualGateDeparture
  scheduledGateArrival: ScheduledGateArrival
  scheduledGateDeparture: ScheduledGateDeparture
}

export interface IActualGateArrival {
  dateUtc: string
  dateLocal: string
}

export interface IActualGateDeparture {
  dateUtc: string
  dateLocal: string
}

export interface IPublishedArrival {
  dateUtc: string
  dateLocal: string
}

export interface IPublishedDeparture {
  dateUtc: string
  dateLocal: string
}

interface Schedule {
  uplines: any[]
  downlines: any[]
  flightType: string
  restrictions: string
  serviceClasses: string
}

interface ScheduledGateArrival {
  dateUtc: string
  dateLocal: string
}

interface ScheduledGateDeparture {
  dateUtc: string
  dateLocal: string
}

export interface IBaseCiriumParams {
  day: string
  year: string
  month: string
}

export interface IScheduledFlightsPayload extends IBaseCiriumParams {
  arrivalAirportCode: string
  departureAirportCode: string
}

export interface IScheduledFlightsResponse {
  scheduledFlights: FlightSchedule[]
}

export interface IAirportsDelayPayload {
  airports: string
}

export interface IAllAirportsResponse {
  airports: IAirport[] 
}

export interface IAirportsDelayResponse {
  delayIndexes: IDelayIndex[]
}

export interface IHistoricalFlightPayload extends IBaseCiriumParams {
  route: ERoute
  airlineCode: string
  flightNumber: string
}

export interface IHistoricalFlightResponse {
  appendix: Appendix
  flightStatuses: FlightStatus[]
}

interface IAirport {
  fs: string
  faa: string
  name: string
  city: string
  iata: string
  icao: string
  street1: string
  street2?: string
  cityCode: string
  stateCode: string
  localTime: string
  postalCode: string
  regionName: string
  weatherUrl: string
  countryCode: string
  countryName: string
  weatherZone: string
  timeZoneRegionName: string

  active: boolean
  latitude: number
  longitude: number
  elevationFeet: number
  classification: number
  utcOffsetHours: number
}

interface IDelayIndex {
  airport: IAirport

  delta: number
  onTime: number
  flights: number
  dateEnd: string
  canceled: number
  rawScore: number
  dateStart: string
  delayed45: number
  delayed15: number
  delayed30: number
  observations: number
  normalizedScore: number
}

export interface IFlightsStatsPayload extends IBaseCiriumParams {
  route: ERoute
  arrivalCode: string
  departureCode: string
}

export interface IFlightsStatsResponse {
  flightStatuses: FlightStatus[]
}