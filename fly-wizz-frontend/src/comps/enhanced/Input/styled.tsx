import styled from "styled-components";

export const BaseContainer = styled.div`
  padding: 14px;
  width: 250px;
  align-items: center;
  border: 1px solid #DDE0E5;
  font-family: 'Arial', sans-serif;

  &:focus-within {
    border-color: #007bff; 
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25); 
  }
`;

export const DetailsContainer = styled.div`
  display: block; 
`;

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const IconContainer = styled.div`
  display: flex;
  margin-right: 8px;
  align-items: center;
`;

export const LabelContainer = styled.div`
  color: #345771;
  font-size: 15px;
  line-height: 1.2;
  margin-bottom: 8px;
  letter-spacing: 0.3px;
  font-family: Arial, Helvetica, sans-serif;
`;
