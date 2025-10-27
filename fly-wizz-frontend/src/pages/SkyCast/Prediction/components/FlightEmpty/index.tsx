import { If, Else } from "react-if";
import { useMediaQuery } from "react-responsive";

import * as Styled from "./styled";
import { EmptyFlighIcon, SmallEmptyFlighIcon } from "assets";

interface IFlightEmptyProps {
  condition: boolean
}

export const FlightEmpty = ({ condition }: IFlightEmptyProps) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  return (
    <If condition={condition}>
      <Styled.Container>
        <If condition={isMobile}>
          {SmallEmptyFlighIcon}
          <Else>
            {EmptyFlighIcon}
          </Else>
        </If>
      </Styled.Container>
    </If>
  );
};
