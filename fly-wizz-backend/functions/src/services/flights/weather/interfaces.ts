interface Barometer {
  hg: number;
  hpa: number;
  kpa: number;
  mb: number;
}

interface Cloud {
  base_feet_agl: number;
  base_meters_agl: number;
  code: string;
  text: string;
  feet: number;
  meters: number;
}

interface Dewpoint {
  celsius: number;
  fahrenheit: number;
}

interface Elevation {
  feet: number;
  meters: number;
}

interface Geometry {
  coordinates: number[];
  type: string;
}

interface Station {
  geometry: Geometry;
  location: string;
  name: string;
  type: string;
}

interface Temperature {
  celsius: number;
  fahrenheit: number;
}

interface Visibility {
  miles: string;
  miles_float: number;
  meters: string;
  meters_float: number;
}

interface Wind {
  degrees: number;
  speed_kph: number;
  speed_kts: number;
  speed_mph: number;
  speed_mps: number;
}

export interface IWeather {
  icao: string;
  barometer: Barometer;
  clouds: Cloud[];
  dewpoint: Dewpoint;
  elevation: Elevation;
  flight_category: string;
  humidity: { percent: number };
  observed: string;
  station: Station;
  temperature: Temperature;
  raw_text: string;
  visibility: Visibility;
  wind: Wind;
}

export interface IWeatherResponse {
  data: IWeather[]
}
