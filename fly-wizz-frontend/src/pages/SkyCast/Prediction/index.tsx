import { If } from "react-if";
import { useCallback } from "react";

import {
  ScrollDiv,
  AviationLoader,
} from "comps";

import { FlightItem } from "./components/FlightItem";
import { FlightEmpty } from "./components/FlightEmpty";

import { EResultVariant, IFlyFlight } from "interfaces";
import { IGetFlightsResponse } from "api/flights/interfaces";
import { ESection } from "pages/SkyCast/Prediction/interfaces";

import * as Utils from "utils";
import * as Styled from "./styled";
import * as Constants from "./constants";

interface ISkyPredictionProps {
  isLoading: boolean
  flights: IGetFlightsResponse
}

export const SkyPrediction = ({ flights, isLoading }: ISkyPredictionProps) => {
  const renderFlightItem = useCallback((data: IFlyFlight) => (
    <FlightItem
      status={data.status}
      section={data.section}
      key={data.flightNumber}
      airline={data.carrierFsCode}
      flightNumber={data.flightNumber}
      delayProbability={data.delayProbability}
      scheduledArrivalDate={data.arrivalDate.dateLocal}
      scheduledArrivalAirport={data.arrivalAirportFsCode}
      cancelationProbability={data.cancelationProbability}
      scheduledDepartureDate={data.departureDate.dateLocal}
      scheduledDepartureAirport={data.departureAirportFsCode}
    />
  ), []);

  const modCancellation = [
    ...(flights as IGetFlightsResponse || {})[EResultVariant.BETWEEN_30_AND_60_MINUTES] ?? [],
    ...(flights as IGetFlightsResponse || {})[EResultVariant.BETWEEN_60_AND_120_MINUTES] ?? [],
  ];

  const lowCancellation = (flights as IGetFlightsResponse || {})[EResultVariant.LESS_THAN_30_MINUTES] ?? [];
  const higCancellation = (flights as IGetFlightsResponse || {})[EResultVariant.OVER_120_MINUTES_OR_CANCELLED] ?? [];

  const higCondition = Boolean(!isLoading && !higCancellation.length);
  const lowCondition = Boolean(!isLoading && !lowCancellation.length);
  const modCondition = Boolean(!isLoading && !modCancellation.length);

  const higHeight = (Boolean(higCancellation.length) && !isLoading) ? Utils.calculateHeight(higCancellation.length, 82, 400) : "400";
  const modHeight = (Boolean(modCancellation.length) && !isLoading) ? Utils.calculateHeight(modCancellation.length, 82, 400) : "400";
  const lowHeight = (Boolean(lowCancellation.length) && !isLoading) ? Utils.calculateHeight(lowCancellation.length, 82, 400) : "400";

  const renderLabel = (section: ESection) => {
    if (ESection.HIG === section) return (
      <>
        <Styled.DisplayFlex>
          <Styled.SectionLabel> {Constants.SectionMap.HIG} </Styled.SectionLabel>
          <Styled.LabelExtra> {Constants.SectionExtraMap.HIG} </Styled.LabelExtra>
        </Styled.DisplayFlex>
      </>
    );

    if (ESection.MOD === section) return (
      <>
        <Styled.DisplayFlex>
          <Styled.SectionLabel> {Constants.SectionMap.MOD} </Styled.SectionLabel>
          <Styled.LabelExtra> {Constants.SectionExtraMap.MOD} </Styled.LabelExtra>
        </Styled.DisplayFlex>
        <If condition={!isLoading && modCancellation.length}>
          <Styled.LabelCount> {modCancellation.length} </Styled.LabelCount>
        </If>
      </>
    );

    return (
      <>
        <Styled.DisplayFlex>
          <Styled.SectionLabel> {Constants.SectionMap.LOW} </Styled.SectionLabel>
          <Styled.LabelExtra> {Constants.SectionExtraMap.LOW} </Styled.LabelExtra>
        </Styled.DisplayFlex>
        <If condition={!isLoading && lowCancellation.length}>
          <Styled.LabelCount> {lowCancellation.length} </Styled.LabelCount>
        </If>
      </>
    );
  };

  return (
    <Styled.Container>
      <Styled.RiskBlockWrapper>
        <Styled.RiskSection risk="high">
          <Styled.RiskTitleRow risk="high">
            <Styled.RiskTitle>Average Delay</Styled.RiskTitle>
            <Styled.MinutesBadge risk="high">
              <span className="value">120</span>
              <span className="label">min</span>
            </Styled.MinutesBadge>
          </Styled.RiskTitleRow>
        </Styled.RiskSection>
        <Styled.RiskScrollDiv>
          <ScrollDiv height={higHeight} styles={Styled.ListBoxStyles}>
            <FlightEmpty condition={higCondition} />
            <AviationLoader isLoading={isLoading} />
            {!isLoading && higCancellation.map((data) => renderFlightItem({ ...data, section: ESection.HIG }))}
          </ScrollDiv>
        </Styled.RiskScrollDiv>
      </Styled.RiskBlockWrapper>
      <Styled.RiskBlockWrapper>
        <Styled.RiskSection risk="moderate">
          <Styled.RiskTitleRow risk="moderate">
            <Styled.RiskTitle>Average Delay</Styled.RiskTitle>
            <Styled.MinutesBadge risk="moderate">
              <span className="value">30-120</span>
              <span className="label">min</span>
            </Styled.MinutesBadge>
          </Styled.RiskTitleRow>
        </Styled.RiskSection>
        <Styled.RiskScrollDiv>
          <ScrollDiv height={modHeight} styles={Styled.ListBoxStyles}>
            <FlightEmpty condition={modCondition} />
            <AviationLoader isLoading={isLoading} />
            {!isLoading && modCancellation.map((data) => renderFlightItem({ ...data, section: ESection.MOD }))}
          </ScrollDiv>
        </Styled.RiskScrollDiv>
      </Styled.RiskBlockWrapper>
      <Styled.RiskBlockWrapper>
        <Styled.RiskSection risk="low">
          <Styled.RiskTitleRow risk="low">
            <Styled.RiskTitle>Average Delay</Styled.RiskTitle>
            <Styled.MinutesBadge risk="low">
              <span className="value">0-30</span>
              <span className="label">min</span>
            </Styled.MinutesBadge>
          </Styled.RiskTitleRow>
        </Styled.RiskSection>
        <Styled.RiskScrollDiv>
          <ScrollDiv height={lowHeight} styles={Styled.ListBoxStyles}>
            <FlightEmpty condition={lowCondition} />
            <AviationLoader isLoading={isLoading} />
            {!isLoading && lowCancellation.map((data) => renderFlightItem({ ...data, section: ESection.LOW }))}
          </ScrollDiv>
        </Styled.RiskScrollDiv>
      </Styled.RiskBlockWrapper>
    </Styled.Container>
  );
};



