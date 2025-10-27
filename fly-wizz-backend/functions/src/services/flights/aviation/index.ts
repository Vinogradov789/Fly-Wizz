import * as Utils from "utils";
import { HttpService } from "services";

import {
  AviationAPI,
  AviationConfig
} from "./constants";

import {
  IFlightPayload,
  IFlightResponse,
  IAirportsResponse,
  IFutureFlightPayload,
  IFlightHistoryPayload,
  IFutureFlightResponse,
  IFlightHistoryResponse,
} from "./interfaces";

export class AviationEdgeService {
  http = new HttpService(AviationAPI.APP_URL);

  async getAirports(city: string): Promise<IAirportsResponse> {
    const response = await this.http.get(AviationAPI.AUTOCOMPLETE, { params: {
      city,
      key: AviationConfig.API_KEY,
    }});

    return response.airportsByCities;
  }

  async getFlightData(data: IFlightPayload): Promise<IFlightResponse[]> {
    return this.http.get(AviationAPI.FLIGHTS, { params: {
      ...data,
      key: AviationConfig.API_KEY,
    }});
  }

  async getFutureFlights(data: IFutureFlightPayload): Promise<IFutureFlightResponse> {
    return this.http.get(AviationAPI.FUTURE_FLIGHTS, { params: {
      ...data,
      key: AviationConfig.API_KEY,
    }});
  }

  async getFlightHistoryData(data: IFlightHistoryPayload): Promise<IFlightHistoryResponse[]> {
    const range = Utils.getLastMonthDateRange();

    return this.http.get(AviationAPI.FLIGHTS_HISTORY, { params: {
      ...range,
      ...data,
      key: AviationConfig.API_KEY,
    }});
  }
}
