export const FlightKeys = {
  predict: ["predict"],
  flights: ["flights"],
  airports: ["airports"]
};

export const joinKeys = (param: string, keys: Array<string>) => [...keys, param];
