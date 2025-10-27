import { CSSProperties } from "react";
import styled from "styled-components";

export const ListBoxStyles: CSSProperties = {
  height: 380,
  borderRadius: 12,
  background: "white",
  border: "1px solid #DDE0E5",
};

export const Container = styled.div`
  padding-top: 40px;
  padding-left: 60px;
  padding-right: 60px;

  @media (max-width: 1154px) {
    padding-left: 20px;
    padding-right: 20px;
  }

  @media (max-width: 900px) {
    padding-left: 16px;
    padding-right: 16px;
  }
`;

export const DisplayFlex = styled.div`
  gap: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SectionLabel = styled.div`
  display: flex;
  color: #212121;
  font-size: 24px;
  padding: 8px 0px;
  font-weight: bold;
  align-items: center;
  white-space: nowrap;
  text-transform: capitalize;
  font-family: "Roboto", sans-serif;
`;

export const LabelCount = styled.div`
  color: #808B9A;
  font-size: 24px;
  margin-left: 6px;
  font-weight: bold;
  align-items: center;
  text-transform: capitalize;
  justify-content: space-between;
  font-family: 'Roboto', sans-serif;
`;

export const LabelExtra = styled.div`
  color: #1b2631;
  display: flex;
  font-size: 18px;
  padding: 8px 0px;
  font-weight: bold;
  align-items: center;
  white-space: nowrap;
  text-transform: capitalize;
  font-family: "Roboto", sans-serif;
`;

export const RiskTitleRow = styled.div<{ risk: 'high' | 'moderate' | 'low' }>`
  gap: 16px;
  display: flex;
  align-items: center;

  color: ${({ risk }) =>
    risk === 'high' ? '#b91c1c'
    : risk === 'moderate' ? '#b45309'
    : '#047857'};

  background: ${({ risk }) =>
    risk === 'high' ? '#fee2e2'
    : risk === 'moderate' ? '#fef3c7'
    : '#d1fae5'};

  font-weight: 800;
  font-size: 1.18rem;
  border-radius: 10px;
  padding: 4px 18px 4px 14px;

  margin-bottom: 2px;
  width: fit-content;
  box-shadow: 0 1px 4px rgba(0,0,0,0.03);

  @media (max-width: 768px) {
    font-size: 1.05rem;
    padding: 3px 10px 3px 8px;
    border-radius: 7px;
  }
`;

export const RiskTitle = styled.div`
  display: flex;
  color: inherit;
  margin-bottom: 0;
  line-height: 1.15;
  font-size: inherit;
  align-items: center;
  font-weight: inherit;
  letter-spacing: 0.01em;
  font-family: 'Roboto', 'Arial', sans-serif;

  @media (max-width: 768px) {
    font-size: 16px;
  }

  @media (max-width: 400px) {
    font-size: 14px;
  }
`;

export const RiskDesc = styled.div`
  color: #6b7280;
  line-height: 1.35;
  font-size: 0.98rem;
  margin-bottom: 1px;
  font-family: 'Roboto', 'Arial', sans-serif;

  @media (max-width: 768px) {
    line-height: 1.2;
    font-size: 0.92rem;
  }
`;

export const MinutesBadge = styled.div<{ risk: 'high' | 'moderate' | 'low' }>`
  display: flex;
  align-items: baseline;

  color: ${({ risk }) =>
    risk === 'high' ? '#b91c1c'
    : risk === 'moderate' ? '#b45309'
    : '#047857'};

  background: ${({ risk }) =>
    risk === 'high' ? '#fee2e2'
    : risk === 'moderate' ? '#fef3c7'
    : '#d1fae5'};

  font-size: 1rem;
  font-weight: 700;
  margin-left: 8px;
  border-radius: 8px;
  padding: 2px 10px 2px 8px;

  .value {
    font-weight: 800;
    font-size: 1.25em;
    margin-right: 3px;
  }

  .label {
    opacity: 0.7;
    font-weight: 500;
    margin-left: 1px;
    font-size: 0.85em;
  }

  @media (max-width: 768px) {
    font-size: 14px;
  }

  @media (max-width: 400px) {
    font-size: 10px;
  }
`;

export const RiskSection = styled.div<{ risk: 'high' | 'moderate' | 'low' }>`
  gap: 12px;
  display: flex;
  background: white;
  border-radius: 14px;
  align-items: flex-start;
  margin: 0 auto 16px auto;
  padding: 16px 18px 12px 18px;
  box-shadow: 0 1px 6px rgba(0,0,0,0.05);

  border-left: 6px solid
    ${({ risk }) =>
      risk === 'high' ? '#ef4444' :
      risk === 'moderate' ? '#f59e42' : '#22c55e'
    };

  width: 100%;
  max-width: 1250px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    gap: 6px;
    border-radius: 7px;
    margin-bottom: 10px;
    padding: 10px 6px 8px 6px;
  }
`;

export const RiskScrollDiv = styled.div`
  padding: 0;
  width: 100%;
  overflow: hidden;
  min-height: 60px;
  background: #fff;
  max-width: 1200px;
  border-radius: 12px;
  box-sizing: border-box;
  margin: -8px auto 32px auto;
  box-shadow: 0 1px 6px rgba(0,0,0,0.04);

  @media (max-width: 768px) {
    margin: -4px auto 18px auto;
  }
`;

export const RiskBlockWrapper = styled.div`
  width: 100%;
  margin: 0 auto;
  max-width: 1200px;
`;
