import cors from "cors";
import express from "express";

import { UsersRouter } from "./users/routes";
import { FlightRouter } from "./flights/routes";
import { AirlinesRouter } from "./routes/routes";

export const app = express();

app.use(cors({
  origin: true
}));

cors({ origin: true });

app.use("/air", FlightRouter);
app.use("/users", UsersRouter);
app.use("/firestore", AirlinesRouter);
