import { ESupportedAirlineCodes } from "interfaces";

export const AirlineMap: Record<ESupportedAirlineCodes, string> = {
  [ESupportedAirlineCodes.AY]: "Finnair",
  [ESupportedAirlineCodes.FR]: "Ryanair",
  [ESupportedAirlineCodes.U2]: "Easyjet",
  [ESupportedAirlineCodes.W9]: "Wizz Air",
  [ESupportedAirlineCodes.W6]: "Wizz Air",
  [ESupportedAirlineCodes.W4]: "Wizz Air",
  [ESupportedAirlineCodes.BA]: "British Airways",
};

export const AirlineLogoMap: Record<ESupportedAirlineCodes, string> = {
  [ESupportedAirlineCodes.AY]: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Finnair_Logo.svg",
  [ESupportedAirlineCodes.BA]: "https://upload.wikimedia.org/wikipedia/sco/4/42/British_Airways_Logo.svg",
  [ESupportedAirlineCodes.FR]: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Ryanair_logo.svg/1280px-Ryanair_logo.svg.png",
  [ESupportedAirlineCodes.U2]: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/EasyJet_logo.svg/2560px-EasyJet_logo.svg.png",
  [ESupportedAirlineCodes.W4]: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Wizz_Air_logo_2015.svg/1200px-Wizz_Air_logo_2015.svg.png",
  [ESupportedAirlineCodes.W6]: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Wizz_Air_logo_2015.svg/1200px-Wizz_Air_logo_2015.svg.png",
  [ESupportedAirlineCodes.W9]: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Wizz_Air_logo_2015.svg/1200px-Wizz_Air_logo_2015.svg.png",
};

export const AirlinesOptions = [
  { label: "FR / Ryanair", value: "FR" },
  { label: "AY / Finnair", value: "AY" },
  { label: "U2 / Easy Jet", value: "U2" },
  { label: "BA / British Airways", value: "BA" },
  { label: "W9 / Wizz Air UK", value: "W9" },
  { label: "W4 / Wizz Air Malta", value: "W4" },
  { label: "W6 / Wizz Air Hungary", value: "W6" },
];

export const ErrorsFiltersMap = {
  airlineCode: "Airline is required field",
  arrivalCode: "To Country is required field",
  arrivalDate: "Arrival Date is required field",
  departureCode: "From Country is required field",
  departureDate: "Departure Date is required field",
};

