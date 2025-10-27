import axios, {
  AxiosError,
  AxiosResponse,
  AxiosRequestConfig,
} from "axios";

export interface HttpResponse <T> {
  data: T
  error: string
  status: string
}

export interface HttpRequestParams {
  url: string

  data?: any
  config?: AxiosRequestConfig
}

class HttpService {
  private instance = axios.create();

  private handleResponseError(error: AxiosError): any {
    console.error("HTTP Request Error:", error);

    return {
      error,
      data: null,
      status: error.response?.status || null,
    };
  }

  private handleResponseSuccess<T>(response: AxiosResponse<T>): T {
    return response.data;
  }

  public async get<T>(params: HttpRequestParams): Promise<T> {
    try {
      const response = await this.instance.get<T>(params.url, params.config);

      return this.handleResponseSuccess<T>(response);
    } catch (error: any) {
      return this.handleResponseError(error);
    }
  }

  public async post<T>(params: HttpRequestParams): Promise<T> {
    try {
      const response = await this.instance.post<T>(params.url, params.data, params.config);

      return this.handleResponseSuccess<T>(response);
    } catch (error: any) {
      return this.handleResponseError(error);
    }
  }

  public async delete<T>(params: HttpRequestParams): Promise<T> {
    try {
      const response = await this.instance.delete<T>(params.url, params.config);

      return this.handleResponseSuccess<T>(response);
    } catch (error: any) {
      return this.handleResponseError(error);
    }
  }
}

export const httpService = new HttpService();
