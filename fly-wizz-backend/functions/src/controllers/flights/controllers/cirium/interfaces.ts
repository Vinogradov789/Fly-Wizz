import { IBaseFlightParams } from "interfaces";

export interface IPredictAirportParams extends IBaseFlightParams {}

export interface IPredictAirportOut {
  canceled: number
  delayed30: number
  delayed15: number
  delayed45: number
}
