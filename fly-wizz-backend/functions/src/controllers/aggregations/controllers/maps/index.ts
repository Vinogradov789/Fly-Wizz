import * as admin from "firebase-admin";
import { isEqual, isNull, isObject, sortBy } from "lodash";

import { EStatus } from "services";
import { EAirlines, EDatabase, MFirestore } from "enums";
import { AviationController, AirlinesRoutesController } from "controllers";

import * as Utils from "utils";
import * as Interfaces from "../../interfaces";

export class AirlinesDelayMapController {
  static async proccessingReset() {
    const airlines = await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .get();

    for (const airline of airlines.docs) {
      const routes = await airline.ref.collection(EDatabase.ROUTES).get();

      for (const route of routes.docs) {
        await route.ref.set({ isDailyProcessed: false }, MFirestore.MERGE);
      }
    }

    return {
      status: EStatus.SUCCESS,
      message: "Routes reset successfully" 
    };
  }

  static async processingForU2() { 
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.U2 }) 

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.U2 });
    
    return response;
  }

  static async processingForBA() { 
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.BA })

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.BA });
    
    return response;
  }

  static async processingForFR() {
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.FR })

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.FR });
    
    return response;
  }

  static async processingForAY() { 
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.AY })

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.AY });
    
    return response;
  }

  static async processingForW4() { 
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.W4 })

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.W4 });

    return response;
  }

  static async processingForW6() { 
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.W6 })

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.W6 });

    return response;
  }

  static async processingForW9() { 
    const response = await AirlinesDelayMapController.processingRoutes({ airlineCode: EAirlines.W9 })

    if (response.status === EStatus.SUCCESS) 
      return await AirlinesDelayMapController.generalizing({ airlineCode: EAirlines.W9 });

    return response;
  }

  static async generalizing(params: Interfaces.IGeneralizing) {
    const routes = await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .doc(params.airlineCode)
      .collection(EDatabase.ROUTES)
      .get();

    let generalizedCount = 0;
    let generalizedDelay = 0;
    let generalizedUnknowCount = 0;
    let generalizedCancelationCount = 0;

    for (const route of routes.docs) {
      const calculated = route.data().calculated;

      if (calculated) {
        generalizedCount += calculated.generalizedCount || 0;
        generalizedDelay += calculated.generalizedDelay || 0;
        generalizedUnknowCount += calculated.generalizedUnknowCount || 0;
        generalizedCancelationCount += calculated.generalizedCancelationCount || 0;
      }
    }

    await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .doc(params.airlineCode)
      .collection(EDatabase.ROUTES)
      .doc(EDatabase.GENERALIZED)
      .set({
        generalizedCount,
        generalizedDelay,
        generalizedUnknowCount,
        generalizedCancelationCount,
      });

    return {
      status: EStatus.SUCCESS,
      message: "Generalized data calculated and saved successfully"
    };
  }

  static async calculateMap(params: Interfaces.ICalculateMap) {
    const aviationController = new AviationController();

    const calculated = await aviationController.getHistoricalPrediction({
      ...params,
      ...Utils.getHistoricalRange(),
    });

    const isHasNotFlights = isEqual(
      sortBy(Object.keys(calculated)),
      sortBy(Interfaces.DefaultKeys)
    );

    if (isHasNotFlights) return null;

    return calculated;
  }

  static async getCalculated(params: Interfaces.IGetCalculated) {
    const id = `${params.departureCode}-${params.arrivalCode}`;
    const airlinesRoutesController = new AirlinesRoutesController();

    const route = await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .doc(params.airlineCode)
      .collection(EDatabase.ROUTES)
      .doc(id)
      .get();

    if (!route.exists) {
      await airlinesRoutesController.createRoute({
        airlineCode: params.airlineCode, 
        route: { 
          isBroken: false,
          calculated: null,
          isDailyProcessed: false,
          arrivalCode: params.arrivalCode,
          departureCode: params.departureCode
        }
      });

      const generalized = await admin
        .firestore()
        .collection(EDatabase.AIRLINES_ROUTES)
        .doc(params.airlineCode)
        .collection(EDatabase.ROUTES)
        .doc(EDatabase.GENERALIZED)
        .get();

      return generalized.data() || null;  
    }

    return route.data()?.calculated;
  }

  static async processingRoutes(params: Interfaces.IProcessRoutes) {
    const routes = await admin
      .firestore()
      .collection(EDatabase.AIRLINES_ROUTES)
      .doc(params.airlineCode)
      .collection(EDatabase.ROUTES)
      .where("isDailyProcessed", "==", false)
      .get();

    if (!routes.docs.length) return {
      status: EStatus.ERROR,
      message: "Routes for proccess not found"
    }

    for (const route of routes.docs) {
      const proccesedData = {
        updatedAt: new Date(),
        isDailyProcessed: true,
      };

      try {
        const calculated = await AirlinesDelayMapController.calculateMap({
          ...params,
          ...Utils.getHistoricalRange(),
          arrivalCode: route.data().arrivalCode,
          departureCode: route.data().departureCode,
        });

        const isBroken = Boolean(!calculated ||
          (calculated && !calculated.generalizedCount)
        );

        await route.ref.set({ 
          isBroken, 
          calculated,
          ...proccesedData,
        }, MFirestore.MERGE);
      } catch (error) {
        let errorMessage = error;

        if (error instanceof Error) 
          errorMessage = error.message;
        else if (!isNull(error) && isObject(error)) 
          errorMessage = JSON.stringify(error); 
        else 
          errorMessage = String(error); 
    
        await route.ref.set({ 
          isBroken: true, 
          ...proccesedData,
          error: errorMessage, 
        }, MFirestore.MERGE);

        console.error(`Error processing route ${route.id} from airline ${params.airlineCode}: ${error}`);
      }
    }

    return { 
      status: EStatus.SUCCESS,
      message: "Routes processed successfully" 
    };
  }
}