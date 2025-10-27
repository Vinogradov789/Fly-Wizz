export enum EDatabase {
  USERS = "users",
  ROUTES = "routes",
  GENERALIZED = "generalized",
  AIRLINES_ROUTES = "airlines-routes",
  AIRLINES_PREPARE_MAP = "prepare-airlines-routes"
}

export enum EFirestore {
  MERGE = "MERGE",
};

export const MFirestore = {
  [EFirestore.MERGE]: { merge: true },
};

export enum EAirlines {
  WZ = "WZ",
  U2 = "U2",
  BA = "BA",
  FR = "FR",
  AY = "AY",
  W4 = "W4",
  W6 = "W6",
  W9 = "W9",
  WMT = "WMT",
  WUK = "WUK",
  WZZ = "WZZ",
}