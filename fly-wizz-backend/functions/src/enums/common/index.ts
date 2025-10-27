export enum EServices {
  CIRIUM = "CIRIUM",
  AMADEUS = "AMADEUS",
  FLY_WIZZ = "FLY_WIZZ",
  AVIATION_EDGE = "AVIATION_EDGE"
}

export enum ERequestTimeout {
  ONE_MINUTE = 60,
  TWO_MINUTE = 120,
  THREE_MINUTE = 180,
  FOUR_MINUTE = 240,
  FIVE_MINUTE = 300,
  SIX_MINUTE = 360,
  SEVEN_MINUTE = 420,
  EIGHT_MINUTE = 480,
  NINE_MINUTE = 540,
  TEN_MINUTE = 600,
}


export enum ETimeZones {
  UTC = "Etc/UTC",
  EUROPE_BERLIN = "Europe/Berlin",
}

export enum ESchedule {
  E1_MINUTE = "* * * * *",
  E10_MINUTES = "*/10 * * * *",
  ONCE_A_DAY_23_00 = "0 23 * * *",
}
