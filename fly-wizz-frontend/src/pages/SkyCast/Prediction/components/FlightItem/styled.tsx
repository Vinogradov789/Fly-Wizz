import styled from "styled-components";

export const Container = styled.div`
  height: 80px;
  display: flex;
  width: 100%;
  background: white;
  padding: 0 20px;
  align-items: center;
  border: 1px solid #DDE0E5;
  justify-content: space-between;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 910px) {
    width: 97%;
    height: auto;
    padding: 12px;
    min-height: 100px;
    border-radius: 8px;
    flex-direction: column;
    align-items: flex-start;
  }

  @media (max-width: 480px) {
    gap: 6px;
    padding: 10px;
    min-height: 90px;
  }

  @media (max-width: 400px) {
    gap: 6px;
    min-height: 130px;
    padding: 10px 8px;
  }
`;
