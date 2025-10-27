import { If, Then } from "react-if";
import { EStatus } from "interfaces";

import * as Utils from "./utils";
import * as Styled from "./styled";
import * as Interfaces from "../../interfaces";


interface IFlightPredictProps extends Pick<Interfaces.IFlightProps, "status" | "delayProbability" | "cancelationProbability"> {}

export const FlightPredict = ({ status, cancelationProbability }: IFlightPredictProps) => {
  const showPredict = [ EStatus.S ].includes(status);
  const { gradient, percentageColor } = Utils.getPredictColor(Number(cancelationProbability));

  return (
    <Styled.Container gradient={gradient}>
      <If condition={showPredict}>
        <Then>
          <Styled.Title> Cancellation Probability </Styled.Title>
          <Styled.Slash />
          <Styled.Percentage color={percentageColor}> {cancelationProbability}% </Styled.Percentage>
        </Then>
      </If>
    </Styled.Container>
  );
};
