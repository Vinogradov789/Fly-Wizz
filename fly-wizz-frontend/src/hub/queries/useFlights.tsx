import { useQuery } from "react-query";
import { useStateControl } from "hooks";
import { trackPromise } from "react-promise-tracker";

import { FlightKeys } from "hub/keys";
import { flightsApi } from "api/flights";
import { IGetFlightsParams } from "api/flights/interfaces";
import { flights } from "pages/SkyCast/Prediction/constants";

export const useFlights = () => {
  const {
    state: {
      arrivalDate,
      arrivalCode,
      airlineCode,
      departureCode,
   }, setState
  } = useStateControl();

  const params: IGetFlightsParams = {
    max: 20,
    type: 2,
    stops: 1,
    adults: 1,
    airlineCode,
    arrivalCode,
    departureCode,
    service: "AVIATION_EDGE",
    scheduledArrivalDate: arrivalDate,
  };

  const handleForceStop = () => setState({ search: false });

  return useQuery(FlightKeys.flights, () => {
    const isReady = Boolean(
      params.airlineCode
      && params.arrivalCode
      && params.departureCode
      && params.scheduledArrivalDate
    );

    if (!isReady) return new Promise((resolve) => resolve({ data: flights }));

    return trackPromise(flightsApi.getFlights(params));
  }, {
    staleTime: Infinity,
    cacheTime: Infinity,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    onError: handleForceStop,
    onSuccess: handleForceStop
  });
}
