import styled from "styled-components";

export const Container = styled.div`
  width: 95%;
  max-width: 1200px;
  margin: 24px auto;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 768px) {
    width: 92%;
    margin: 16px auto;
    gap: 16px;
  }
`;

export const RiskBlockWrapper = styled.div`
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);

  @media (max-width: 768px) {
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;

export const RiskSection = styled.div<{ risk: string }>`
  width: 100%;
  padding: 16px 20px;
  background: ${({ risk }) => 
    risk === "high" ? "#FFF5F5" :
    risk === "moderate" ? "#FFFFF0" :
    "#F0FFF4"
  };

  @media (max-width: 768px) {
    padding: 12px 16px;
    background: ${({ risk }) => 
      risk === "high" ? "#FFF0F0" :
      risk === "moderate" ? "#FFFFD6" :
      "#E6FFE6"
    };
  }
`;

export const RiskTitleRow = styled.div<{ risk: string }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
`;

export const RiskTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1A1A1A;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const MinutesBadge = styled.div<{ risk: string }>`
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 16px;
  background: ${({ risk }) => 
    risk === "high" ? "#FFE5E5" :
    risk === "moderate" ? "#FFFFD1" :
    "#E5FFE5"
  };

  .value {
    font-weight: 600;
    color: ${({ risk }) => 
      risk === "high" ? "#CC0000" :
      risk === "moderate" ? "#997A00" :
      "#006600"
    };
  }

  .label {
    margin-left: 4px;
    color: #666666;
  }

  @media (max-width: 768px) {
    padding: 3px 6px;
    font-size: 14px;
    border-radius: 12px;
  }
`;

export const RiskScrollDiv = styled.div`
  padding: 16px;
  background: white;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

export const ListBoxStyles = {
  width: "100%",
  display: "flex",
  flexDirection: "column" as const,
  gap: "12px",

  "@media (max-width: 768px)": {
    gap: "8px",
  }
}; 