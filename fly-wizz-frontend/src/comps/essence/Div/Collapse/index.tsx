import React, {
  useState,
  ReactNode,
  CSSProperties,
} from "react";

import * as Styled from "./styled";

interface ICollapseDivProps {
  label: ReactNode
  children: ReactNode
  styles?: CSSProperties
  initialHeight: string
  collapsedHeight?: string
  initialCollapsed?: boolean
}

export const CollapseDiv = ({
  label,
  styles,
  children,
  initialHeight,
  collapsedHeight = "40px",
  initialCollapsed = false,
}: ICollapseDivProps) => {
  const [isCollapsed, setIsCollapsed] = useState(initialCollapsed);

  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <Styled.Container
      style={styles}
      height={initialHeight}
      isCollapsed={isCollapsed}
      collapsedHeight={collapsedHeight}
    >
      <Styled.Header onClick={toggleCollapse}>
        <Styled.SectionLabel>{label}</Styled.SectionLabel>
        <Styled.CollapseButton isCollapsed={isCollapsed}>
          <Styled.Arrow isCollapsed={isCollapsed} />
        </Styled.CollapseButton>
      </Styled.Header>

      <Styled.ContentWrapper
        isCollapsed={isCollapsed}
        maxHeight={initialHeight}
        collapsedHeight={collapsedHeight}
      >
        <Styled.Content isCollapsed={isCollapsed}>{children}</Styled.Content>
      </Styled.ContentWrapper>
    </Styled.Container>
  );
};
