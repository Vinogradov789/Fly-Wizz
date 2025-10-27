import * as admin from "firebase-admin";

import { EDatabase } from "enums";
import { EStatus } from "services";

import * as Interfaces from "./interfaces"; 

export class AirlinesRoutesController {
  async createRoute(params: Interfaces.ICreateRouteParams) {
    const { route, airlineCode } = params;

    const id = `${route.departureCode}-${route.arrivalCode}`;

    const query = await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .doc(airlineCode)
      .collection(EDatabase.ROUTES)
      .doc(id)
      .get();

    if (query.exists) return { 
      status: EStatus.ERROR, 
      message: "Route already exists" 
    };

    await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .doc(airlineCode)
      .collection(EDatabase.ROUTES)
      .doc(id)
      .set({ 
        ...route, 
        isDailyProcessed: false
      });

    return { status: EStatus.SUCCESS };
  }

  async setRoutes(params: Interfaces.ISetRoutesParams) {
    const { airlineCode, routes } = params;

    for (const route of routes) await this.createRoute({ route, airlineCode });

    return { status: EStatus.SUCCESS };
  } 
}