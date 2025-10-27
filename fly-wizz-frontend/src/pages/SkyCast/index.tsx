import React from "react";
import { usePromiseTracker } from "react-promise-tracker";

import { useFlights } from "hub";
import { SkyFilters } from "pages/SkyCast/Filters";
import { SkyPrediction } from "pages/SkyCast/Prediction";

import { HttpResponse } from "services";
import { IGetFlightsResponse } from "api/flights/interfaces";

import * as Constants from "pages/SkyCast/Prediction/constants";

export const SkyCastPage = () => {
  const { promiseInProgress } = usePromiseTracker();
  const { refetch, data: response = { data: Constants.flights }} = useFlights();

  const flights = (response as HttpResponse<IGetFlightsResponse>).data;

  return (
    <>
      <SkyFilters refetch={refetch} />
      <SkyPrediction
        flights={flights}
        isLoading={promiseInProgress}
      />
    </>
  );
};
