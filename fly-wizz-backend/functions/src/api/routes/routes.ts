import * as express from "express";
import { RoutesAPI } from "./api";

export const AirlinesRouter = express.Router();

AirlinesRouter.post("/set-routes", RoutesAPI.setRoutes);

