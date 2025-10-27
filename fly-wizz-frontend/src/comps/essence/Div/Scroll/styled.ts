import styled from "styled-components";

interface IProps {
  height: string
}

export const Container = styled.div<IProps>`
  overflow-y: auto;
  overflow-x: hidden;
  min-height: ${({ height }) => `${height}px`};
  max-height: ${({ height }) => `${height}px`};

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;
