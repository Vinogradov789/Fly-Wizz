import { useQuery } from "react-query";

import { flightsApi } from "api/flights";
import { FlightKeys, joinKeys } from "hub/keys";
import { IPredictDelayParams } from "api/flights/interfaces";

export const useFlyWizzPredict = (params: IPredictDelayParams) => (
  useQuery(joinKeys(params.flightNumber, FlightKeys.predict), () => flightsApi.predictDelay(params))
);
