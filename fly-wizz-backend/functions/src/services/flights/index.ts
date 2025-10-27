/* API */
export * from "./google";
export * from "./cirium";
export * from "./amadeus";
export * from "./weather";
export * from "./aviation";

/* INTERFACES */
export * from "./weather/interfaces";
export * from "./amadeus/interfaces";
export * from "./aviation/interfaces";

export {
  EHl,
  EEngine,
  ECurrency,
  EGoogleType,
  IBestFlight,
  IOtherFlight,
  IFlightsResponse as IGoogleFlights,
} from "./google/interfaces";

export {
  ERoute,
  IOperationalTimes,
  IPublishedArrival,
  IActualGateArrival,
  IPublishedDeparture,
  IActualGateDeparture,
} from "./cirium/interfaces";
