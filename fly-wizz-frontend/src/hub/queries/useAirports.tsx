import { useQuery } from "react-query";
import { trackPromise } from "react-promise-tracker";

import { FlightKeys } from "hub/keys";
import { flightsApi } from "api/flights";

export const useAirports = () => {
  return useQuery(FlightKeys.airports, () => trackPromise(flightsApi.getAirports(), "airports"), {
    staleTime: Infinity,
    cacheTime: Infinity,
    refetchOnMount: false,
    refetchInterval: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });
};
