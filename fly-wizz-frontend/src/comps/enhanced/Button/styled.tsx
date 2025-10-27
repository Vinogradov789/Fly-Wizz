import styled, { css } from "styled-components";

import { ButtonType } from "comps";

export const BaseButton = styled.button<{ $buttonType: ButtonType }>`
  border: none;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  ${({ $buttonType }) =>
  $buttonType === "primary" &&
  css`
      background-color: #007bff;
      color: white;

      &:hover {
        background-color: #0056b3;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      }

      &:active {
        transform: translateY(1px);
      }
    `}

  ${({ $buttonType }) =>
  $buttonType === "secondary" &&
  css`
      background-color: transparent;
      color: #343a40;
      border: 2px solid #ced4da;

      &:hover {
        background-color: #e9ecef;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      &:active {
        transform: translateY(1px);
      }
    `}
`;

