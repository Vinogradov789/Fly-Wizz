import React from "react"

import * as Styled from "./styled";
import { AirHeaderIcon } from "assets";

export const Header = () => {
  return (
    <Styled.Container>
      <Styled.Logo>
        {AirHeaderIcon} Fly Wizz
      </Styled.Logo>
    </Styled.Container>
  );
};
