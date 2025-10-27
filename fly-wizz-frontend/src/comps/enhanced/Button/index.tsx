import React, { ReactNode } from "react";

import * as Styled from "./styled";

export type ButtonType = "primary" | "secondary";

interface IButtonProps {
  children: ReactNode
  buttonType: ButtonType
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

export const EnhancedButton = ({ children, buttonType, onClick }: IButtonProps) => {
  return (
    <Styled.BaseButton $buttonType={buttonType} onClick={onClick}>
      {children}
    </Styled.BaseButton>
  );
};
