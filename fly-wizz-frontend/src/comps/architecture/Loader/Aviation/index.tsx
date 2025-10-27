
import React from "react";
import { BeatLoader } from "react-spinners";

import * as Styled from "./styled";

interface IAviationLoaderProps {
  isLoading: boolean
}

export const AviationLoader = ({ isLoading }: IAviationLoaderProps) => {
  if (!isLoading) return null;

  return (
    <>
      <Styled.Root>
        <Styled.PlaneWrapper>
          <Styled.PlaneBody>
            <Styled.PlaneTail />
            <Styled.WingLeft />
            <Styled.WingRight />
          </Styled.PlaneBody>
        </Styled.PlaneWrapper>
        <Styled.Message>
          Analise in progress
          <BeatLoader
            size={6}
            color="#616a6b"
            style={Styled.BeatStyles}
          />
        </Styled.Message>
      </Styled.Root>
    </>
  );
}
