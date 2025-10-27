import { IMap } from "interfaces";

export enum EAuthType {
  BEARER = "BEARER",
  X_API_KEY = "API_KEY",
}

interface IAuth {
  token: string
  type: EAuthType
}

interface IOptions {
  params?: IMap<any>
  headers?: IMap<any>
}

export class HttpService {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  builder(paths: Array<string>): string {
    return paths.reduce((url, path) => url += `/${path}`, ``);
  }

  async post(endpoint: string, body: IMap<any>, auth?: IAuth|null, contentType: "json" | "form" = "json"): Promise<any> {
    let headers: HeadersInit = {
      "Content-Type": contentType === "json" ? "application/json" : "application/x-www-form-urlencoded",
    };

    if (auth) {
      if (EAuthType.BEARER === auth.type) {
        headers["Authorization"] = `Bearer ${auth.token}`;
      }
    }

    let requestBody: string;

    if (contentType === "json") {
      requestBody = JSON.stringify(body);
    } else {
      requestBody = new URLSearchParams(body as any).toString();
    }

    const url = `${this.baseUrl}${endpoint}`;

    console.info("HttpService - POST", url);

    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: requestBody,
    });

    if (!response.ok) {
      throw new Error(`HttpService Error: ${response.status}`);
    }

    return response.json();
  }

  async get(endpoint: string, options?: IOptions, auth?: IAuth|null, onErrorResponse?: any): Promise<any> {
    let url = `${this.baseUrl}${endpoint}`;

    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (auth) {
      if (EAuthType.X_API_KEY === auth.type) headers["X-API-Key"] = auth.token;

      if (EAuthType.BEARER === auth.type) headers["Authorization"] = `Bearer ${auth.token}`;
    }

    if (options && options.params) {
      const queryParams = new URLSearchParams(options.params);

      url += `?${decodeURIComponent(queryParams.toString())}`;
    }

    console.info("HttpService - GET", url);

    const response = await fetch(url, {
      headers,
      method: "GET",
    });

    if (!response.ok) {
      if (onErrorResponse) return new Promise((resolve) => resolve(onErrorResponse));

      throw new Error(`HttpService Error: ${response.status}`);
    }

    return response.json();
  }
}
