export enum EUserRole {
  ADMIN = "ADMIN",
  CLIENT = "CLIENT",
}

export interface IUserDTO {
  id: string
  email: string
  role: EUserRole
  lastName: string
  firstName: string
  password: string
  createdAt: string
  updatedAt: string
}
