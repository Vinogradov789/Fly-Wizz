import React from "react";

import { FlightInfo } from "../FlightInfo";
import { FlightPredict } from "../FlightPredict";
import { FlightSchedule } from "../FlightSchedule";

import * as Styled from "./styled";
import * as Interfaces from "../../interfaces";
import { EStatus, ESupportedAirlineCodes } from "interfaces";

interface IFlightItemProps extends Interfaces.IFlightProps {
  status: EStatus
  flightNumber: string
  delayProbability: string
  scheduledArrivalDate: string
  cancelationProbability: string
  scheduledDepartureDate: string
  scheduledArrivalAirport: string
  airline: ESupportedAirlineCodes 
  scheduledDepartureAirport: string
}

export const FlightItem = ({
  status,
  airline,
  flightNumber,
  delayProbability,
  scheduledArrivalDate,
  cancelationProbability,
  scheduledDepartureDate,
  scheduledArrivalAirport,
  scheduledDepartureAirport,
}: IFlightItemProps) => ((
  <Styled.Container>
    <FlightInfo
      status={status}
      airline={airline}
      flightNumber={flightNumber}
    />
    <FlightSchedule
      scheduledArrivalDate={scheduledArrivalDate}
      scheduledDepartureDate={scheduledDepartureDate}
      scheduledArrivalAirport={scheduledArrivalAirport}
      scheduledDepartureAirport={scheduledDepartureAirport}
    />
    <FlightPredict
      status={status}
      delayProbability={delayProbability}
      cancelationProbability={cancelationProbability}
    />
  </Styled.Container>
));
