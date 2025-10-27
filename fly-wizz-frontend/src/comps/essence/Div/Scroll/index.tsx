import React, {
  ReactNode,
  CSSProperties,
} from "react";

import * as Styled from "./styled";

interface IScrollDivProps {
  height: string
  children: ReactNode
  styles?: CSSProperties
}

export const ScrollDiv = ({ children, styles, height }: IScrollDivProps) => (
  <Styled.Container style={styles} height={height}>
    {children}
  </Styled.Container>
);
