import type {
  DailyForecastItem,
  HourlyForecastItem,
  Location,
  OpenMeteoForecastResponse,
  WeatherData,
} from "@/lib/types";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Fetches current + hourly + daily forecast data for a given location
 * and transforms it into the app's internal WeatherData shape.
 */
export async function getWeather(location: Location): Promise<WeatherData> {
  const url = new URL(FORECAST_URL);
  url.searchParams.set("latitude", String(location.latitude));
  url.searchParams.set("longitude", String(location.longitude));
  url.searchParams.set("timezone", location.timezone);
  url.searchParams.set(
    "current",
    [
      "temperature_2m",
      "apparent_temperature",
      "weather_code",
      "wind_speed_10m",
      "wind_direction_10m",
      "relative_humidity_2m",
      "precipitation",
    ].join(",")
  );
  url.searchParams.set(
    "hourly",
    ["temperature_2m", "weather_code", "precipitation_probability"].join(",")
  );
  url.searchParams.set(
    "daily",
    ["weather_code", "temperature_2m_max", "temperature_2m_min"].join(",")
  );
  url.searchParams.set("forecast_days", "7");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }

  const data: OpenMeteoForecastResponse = await response.json();

  return transformForecast(data);
}

function transformForecast(data: OpenMeteoForecastResponse): WeatherData {
  const hourly: HourlyForecastItem[] = data.hourly.time.map((time, i) => ({
    time,
    temperature: data.hourly.temperature_2m[i],
    weatherCode: data.hourly.weather_code[i],
    precipitationProbability: data.hourly.precipitation_probability[i],
  }));

  const daily: DailyForecastItem[] = data.daily.time.map((date, i) => ({
    date,
    weatherCode: data.daily.weather_code[i],
    tempMax: data.daily.temperature_2m_max[i],
    tempMin: data.daily.temperature_2m_min[i],
  }));

  return {
    timezone: data.timezone,
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      humidity: data.current.relative_humidity_2m,
      precipitation: data.current.precipitation,
      time: data.current.time,
    },
    hourly,
    daily,
  };
}