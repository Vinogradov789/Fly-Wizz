import React from "react";

import { DotLoader } from "react-spinners"
import { usePromiseTracker } from "react-promise-tracker";

import * as Styled from "./styled";

export const Loader = () => {
  const { promiseInProgress } = usePromiseTracker({ area: "airports" });

  return (
    <Styled.Container isLoading={promiseInProgress}>
      <DotLoader size={70} color="#1f618d" />
    </Styled.Container>
  );
};
