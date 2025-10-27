import * as Styled from "./styled";
import * as Interfaces from "../../interfaces";

import { AirlineLogoMap } from "constants/flights";
import { ESupportedAirlineCodes, StatusMap } from "interfaces";

interface IFlightInfoProps extends Pick<Interfaces.IFlightProps,
  "status"
  | "airline"
  | "flightNumber"
> {}

export const FlightInfo = ({
  status,
  airline,
  flightNumber,
}: IFlightInfoProps) => {
  const isWizzAir = Boolean(
    airline.includes(ESupportedAirlineCodes.W6) 
    || airline.includes(ESupportedAirlineCodes.W4)
    || airline.includes(ESupportedAirlineCodes.W9)
  );

  const Logo = isWizzAir 
    ? AirlineLogoMap[ESupportedAirlineCodes.W9] 
    : AirlineLogoMap[airline as ESupportedAirlineCodes];

  return (
    <Styled.Container>
      <Styled.LogoContainer>
        <Styled.Logo src={Logo} />
      </Styled.LogoContainer>
      <Styled.InfoContainer>
        <Styled.AirlineText>{airline}</Styled.AirlineText>
        <Styled.FlightNumberText>{flightNumber}</Styled.FlightNumberText>
      </Styled.InfoContainer>
      <Styled.StatusBox status={status}>{StatusMap[status]}</Styled.StatusBox>
    </Styled.Container>
  );
};
