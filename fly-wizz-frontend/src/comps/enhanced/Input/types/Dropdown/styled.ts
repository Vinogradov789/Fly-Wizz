import { CSSProperties } from "react";
import styled from "styled-components";

export const ContainerStyles: CSSProperties = {
  padding: 10
};

export const DropdownContainer = styled.div`
  width: 100%;
  cursor: pointer;
  position: relative;
`;

export const DropdownInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  cursor: pointer;
  font-size: 16px;
  color: #31425C;
  font-weight: bold;
  background-color: transparent;
  
  &::placeholder {
    color: #B4B9C1;
    font-size: 16px;
    font-weight: bold;
  }
`;

export const DropdownList = styled.ul<{ isOpen: boolean }>`
  left: 0;
  top: 100%;
  padding: 0;
  width: 100%;
  z-index: 1000;
  list-style: none;
  margin: 4px 0 0 0;
  position: absolute;
  border-radius: 12px;
  background-color: white;
  border: 1px solid #ccc;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
`;

export const DropdownItem = styled.li`
  padding: 8px;
  color: #34495e;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  border-radius: 10px;

  &:hover {
    background-color: #f0f0f0;
  }
`;

