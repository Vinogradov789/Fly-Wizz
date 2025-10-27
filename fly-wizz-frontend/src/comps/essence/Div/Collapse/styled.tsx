import styled from "styled-components";

interface IContainerProps {
  height: string;
  isCollapsed: boolean;
  collapsedHeight: string;
}

interface ICollapseButtonProps {
  isCollapsed: boolean;
}

interface IArrowProps {
  isCollapsed: boolean;
}

interface IContentProps {
  isCollapsed: boolean;
}
interface IContentWrapperProps {
  isCollapsed: boolean;
  maxHeight: string;
  collapsedHeight: string;
}

export const Container = styled.div<IContainerProps>`
  position: relative;
  transition: max-height 0.3s ease-in-out, min-height 0.3s ease-in-out;
`;

export const Content = styled.div<IContentProps>`
  opacity: ${({ isCollapsed }) => (isCollapsed ? 0 : 1)};
  transition: opacity 0.2s ease-in-out;
  pointer-events: ${({ isCollapsed }) => (isCollapsed ? "none" : "auto")};
  position: relative;
  z-index: 1;
`;

export const ContentWrapper = styled.div<IContentWrapperProps>`
  overflow: hidden;
  max-height: ${({ isCollapsed, maxHeight, collapsedHeight }) =>
          isCollapsed ? collapsedHeight : `calc(${maxHeight} - 40px)`};
  transition: max-height 0.3s ease-in-out;
`;

export const CollapseButton = styled.button<ICollapseButtonProps>`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 5px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease-in-out;
  transform: ${({ isCollapsed }) => (isCollapsed ? "rotate(180deg)" : "none")};
`;

export const Arrow = styled.div<IArrowProps>`
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 8px solid #555;
  transition: transform 0.3s ease-in-out;
`;

export const SectionLabel = styled.div`
  display: flex;
  color: #212121;
  font-size: 24px;
  padding: 8px 0px;
  font-weight: bold;
  align-items: center;
  text-transform: capitalize;
  font-family: "Roboto", sans-serif;
  white-space: nowrap;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  position: relative;
  z-index: 10;
  cursor: pointer;
  user-select: none;
`;
