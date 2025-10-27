import { EResultVariant } from "interfaces";

export const SectionMap = {
  LOW: "Low Cancellation Risk",
  HIG: "High Cancellation Risk",
  MOD: "Moderate Cancellation Risk",
};

export const SectionExtraMap = {
  LOW: "0-30 minutes",
  MOD: "30-120 minutes",
  HIG: "120 minutes",
};

export const SectionTooltipMap = {
  LOW: "Low Cancellation Risk: Predicted delays of less than 30 minutes fall under this category. This prediction applies only to flights within this section. ",
  MOD: "Moderate Cancellation Risk: This category encompasses predicted delays ranging from 30 to 60 minutes. The prediction is specific to flights grouped in this section. ",
  HIG: "High Cancellation Risk: Flights with predicted delays of over 60 minutes, or those that are cancelled, are classified here. This prediction is relevant only to flights within this section. ",
};

export const flights = {
  [EResultVariant.LESS_THAN_30_MINUTES]: [],
  [EResultVariant.BETWEEN_30_AND_60_MINUTES]: [],
  [EResultVariant.BETWEEN_60_AND_120_MINUTES]: [],
  [EResultVariant.OVER_120_MINUTES_OR_CANCELLED]: [],
};
