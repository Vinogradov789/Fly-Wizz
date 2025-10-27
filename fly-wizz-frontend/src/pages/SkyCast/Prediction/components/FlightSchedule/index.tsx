import { useMediaQuery } from "react-responsive";
import { FlightMapIcon, SmallFlightMapIcon } from "assets";

import * as Utils from "./utils";
import * as Styled from "./styled";
import * as Interfaces from "../../interfaces";

interface IFlightScheduleProps extends Pick<Interfaces.IFlightProps,
  "scheduledArrivalAirport"
  | "scheduledArrivalDate"
  | "scheduledDepartureDate"
  | "scheduledDepartureAirport"
> {}

export const FlightSchedule = ({
  scheduledArrivalDate,
  scheduledDepartureDate,
}: IFlightScheduleProps) => {
  const isMobile = useMediaQuery({ maxWidth: 500 });

  const { arrival, departure } = Utils.formatFlightTimesAndDates({
    scheduledArrivalDate: new Date(scheduledArrivalDate),
    scheduledDepartureDate: new Date(scheduledDepartureDate),
  });

  const { time: arrivalTime, date: arrivalDate } = arrival;
  const { time: departureTime, date: departureDate } = departure;

  return (
    <Styled.Container>
      <Styled.DepartureContainer>
        <Styled.TimeText> {departureTime} </Styled.TimeText>
        <Styled.DateText> {departureDate} </Styled.DateText>
      </Styled.DepartureContainer>
      <Styled.MapContainer>
        {isMobile ? SmallFlightMapIcon : FlightMapIcon}
      </Styled.MapContainer>
      <Styled.ArrivalContainer>
        <Styled.TimeText> {arrivalTime} </Styled.TimeText>
        <Styled.DateText> {arrivalDate} </Styled.DateText>
      </Styled.ArrivalContainer>
    </Styled.Container>
  );
};
