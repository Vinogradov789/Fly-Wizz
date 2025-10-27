import { FlightsController } from "controllers";
import { Request, Response } from "firebase-functions";
import { EStatus, ApiResponse, ECommonMessages, CiriumService } from "services";

export class FlightsAPI {
  static async getAirports(req: Request, res: Response, nest: any) {
    const service = new CiriumService();

    try {
      const response = await service.getAllAirports();

      return ApiResponse.success(res, ECommonMessages.SUCCESS, response.airports);
    } catch (error) {
      return ApiResponse.error(nest, EStatus.ERROR, error as Error);
    }
  }

  static async getFlights(req: Request, res: Response, nest: any) {
    const controller = new FlightsController();

    try {
      const response = await controller.getFlights(req.body);

      return ApiResponse.success(res, ECommonMessages.SUCCESS, response);
    } catch (error) {
      return ApiResponse.error(nest, EStatus.ERROR, error as Error);
    }
  }

  static async predictDelay(req: Request, res: Response, nest: any) {
    const controller = new FlightsController();

    try {
      const response = await controller.predictDelay(req.body);

      return ApiResponse.success(res, ECommonMessages.SUCCESS, response);
    } catch (error) {
      return ApiResponse.error(nest, EStatus.ERROR, error as Error);
    }
  }
}
