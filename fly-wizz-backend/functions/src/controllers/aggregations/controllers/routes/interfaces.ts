export interface ICreateRouteParams {
  route: IRoute
  airlineCode: string
}

export interface IRoute {
  [key: string]: any

  arrivalCode: string
  departureCode: string
}

export interface ISetRoutesParams {
  routes: IRoute[]
  airlineCode: string
}