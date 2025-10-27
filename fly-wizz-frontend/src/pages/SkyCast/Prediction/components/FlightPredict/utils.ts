import { EPredictGradient } from "./styled";
import { ESection } from "pages/SkyCast/Prediction/interfaces";

interface IPredictColor {
  percentageColor: string
  gradient: EPredictGradient
}

export const getPredictColor = (percentage: number): IPredictColor => {
  const styles: IPredictColor = {
    percentageColor: "#008000",
    gradient: EPredictGradient.GREEN,
  };

  if (percentage <= 40) return {
    percentageColor: "#008000",
    gradient: EPredictGradient.GREEN,
  }

  if (percentage <= 70) return {
    percentageColor: "#E3AA19",
    gradient: EPredictGradient.YELLOW,
  }

  if (percentage <= 100) return {
    percentageColor: "#AA0808",
    gradient: EPredictGradient.RED,
  }

  return styles;
}

export const normalizePercentage = (percentageString: string, section: ESection): number => {
  const percentageValue = parseFloat(percentageString.replace('%', ''));

  if (isNaN(percentageValue)) return 0

  const normalizedValue = percentageValue * 100;
  const roundedValue = normalizedValue.toFixed(0);

  return Number(roundedValue);
}
