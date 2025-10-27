import { EAirlines } from "enums";
import { CodeSharesSupport, IMap, WizzAirCodesMap } from "../../interfaces";
import { FlightStatus } from "services/flights/cirium/interfaces";

interface ISplitDateAndTime {
  date: string
  time: string
}

interface IDateRange {
  date_to: string
  date_from: string
}

interface ISplitDate {
  day: string
  year: string
  month: string
  hour?: string
}

export const subtractOneMonth = (dateStr: string) => {
  const date = new Date(dateStr);

  if (date.getMonth() === 0) {
    date.setFullYear(date.getFullYear() - 1);
    date.setMonth(11);
  } else {
    date.setMonth(date.getMonth() - 1);
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const splitDateAndTime = (dateTime: string): ISplitDateAndTime => {
  return {
    date: dateTime.split("T")[0],
    time: dateTime.split("T")[1]
  }
};

export const removeSpace = (string: string) => string.replace(/\s/g, "");

export const getLastMonthDateRange = (): IDateRange => {
  const today = new Date();

  let month = today.getMonth();
  let year = today.getFullYear();

  if (month === 0) {
    month = 11;
    year--;
  } else {
    month--;
  }

  const dateTo = new Date(year, month, 20);
  const dateFrom = new Date(year, month, 1);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  return{
    date_to: formatDate(dateTo),
    date_from: formatDate(dateFrom),
  };
}

export const getHistoricalRange = (): IDateRange => {
  const today = new Date();
  const dateTo = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 4);
  const dateFrom = new Date(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate() - 20);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  return {
    date_to: formatDate(dateTo),
    date_from: formatDate(dateFrom),
  };
}

export const extractNumber = (string: string): string => {
  const match = string.match(/\d+/g);

  if (match) return parseInt(match.join(""), 10).toString();

  return "";
};

export const stripFlight = (airline: string, flightNumber: string) => {
  const regex = new RegExp(airline, 'gi');

  return flightNumber.replace(regex, '').trim();
};

export const splitDate = (time: string): ISplitDate => {
  const [date, timePart] = time.split(" ");
  const times = date.split("-");
  const hour = timePart ? timePart.split(":")[0] : "00";

  return {
    day: times[2],
    year: times[0],
    month: times[1],
    hour,
  };
};

export const splitAirports = (airports: string): Array<string> => airports.split(",");

/* Aviation */
export const calculateGeneralized = (generalized: IMap<any>, mergedMap: IMap<any>) => generalized.delay / Object.entries(mergedMap).length || 0;

export const calculateDuration = (departureTime: string, arrivalTime: string): string => {
  const departure = new Date(departureTime);
  const arrival = new Date(arrivalTime);
  
  const diffInMinutes = Math.floor((arrival.getTime() - departure.getTime()) / (1000 * 60));
  
  const hours = Math.floor(diffInMinutes / 60);
  const minutes = diffInMinutes % 60;
  
  return `${hours}H${minutes}`;
};

/* Filters */
export const multipleFilters = (acc: FlightStatus[], flight: FlightStatus, params: any) => {
  const isEqualAirline = Boolean(flight.carrierFsCode === params.airlineCode); 
  const isEqualDeparture = Boolean(flight.departureAirportFsCode === params.departureCode)

  const isWizzW4Query = EAirlines.W4 === params.airlineCode;
  const isWizzW6Query = EAirlines.W6 === params.airlineCode;
  const isWizzW9Query = EAirlines.W9 === params.airlineCode;

  const isWizzW4 = Boolean(isWizzW4Query && ( 
    flight.carrierFsCode === EAirlines.W4 || 
    (WizzAirCodesMap as any)[flight.carrierFsCode] === EAirlines.W4
  )); 

  const isWizzW6 = Boolean(isWizzW6Query && (
    flight.carrierFsCode === EAirlines.W6 || 
    (WizzAirCodesMap as any)[flight.carrierFsCode] === EAirlines.W6
  )); 

  const isWizzW9 = Boolean(isWizzW9Query && (
    flight.carrierFsCode === EAirlines.W9 || 
    (WizzAirCodesMap as any)[flight.carrierFsCode] === EAirlines.W9
  )); 

  const isCodeshare = flight
    .codeshares
    .some(code => CodeSharesSupport.includes(code.fsCode.toUpperCase() as EAirlines))

  const isWizzAirCondition = Boolean(isWizzW4 || isWizzW6 || isWizzW9);
  const isMainCondition = Boolean((isEqualAirline || isCodeshare) && isEqualDeparture);

  if (isWizzAirCondition) { 
    acc.push({ 
      ...structuredClone(flight), 
      ...(isWizzW4 ? { carrierFsCode: EAirlines.W4 } : {}),
      ...(isWizzW6 ? { carrierFsCode: EAirlines.W6 } : {}),
      ...(isWizzW9 ? { carrierFsCode: EAirlines.W9 } : {}),
    })
  } else if (isMainCondition) {
    acc.push(flight);
  }

  return acc;
}