import {
  WeatherData,
  ForecastData,
  ForecastItem,
  WeatherAPICurrentResponse,
  WeatherAPIForecastResponse,
  WeatherAPISearchResponse,
} from '../types';

const getWeatherConditionFromCode = (code: number, text: string): { main: string; description: string } => {
  switch (code) {
    case 1000:
      return { main: 'Clear', description: 'Sunny' };
    case 1003:
      return { main: 'Clouds', description: 'Partly cloudy' };
    case 1006:
      return { main: 'Clouds', description: 'Cloudy' };
    case 1009:
      return { main: 'Clouds', description: 'Overcast' };
    case 1030:
    case 1135:
    case 1147:
      return { main: 'Mist', description: text };
    case 1063:
    case 1150:
    case 1153:
    case 1168:
    case 1171:
      return { main: 'Drizzle', description: text };
    case 1066:
    case 1069:
    case 1072:
    case 1114:
    case 1117:
    case 1210:
    case 1213:
    case 1216:
    case 1219:
    case 1222:
    case 1225:
    case 1237:
    case 1249:
    case 1252:
    case 1255:
    case 1258:
    case 1261:
    case 1264:
    case 1279:
    case 1282:
      return { main: 'Snow', description: text };
    case 1087:
    case 1273:
    case 1276:
      return { main: 'Thunderstorm', description: text };
    case 1180:
    case 1183:
    case 1186:
    case 1189:
    case 1192:
    case 1195:
    case 1198:
    case 1201:
    case 1240:
    case 1243:
    case 1246:
      return { main: 'Rain', description: text };
    default:
      const lowerText = text.toLowerCase();
      if (lowerText.includes('rain')) return { main: 'Rain', description: text };
      if (lowerText.includes('snow')) return { main: 'Snow', description: text };
      if (lowerText.includes('cloud')) return { main: 'Clouds', description: text };
      if (lowerText.includes('clear') || lowerText.includes('sunny')) return { main: 'Clear', description: text };
      if (lowerText.includes('thunder')) return { main: 'Thunderstorm', description: text };
      if (lowerText.includes('drizzle')) return { main: 'Drizzle', description: text };
      if (lowerText.includes('mist') || lowerText.includes('fog')) return { main: 'Mist', description: text };
      return { main: 'Clear', description: text };
  }
};

const extractIconCode = (iconUrl: string): string => {
  const match = iconUrl.match(/\/(\d+)\.png$/);
  return match ? match[1] : '01d';
};

const parseTimeToEpoch = (timeStr: string): number => {
  return Math.floor(new Date(timeStr).getTime() / 1000);
};

export const mapCurrentWeatherResponse = (response: WeatherAPICurrentResponse): WeatherData => {
  const { location, current } = response;

  const condition = getWeatherConditionFromCode(current.condition.code, current.condition.text);
  const iconCode = extractIconCode(current.condition.icon);

  const now = new Date(location.localtime);
  const sunrise = new Date(now);
  sunrise.setHours(6, 0, 0, 0);
  const sunset = new Date(now);
  sunset.setHours(18, 0, 0, 0);

  return {
    id: 0,     name: location.name,
    country: location.country,
    coord: {
      lat: location.lat,
      lon: location.lon,
    },
    weather: [
      {
        id: current.condition.code,
        main: condition.main,
        description: condition.description,
        icon: iconCode,
      },
    ],
    main: {
      temp: current.temp_c,
      feels_like: current.feelslike_c,
      temp_min: current.temp_c,
      temp_max: current.temp_c,
      pressure: current.pressure_mb,
      humidity: current.humidity,
    },
    visibility: current.vis_km * 1000,
    wind: {
      speed: current.wind_kph / 3.6,
      deg: current.wind_degree,
    },
    clouds: {
      all: current.cloud,
    },
    dt: current.last_updated_epoch,
    sys: {
      country: location.country,
      sunrise: Math.floor(sunrise.getTime() / 1000),
      sunset: Math.floor(sunset.getTime() / 1000),
    },
    timezone: 0,   };
};

