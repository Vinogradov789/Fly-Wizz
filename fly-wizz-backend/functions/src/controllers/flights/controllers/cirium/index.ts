import {
  IPredictAirportOut,
  IPredictAirportParams
} from "./interfaces";

import { CiriumService } from "services";

export class CiriumController {
  ciriumService = new CiriumService();

  async predictDelayAirport(params: IPredictAirportParams): Promise<IPredictAirportOut> {
    const airport = await this.ciriumService.getAirportDelay({
      airports: `${params.departureCode}, ${params.arrivalCode}`,
    });

    return airport.delayIndexes.reduce((delay, acc) => ({
      canceled: acc.canceled + delay.canceled,
      delayed15: acc.delayed15 + delay.delayed15,
      delayed30: acc.delayed30 + delay.delayed30,
      delayed45: acc.delayed45 + delay.delayed45,
    }), {
      canceled: 0,
      delayed15: 0,
      delayed30: 0,
      delayed45: 0,
    } as IPredictAirportOut);
  }
}
