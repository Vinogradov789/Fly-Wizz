import { IUserDTO } from "entities";

export interface ILoginParams {
  email: string
  password: string
}

export interface ISignUpParams {
  email: string
  password: string
  lastName: string
  firstName: string
}

export interface IAuthorizedOut {
  token: string
  user: IUserDTO
}

export interface ICreateUserParams {
  email: string
  lastName: string
  firstName: string
  password: string
}

export interface IGetUserByIdParams {
  id: string
}

export interface IGetUserByEmailParams {
  email: string
}
