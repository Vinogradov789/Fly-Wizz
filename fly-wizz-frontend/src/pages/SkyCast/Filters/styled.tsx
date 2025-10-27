import styled from "styled-components";

export const InputStyles = {
  height: 50,
  width: "100%",
  borderRadius: "8px",
  border: "1px solid #E5E7EB",
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: "#9CA3AF",
  },
  "&:focus": {
    borderColor: "#3B82F6",
    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
  }
};

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  background: white;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  max-width: 1200px;
  margin: 0 auto;
  width: 95%;

  @media (max-width: 1154px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 8px 4px 8px 4px;
    width: 100vw;
    max-width: 100vw;
    border-radius: 0;
    box-shadow: none;
    gap: 8px;
  }
`;

export const SearchContainer = styled.div`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 0;
  
  @media (min-width: 768px) {
    padding: 0;
  }
`;

export const InputWrapper = styled.div`
  @media (max-width: 1154px) {
    width: 97%;
  }

  @media (max-width: 768px) {
    width: 95%;
  }

  width: 90%;
`;

export const FloatingSearchButton = styled.div`
  position: absolute;
  right: 32px;
  bottom: 24px;
  z-index: 2;
  
  @media (max-width: 768px) {
    right: 16px;
    bottom: 16px;
  }

  button {
    border-radius: 50px;
    min-width: 56px;
    min-height: 56px;
    box-shadow: 0 4px 16px 0 rgba(0,0,0,0.10);
    font-size: 18px;
    padding: 0 24px;
    background: #2563eb;
    color: #fff;
    border: none;
    transition: background 0.2s;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    &:hover {
      background: #1d4ed8;
    }
  }
`;

export const RelativeContainer = styled.div`
  position: relative;
`;

export const CenteredCircleButton = styled.button<{ disabled: boolean }>`
  position: absolute;
  left: 50%;
  bottom: -24px;
  transform: translateX(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #03478a;
  color: #fff;
  border: none;
  box-shadow: 0 4px 16px 0 rgba(0,0,0,0.10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  cursor: pointer;
  transition: transform 0.2s;
  z-index: 0;
  will-change: transform;

  &:hover {
    transform: translateX(-50%) scale(1.13);
  }

  

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 15px;
    bottom: -18px;
  }
`;
