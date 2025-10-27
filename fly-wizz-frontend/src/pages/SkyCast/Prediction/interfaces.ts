import { EStatus, ESupportedAirlineCodes } from "interfaces"

export enum ESection {
  MOD = "MOD",
  LOW = "LOW",
  HIG = "HIG",
}

export interface IFlightProps {
  status: EStatus
  section: ESection
  airline: ESupportedAirlineCodes

  flightNumber: string
  delayProbability: string
  scheduledArrivalDate: string
  cancelationProbability: string
  scheduledDepartureDate: string
  scheduledArrivalAirport: string
  scheduledDepartureAirport: string
}
