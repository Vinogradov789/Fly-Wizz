import styled from "styled-components";

interface ITooltipContentProps {
  position: "top" | "bottom" | "left" | "right";
}

export const TooltipContainer = styled.div`
  display: flex;
  position: relative;
`;

export const TooltipContent = styled.div<ITooltipContentProps>`
  color: #fff;
  z-index: 30;
  width: 250px;
  font-size: 14px;
  padding: 8px 12px;
  border-radius: 4px;
  position: absolute;
  white-space: normal;
  word-wrap: break-word;
  background-color: #333;

  ${({ position }) => {
    switch (position) {
      case "top":
        return `
          bottom: 125%;
          left: 50%;
          transform: translateX(-50%);
        `;

      case "bottom":
        return `
          top: 125%;
          left: 50%;
          transform: translateX(-50%);
        `;

      case "left":
        return `
          top: 50%;
          right: 125%;
          transform: translateY(-50%);
        `;

      case "right":
        return `
          top: 50%;
          left: 125%;
          transform: translateY(-50%);
        `;

      default:
        return `
          bottom: 125%;
          left: 50%;
          transform: translateX(-50%);
        `;
    }
  }}
`;
