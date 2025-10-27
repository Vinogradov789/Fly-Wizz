import * as express from "express";
import { UsersAPI } from "./api";

export const UsersRouter = express.Router();

UsersRouter.post("/login", UsersAPI.loginUp);
UsersRouter.post("/sign-up", UsersAPI.signUp);
