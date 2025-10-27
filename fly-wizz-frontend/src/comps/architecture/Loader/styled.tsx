import styled from "styled-components";

export const Container = styled.div<{ isLoading: boolean }>`
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  z-index: 1000;
  position: fixed;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease-in-out;
  background-color: rgba(0, 0, 0, 0.5);

  opacity: ${(props) => (props.isLoading ? "1" : "0")};
  pointer-events: ${(props) => (props.isLoading ? "auto" : "none")};
`;
