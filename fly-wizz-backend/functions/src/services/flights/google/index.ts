import { HttpService } from "services";

import {
  GoogleAPI,
  PreparedData,
} from "./constants";

import {
  IFlightsPayload,
  IFlightsResponse,
} from "./interfaces";

export class GoogleService {
  http = new HttpService(GoogleAPI.APP_URL);

  async getFlights(data: IFlightsPayload): Promise<IFlightsResponse> {
    return this.http.get(GoogleAPI.FLIGHTS, {
      params: {
        ...data,
        ...PreparedData,
      }
    });
  }
}
