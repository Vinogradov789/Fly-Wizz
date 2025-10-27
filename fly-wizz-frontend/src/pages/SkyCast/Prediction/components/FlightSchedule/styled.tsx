import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  flex: 1;
  
  @media (max-width: 910px) {
    max-width: 100%;
    padding: 0;
    justify-content: space-between;
  }
`;

export const TimeText = styled.div`
  color: #0070F2;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 4px;
  white-space: nowrap;

  @media (max-width: 910px) {
    font-size: 15px;
    margin-bottom: 2px;
  }
`;

export const DateText = styled.div`
  color: #808B9A;
  font-size: 16px;
  white-space: nowrap;
  margin-bottom: 4px;

  @media (max-width: 910px) {
    font-size: 13px;
    margin-bottom: 0;
  }
`;

export const MapDetails = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
`;

export const MapContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;

  @media (max-width: 910px) {
    padding: 0 8px;
    transform: scale(1);
  }

  @media (max-width: 400) {
    transform: scale(1);
  }
`;

export const MapText = styled.div`
  color: #151515;
`;

export const ArrivalContainer = styled.div`
  display: flex;
  flex-direction: column; 
  align-items: flex-start;
  min-width: 120px;
  padding: 8px;

  @media (max-width: 910px) {
    min-width: auto;
    padding: 4px;
    align-items: flex-end;
  }
`;

export const DepartureContainer = styled.div`
  display: flex;
  align-items: flex-end;
  flex-direction: column;
  min-width: 120px;
  padding: 8px;

  @media (max-width: 910px) {
    min-width: auto;
    padding: 4px;
    align-items: flex-start;
  }
`;




