import { UsersController } from "controllers";
import { Request, Response } from "firebase-functions";
import { EStatus, ApiResponse, ECommonMessages } from "services";

export class UsersAPI {
  static async signUp(req: Request, res: Response, nest: any) {
    const controller = new UsersController();

    try {
      const response = await controller.signUp(req.body);

      return ApiResponse.success(res, ECommonMessages.SUCCESS, response);
    } catch (error) {
      return ApiResponse.error(nest, EStatus.ERROR, error as Error);
    }
  }

  static async loginUp(req: Request, res: Response, nest: any) {
    const controller = new UsersController();

    try {
      const response = await controller.loginUp(req.body);

      return ApiResponse.success(res, ECommonMessages.SUCCESS, response);
    } catch (error) {
      return ApiResponse.error(nest, EStatus.ERROR, error as Error);
    }
  }
}
