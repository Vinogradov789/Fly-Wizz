import { HttpService } from "services";

import {
  CiriumAPI,
  CiriumConfig
} from "./constants";

import {
  IFlightsStatsPayload,
  IFlightsStatsResponse,
  IAllAirportsResponse,
  IAirportsDelayPayload,
  IAirportsDelayResponse,
  IScheduledFlightsPayload,
  IHistoricalFlightPayload,
  IHistoricalFlightResponse,
  IScheduledFlightsResponse
} from "./interfaces";

export class CiriumService {
  http = new HttpService(CiriumAPI.APP_URL);

  async getAllAirports(): Promise<IAllAirportsResponse> {
    const paths = [
      CiriumAPI.AIRPORTS,
      CiriumAPI.REST,
      CiriumAPI.V1,
      CiriumAPI.JSON,
      CiriumAPI.ACTIVE
    ];

    return this.http.get(this.http.builder(paths), {
      params: {
        appId: CiriumConfig.APP_ID,
        appKey: CiriumConfig.API_KEY
      }
    });
  }

  async getAirportDelay(params: IAirportsDelayPayload): Promise<IAirportsDelayResponse> {
    const paths = [
      CiriumAPI.DELAY_INDEX,
      CiriumAPI.REST,
      CiriumAPI.V1,
      CiriumAPI.JSON,
      CiriumAPI.AIRPORTS,
      params.airports,
    ];

    return this.http.get(this.http.builder(paths), {
      params: {
        appId: CiriumConfig.APP_ID,
        appKey: CiriumConfig.API_KEY
      }
    });
  }

  async getHistoricalFlight(params: IHistoricalFlightPayload): Promise<IHistoricalFlightResponse> {
    const paths = [
      CiriumAPI.FLIGHT_STATUS,
      CiriumAPI.HISTORICAL,
      CiriumAPI.REST,
      CiriumAPI.V3,
      CiriumAPI.JSON,
      CiriumAPI.FLIGHT,
      CiriumAPI.STATUS,
      params.airlineCode,
      params.flightNumber,
      params.route,
      params.year,
      params.month,
      params.day,
    ];

    return this.http.get(this.http.builder(paths), {
      params: {
        appId: CiriumConfig.APP_ID,
        appKey: CiriumConfig.API_KEY
      }
    });
  }

  async getScheduledFlights(params: IScheduledFlightsPayload): Promise<IScheduledFlightsResponse> {
    let paths = [
      CiriumAPI.SCHEDULES,
      CiriumAPI.REST,
      CiriumAPI.V1,
      CiriumAPI.JSON,
      CiriumAPI.FROM,
      params.departureAirportCode,
      CiriumAPI.TO,
      params.arrivalAirportCode,
      CiriumAPI.ARRIVING,
      params.year,
      params.month,
      params.day,
    ];

    return this.http.get(this.http.builder(paths), {
      params: {
        appId: CiriumConfig.APP_ID,
        appKey: CiriumConfig.API_KEY
      }
    });
  }

  async getFlightsStats(params: IFlightsStatsPayload): Promise<IFlightsStatsResponse> {
    let paths = [
      CiriumAPI.FLIGHT_STATUS,
      CiriumAPI.REST,
      CiriumAPI.V2,
      CiriumAPI.JSON,
      CiriumAPI.ROUTE,
      CiriumAPI.STATUS,
      params.departureCode,
      params.arrivalCode,
      params.route,
      params.year,
      params.month,
      params.day,
    ];

    return this.http.get(this.http.builder(paths), {
      params: {
        appId: CiriumConfig.APP_ID,
        appKey: CiriumConfig.API_KEY
      }
    });
  }
}
