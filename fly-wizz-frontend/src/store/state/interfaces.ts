import { ReactNode } from "react";

export interface IFlightFilters {
  airline: string
  toCountry: string
  returnDate: string
  fromCountry: string
  flightNumber: string
  departureDate: string
}

export interface IStateControlContext {
  state: Record<any, any>
  setState(state: Record<any, any>): void
}

export interface IStateControlProvider {
  children: ReactNode
}
