import * as functions from "firebase-functions";

import {
  initializeCors,
  initializeFirebase
} from "./services";

import {
  ESchedule,
  ETimeZones,
  ERequestTimeout
} from "enums";

import { app } from "./api";
import { AirlinesDelayMapController } from "controllers";

initializeCors();
initializeFirebase();

export const api = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .https
  .onRequest(app);

export const generalizing = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .https
  .onCall(AirlinesDelayMapController.generalizing);

export const processingRoutes = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .https
  .onCall(AirlinesDelayMapController.processingRoutes);

export const processingReset = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.ONCE_A_DAY_23_00)
  .timeZone(ETimeZones.UTC)
  .onRun(AirlinesDelayMapController.proccessingReset);

export const processingForU2 = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForU2);

export const processingForBA = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForBA);

export const processingForFR = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForFR);

export const processingForAY = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForAY);

export const processingForW4 = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForW4);

export const processingForW6 = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForW6);

export const processingForW9 = functions.runWith({ timeoutSeconds: ERequestTimeout.NINE_MINUTE })
  .pubsub
  .schedule(ESchedule.E1_MINUTE)
  .timeZone(ETimeZones.EUROPE_BERLIN)
  .onRun(AirlinesDelayMapController.processingForW9);