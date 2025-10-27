import { IOperationalTimes } from "services";

export const maxDistance = 60;

export const ConditionsMap = {
  isNotDoneFlight: (flight: any) => Boolean(
    !Array.isArray(flight.flightStatuses) ||
    !flight.flightStatuses.length ||
    ConditionsMap.isNotDoneTimes(flight.flightStatuses[0].operationalTimes)
  ),
  isNotDoneTimes: (times: IOperationalTimes) => Boolean(!times.actualGateArrival || !times.actualGateDeparture),
  isBrokenFlight: (flight: any) => Boolean(!flight || !Array.isArray(flight.flights) || !flight.flights.length),
};
