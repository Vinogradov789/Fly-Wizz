import { Response } from "firebase-functions";

export enum EStatus {
  ERROR = "ERROR",
  SUCCESS = "SUCCESS",
  NOT_FOUND = "NOT_FOUND"
}

export enum ECommonMessages {
  FAILED = "Failed",
  SUCCESS = "Success",
}

export class ApiResponse<T = any> {
  data?: T
  error?: Error
  status: EStatus
  message: string

  constructor(status: EStatus, message: string, data?: T, error?: Error) {
    this.data = data;
    this.error = error;
    this.status = status;
    this.message = message;
  }

  static success<T>(res: Response, message: string, data?: T): ApiResponse<T> {
    const response = new ApiResponse<T>(EStatus.SUCCESS, message, data);

    return res.status(200).send(response) as any;
  }

  static error(nest: any, message: string, error: Error): ApiResponse<null> {
    return nest(error);
  }
}