export const mapForecastResponse = (response: WeatherAPIForecastResponse): ForecastData => {
  const { location, forecast } = response;

  const forecastItems: ForecastItem[] = [];

  forecast.forecastday.forEach((day) => {
    const condition = getWeatherConditionFromCode(day.day.condition.code, day.day.condition.text);
    const iconCode = extractIconCode(day.day.condition.icon);

    const dailyItem: ForecastItem = {
      dt: day.date_epoch,
      main: {
        temp: day.day.avgtemp_c,
        feels_like: day.day.avgtemp_c,
        temp_min: day.day.mintemp_c,
        temp_max: day.day.maxtemp_c,
        pressure: 1013,
        humidity: day.day.avghumidity,
      },
      weather: [
        {
          id: day.day.condition.code,
          main: condition.main,
          description: condition.description,
          icon: iconCode,
        },
      ],
      clouds: {
        all: 0,
      },
      wind: {
        speed: day.day.maxwind_kph / 3.6,
        deg: 0,
      },
      visibility: day.day.avgvis_km * 1000,
      dt_txt: day.date + ' 12:00:00',
    };

    forecastItems.push(dailyItem);

    if (forecastItems.length <= 2) {
      day.hour.forEach((hour, index) => {
        if (index % 3 === 0) {
          const hourCondition = getWeatherConditionFromCode(hour.condition.code, hour.condition.text);
          const hourIconCode = extractIconCode(hour.condition.icon);

          const hourlyItem: ForecastItem = {
            dt: hour.time_epoch,
            main: {
              temp: hour.temp_c,
              feels_like: hour.feelslike_c,
              temp_min: hour.temp_c,
              temp_max: hour.temp_c,
              pressure: hour.pressure_mb,
              humidity: hour.humidity,
            },
            weather: [
              {
                id: hour.condition.code,
                main: hourCondition.main,
                description: hourCondition.description,
                icon: hourIconCode,
              },
            ],
            clouds: {
              all: hour.cloud,
            },
            wind: {
              speed: hour.wind_kph / 3.6,
              deg: hour.wind_degree,
            },
            visibility: hour.vis_km * 1000,
            dt_txt: hour.time,
          };

          forecastItems.push(hourlyItem);
        }
      });
    }
  });

  return {
    list: forecastItems.slice(0, 40),
    city: {
      id: 0,       name: location.name,
      country: location.country,
      coord: {
        lat: location.lat,
        lon: location.lon,
      },
      timezone: 0,     },
  };
};

export const mapSearchResults = (results: WeatherAPISearchResponse[]): WeatherData[] => {
  return results.map((result) => ({
    id: result.id,
    name: result.name,
    country: result.country,
    coord: {
      lat: result.lat,
      lon: result.lon,
    },
    weather: [
      {
        id: 0,
        main: 'Clear',
        description: 'Clear',
        icon: '01d',
      },
    ],
    main: {
      temp: 0,
      feels_like: 0,
      temp_min: 0,
      temp_max: 0,
      pressure: 0,
      humidity: 0,
    },
    visibility: 0,
    wind: {
      speed: 0,
      deg: 0,
    },
    clouds: {
      all: 0,
    },
    dt: Math.floor(Date.now() / 1000),
    sys: {
      country: result.country,
      sunrise: 0,
      sunset: 0,
    },
    timezone: 0,
  }));
};

export const getWeatherAPIIconUrl = (iconPath: string): string => {
  if (iconPath.startsWith('//')) {
    return `https:${iconPath}`;
  }
  if (iconPath.startsWith('/')) {
    return `https://cdn.weatherapi.com${iconPath}`;
  }
  return iconPath;
};

export const updateSunriseSunset = (weatherData: WeatherData, forecastResponse: WeatherAPIForecastResponse): WeatherData => {
  if (forecastResponse.forecast.forecastday.length > 0) {
    const today = forecastResponse.forecast.forecastday[0];
    const sunrise = parseTimeToEpoch(`${today.date} ${today.astro.sunrise}`);
    const sunset = parseTimeToEpoch(`${today.date} ${today.astro.sunset}`);

    return {
      ...weatherData,
      sys: {
        ...weatherData.sys,
        sunrise,
        sunset,
      },
    };
  }
  return weatherData;
};