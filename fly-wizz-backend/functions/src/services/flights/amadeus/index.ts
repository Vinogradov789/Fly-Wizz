import {
  EAuthType,
  HttpService,
} from "services";

import {
  AmadeusAPI,
  AmadeusConfig,
  DefaultPredictResponse,
  DefaultGetAirportsPayload,
  DefaultGetAirportsResponse,
} from "./constants";

import {
  IAuthResponse,
  IDelayPayload,
  IFlightsPayload,
  IGetAirportsPayload,
  IGetAirportsResponse,
  IFlightOfferResponse,
  IAirportDelayPayload,
  IAirportDelayResponse,
  IPredictDelayResponse,
} from "./interfaces";

export class AmadeusService {
  http = new HttpService(AmadeusAPI.APP_URL);

  auth(): Promise<IAuthResponse> {
    const query = `/${AmadeusAPI.V1}/${AmadeusAPI.AUTH}`;

    const params = {
      grant_type: "client_credentials",
      client_id: AmadeusConfig.APP_KEY,
      client_secret: AmadeusConfig.API_SECRET,
    };

    return this.http.post(query, params, null, "form");
  }

  async getAirports(params: IGetAirportsPayload): Promise<IGetAirportsResponse> {
    const { access_token } = await this.auth();

    const query = `/${AmadeusAPI.V1}/${AmadeusAPI.AIRPORTS_SEARCH}`;

    return this.http.get(query, { params: {
      keyword: params.query,
      ...DefaultGetAirportsPayload
    }}, {
      token: access_token,
      type: EAuthType.BEARER,
    }, DefaultGetAirportsResponse);
  }

  async predictDelay(params: IDelayPayload): Promise<IPredictDelayResponse> {
    const { access_token } = await this.auth();

    const query = `/${AmadeusAPI.V1}/${AmadeusAPI.PREDICT_DELAY}`;

    return this.http.get(query, { params }, {
      token: access_token,
      type: EAuthType.BEARER,
    }, DefaultPredictResponse);
  }

  async predictAirportDelay(params: IAirportDelayPayload): Promise<IAirportDelayResponse> {
    const { access_token } = await this.auth();

    const query = `/${AmadeusAPI.V2}/${AmadeusAPI.PREDICT_AIRPORT_DELAY}`;

    return this.http.get(query, { params }, {
      token: access_token,
      type: EAuthType.BEARER
    })
  }

  async getScheduledFlights(params: IFlightsPayload): Promise<IFlightOfferResponse> {
    const { access_token } = await this.auth();

    const query = `/${AmadeusAPI.V2}/${AmadeusAPI.FLIGHTS}`;

    return this.http.get(query, {params}, {
      token: access_token,
      type: EAuthType.BEARER,
    });
  }
}
