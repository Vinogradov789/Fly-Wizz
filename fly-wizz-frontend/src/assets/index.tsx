import React from "react";

import EmptyFlight from "assets/empty.svg";
import SearchButton from "assets/search-btn.svg";

export const AirplaneSearchIcon = (
  <>
    <img src={require("./search.png")} alt="Icon" style={{ width: 300, height: 300 }}/>
  </>
);

export const SearchButtonIcon = (
  <>
    <img src={SearchButton} alt="Icon" style={{ width: 30, height: 30, color: "#03478a" }}/>
  </>
);

export const EmptyFlighIcon = (
  <>
    <img src={EmptyFlight} alt="Icon" style={{ width: 300, height: 300, color: "#03478a" }}/>
  </>
);

export const SmallEmptyFlighIcon = (
  <>
    <img src={EmptyFlight} alt="Icon" style={{ width: 200, height: 200, color: "#03478a" }}/>
  </>
);


export const ArrivedIcon = (
  <>
    <img src={require("./arrived.png")} alt="Icon" style={{ width: 20, height: 20 }}/>
  </>
);

export const FlightMapIcon = (
  <>
    <img src={require("./flightMap.png")} alt="Icon" style={{ width: 240, height: 20 }} />
  </>
);

export const SmallFlightMapIcon = (
  <>
    <img src={require("./flightMap.png")} alt="Icon" style={{ width: 150, height: 20 }} />
  </>
);

export const DepartureIcon = (
  <>
    <img src={require("./departure.png")} alt="Icon" style={{ width: 20, height: 20 }} />
  </>
);

export const CalendarIcon = (
  <>
    <img src={require("./calendar.png")} alt="Icon" style={{ width: 24, height: 24 }} />
  </>
);

export const AirIcon = (
  <>
    <img src={require("./air.png")} alt="Icon" style={{ width: 20, height: 20 }} />
  </>
);

export const AirHeaderIcon = (
  <>
    <img src={require("./air.png")} alt="Icon" style={{ width: 25, height: 25 }} />
  </>
);

export const TicketIcon = (
  <>
    <img src={require("./ticket.png")} alt="Icon" style={{ width: 20, height: 20 }} />
  </>
);
