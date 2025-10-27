import { IWeather } from "services";

export class CalculationController {
  static adjustForWeather(weather: IWeather): number {
    if (!weather) return 0;

    const windSpeed = weather.wind.speed_kts;
    const isStrongWind = windSpeed > 30;
    const isStorm = weather.raw_text.includes("TS");

    if (isStorm || isStrongWind) {
      let delay = 15;

      if (windSpeed > 40) delay += 10;
      if (windSpeed > 50) delay += 15;

      return delay;
    }

    return 0;
  }
}
