import { Request, Response } from "firebase-functions";

import { AirlinesRoutesController } from "controllers";
import { EStatus, ApiResponse, ECommonMessages } from "services";

export class RoutesAPI {
  static async setRoutes(req: Request, res: Response, nest: any) {
    const controller = new AirlinesRoutesController();

    try {
      const response = await controller.setRoutes(req.body);

      return ApiResponse.success(res, ECommonMessages.SUCCESS, response);
    } catch (error) {
      return ApiResponse.error(nest, EStatus.ERROR, error as Error);
    }
  }
}

