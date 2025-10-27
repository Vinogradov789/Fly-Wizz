import {
  IPredictDelay,
  EResultVariant,
} from "services";

export const DefaultAmadeusDelay: IPredictDelay = [
  {
    delayProbability: "0",
    cancelationProbability: "0",
    generelizedCancelationProbability: "0",
    id: Math.random().toString(),
    result: EResultVariant.LESS_THAN_30_MINUTES
  },
  {
    delayProbability: "0",
    cancelationProbability: "0",
    generelizedCancelationProbability: "0",
    id: Math.random().toString(),
    result: EResultVariant.BETWEEN_30_AND_60_MINUTES
  },
  {
    delayProbability: "0",
    cancelationProbability: "0",
    generelizedCancelationProbability: "0",
    id: Math.random().toString(),
    result: EResultVariant.BETWEEN_60_AND_120_MINUTES
  },
  {
    delayProbability: "0",
    cancelationProbability: "0",
    generelizedCancelationProbability: "0",
    id: Math.random().toString(),
    result: EResultVariant.OVER_120_MINUTES_OR_CANCELLED
  }
];
