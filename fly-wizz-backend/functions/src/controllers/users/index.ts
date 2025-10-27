import * as admin from "firebase-admin";

import { EDatabase } from "enums";
import { IUserDTO, EUserRole } from "entities";

import {
  ILoginParams,
  ISignUpParams,
  IAuthorizedOut,
  ICreateUserParams,
  IGetUserByIdParams,
  IGetUserByEmailParams,
} from "./interfaces";

export class UsersController {
  async signUp(params: ISignUpParams): Promise<IAuthorizedOut> {
    const user = await this.createUser(params);

    return { user, token: "default" };
  }

  async loginUp(params: ILoginParams): Promise<IAuthorizedOut> {
    const user = await this.getUserByEmail(params);

    if (user.password !== params.password) throw new Error("Invalid password")

    return { user, token: "default" }
  }

  async createUser(params: ICreateUserParams): Promise<IUserDTO> {
    const service = await admin
      .firestore()
      .collection(EDatabase.USERS)
      .doc();

    const userDTO: IUserDTO = {
      ...params,
      id: service.id,
      role: EUserRole.ADMIN,
      createdAt: new Date().valueOf().toString(),
      updatedAt: new Date().valueOf().toString(),
    };

    await service.set(userDTO);

    return userDTO;
  }

  async getUserById(params: IGetUserByIdParams): Promise<IUserDTO> {
    const user = await admin
      .firestore()
      .collection(EDatabase.USERS)
      .doc(params.id)
      .get();

    if (!user.data()) throw new Error("User not found");

    return user.data() as IUserDTO;
  }

  async getUserByEmail(params: IGetUserByEmailParams): Promise<IUserDTO> {
    const user = await admin
      .firestore()
      .collection(EDatabase.USERS)
      .where("email", "==", params.email)
      .get();

    if (!user.docs[0] || !user.docs[0].data()) throw new Error("User not found");

    return user.docs[0].data() as IUserDTO;
  }
}
