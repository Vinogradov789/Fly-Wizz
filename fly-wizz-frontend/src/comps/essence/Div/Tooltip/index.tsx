import React, {
  useRef,
  useState,
  ReactNode,
} from "react";

import * as Styled from "./styled";

interface ITooltipProps {
  text: string
  children: ReactNode
  position?: "top" | "bottom" | "left" | "right"
}

export const Tooltip = ({
  text,
  children,
  position = "bottom",
}: ITooltipProps) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => setShowTooltip(true);
  const handleMouseLeave = () => setShowTooltip(false);

  return (
    <Styled.TooltipContainer
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {showTooltip && (
        <Styled.TooltipContent ref={tooltipRef} position={position}>
          {text}
        </Styled.TooltipContent>
      )}
    </Styled.TooltipContainer>
  );
};
