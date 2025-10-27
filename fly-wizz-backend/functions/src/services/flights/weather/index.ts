import {
  EAuthType,
  HttpService
} from "services";

import { IWeatherResponse } from "./interfaces";
import { WeatherAPI, WeatherConfig } from "./constants";

export class AviationWeatherService {
  http = new HttpService(WeatherAPI.APP_URL);

  async getWeatherData(airportCode: string): Promise<IWeatherResponse> {
    return this.http.get(`/${airportCode}/${WeatherAPI.DECODED}`, {}, {
      type: EAuthType.X_API_KEY,
      token: WeatherConfig.API_KEY
    });
  }
}
