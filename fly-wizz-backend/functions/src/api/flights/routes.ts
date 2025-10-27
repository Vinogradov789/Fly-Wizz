import * as express from "express";
import { FlightsAPI } from "./api";

export const FlightRouter = express.Router();

FlightRouter.post("/flights", FlightsAPI.getFlights);
FlightRouter.post("/airports", FlightsAPI.getAirports);
FlightRouter.post("/predict-delay", FlightsAPI.predictDelay);
