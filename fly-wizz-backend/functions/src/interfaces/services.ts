export interface IServiceConfig {
  APP_KEY: string
  API_SECRET: string
}

export interface IServiceAPIConfig {
  APP_URL: string
  APP_VERSION: string

  [key: string]: any
}
