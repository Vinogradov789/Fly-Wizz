import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  min-width: 200px;
  max-width: 200px;
  align-items: center;
  justify-content: start;

  @media (max-width: 910px) {
    min-width: 100%;
    max-width: 100%;
    justify-content: flex-start;
  }
`;

export const Logo = styled.img`
  width: 40px;  
  height: 40px; 
  display: block;
  margin: 0 auto;
  border-radius: 50%;
  object-fit: contain;
  background-color: #F7F8FA;

  @media (max-width: 910px) {
    width: 32px;
    height: 32px;
  }
`;

export const LogoContainer = styled.div`
  width: 50px;
  height: 50px;
  display: flex;
  overflow: hidden;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
  background-color: #F7F8FA;

  @media (max-width: 910px) {
    width: 40px;
    height: 40px;
  }
`;

export const InfoContainer = styled.div`
  display: block;
  margin-left: 18px;

  @media (max-width: 910px) {
    margin-left: 12px;
  }
`;

export const AirlineText = styled.div`
  color: #151515;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 4px;

  @media (max-width: 910px) {
    font-size: 15px;
    margin-bottom: 2px;
  }
`;

export const FlightNumberText = styled.div`
  color: #0070F2;
  font-size: 14px;
  font-weight: bold;

  @media (max-width: 910px) {
    font-size: 13px;
  }
`;

export const StatusBox = styled.div<{ status: string }>`
  color: #fff;
  height: 38px;
  min-width: 38px;
  padding: 0 12px;
  font-size: 15px;
  margin-left: 20px;
  font-weight: 600;
  align-items: center;
  border-radius: 12px;
  display: inline-flex;
  justify-content: center;
  background: ${({ status }) => {
    switch (status) {
      case "L": return "#234E52"; 
      case "U": return "#4A5568"; 
      case "C": return "#742A2A"; 
      case "D": return "#44337A"; 
      case "S": return "#2A4365"; 
      case "R": return "#744210"; 
      case "DN": return "#234E52"; 
      case "NO": return "#1A202C"; 

      default: return "#2D3748"; 
    }
  }};
`;
