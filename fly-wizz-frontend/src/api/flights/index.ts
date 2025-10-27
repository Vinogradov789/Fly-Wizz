import {
  IAirportsResponse,
  IGetFlightsParams,
  IPredictDelayParams,
  IGetFlightsResponse,
  IPredictDelayResponse
} from "./interfaces"

import { HttpResponse, httpService } from "services";

export class FlightsApi {
  private readonly baseUrl = "https://us-central1-flywizz-app.cloudfunctions.net/api/air";

  async getAirports(): Promise<HttpResponse<IAirportsResponse[]>> {
    return httpService.post({ url: `${this.baseUrl}/airports` });
  }

  async getFlights(params: IGetFlightsParams): Promise<HttpResponse<IGetFlightsResponse>> {
    return httpService.post({
      url: `${this.baseUrl}/flights`,
      data: params
    });
  }

  async predictDelay(params: IPredictDelayParams): Promise<HttpResponse<IPredictDelayResponse>> {
    return httpService.post({
      url: `${this.baseUrl}/predict-delay`,
      data: params
    });
  }
}

export const flightsApi = new FlightsApi();


