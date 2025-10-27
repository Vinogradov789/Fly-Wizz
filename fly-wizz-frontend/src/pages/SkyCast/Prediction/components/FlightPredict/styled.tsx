import styled from "styled-components";

export enum EPredictGradient {
  RED = "linear-gradient(270deg, #FFECEC 0%, #FFFFFF 100%)",
  GREEN = "linear-gradient(270deg, #F2FFF2 0%, #FFFFFF 100%)",
  YELLOW = "linear-gradient(270deg, #FFFFF2 0%, #FFFFFF 100%)",
}

interface IProps {
  color: string
}

interface IContainerProps {
  gradient: string
}

export const Title = styled.span`
  color: #808B9A;
  font-size: 16px;
  font-weight: 500;

  @media (max-width: 910px) {
    font-size: 14px;
  }

  @media (max-width: 420px) {
    font-size: 13px;
  }
`;

export const Slash = styled.span`
  width: 1px;
  height: 20px;
  margin: 0 8px;
  background: #DDE0E5;

  @media (max-width: 910px) {
    height: 16px;
    margin: 0 6px;
  }

  @media (max-width: 420px) {
    height: 14px;
    margin: 0 4px;
  }
`;

export const Percentage = styled.span<IProps>`
  font-size: 18px;
  margin-left: 8px;
  font-weight: bold;
  white-space: nowrap;
  color: ${({ color }) => color};

  @media (max-width: 910px) {
    font-size: 15px;
    margin-left: 0;
  }

  @media (max-width: 420px) {
    font-size: 14px;
  }
`;

export const Container = styled.div<IContainerProps>`
  height: 100%;
  min-width: 200px;
  align-items: center;
  padding: 0 35px;
  display: inline-flex;
  background: ${({ gradient }) => gradient};

  @media (max-width: 910px) {
    width: 100%;
    min-width: auto;
    padding: 8px 12px;
    justify-content: center;
    border-radius: 6px;
  }

  @media (max-width: 910px) {
    padding: 6px 10px;
  }
`;
