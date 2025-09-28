import axios from 'axios';
import {
  WeatherData,
  ForecastData,
  ApiError,
  WeatherAPICurrentResponse,
  WeatherAPIForecastResponse,
  WeatherAPISearchResponse,
} from '../types';
import {
  mapCurrentWeatherResponse,
  mapForecastResponse,
  mapSearchResults,
  updateSunriseSunset,
} from '../utils/weatherMapper';

const API_KEY = import.meta.env.VITE_WEATHERAPI_KEY || 'demo_key';
const BASE_URL = import.meta.env.VITE_WEATHERAPI_BASE_URL || 'https://api.weatherapi.com/v1';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

weatherApi.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    key: API_KEY,
  };
  return config;
});

weatherApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      message: 'An error occurred while fetching weather data',
      code: error.code,
    };

    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
        case 403:
          apiError.message = 'Invalid API key. Please check your configuration.';
          break;
        case 400:
          if (data?.error?.message) {
            if (data.error.message.includes('No matching location found')) {
              apiError.message = 'City not found. Please check the city name and try again.';
            } else {
              apiError.message = data.error.message;
            }
          } else {
            apiError.message = 'Invalid request. Please check your input.';
          }
          break;
        case 429:
          apiError.message = 'Too many requests. Please try again later.';
          break;
        case 500:
        case 502:
        case 503:
          apiError.message = 'Weather service is temporarily unavailable. Please try again later.';
          break;
        default:
          apiError.message = data?.error?.message || 'Failed to fetch weather data';
      }
    } else if (error.request) {
      apiError.message = 'Network error. Please check your internet connection and try again.';
    }

    return Promise.reject(apiError);
  }
);

export const weatherService = {
  getCurrentWeather: async (cityName: string): Promise<WeatherData> => {
    const response = await weatherApi.get<WeatherAPICurrentResponse>('/current.json', {
      params: { q: cityName, aqi: 'no' },
    });

    let weatherData = mapCurrentWeatherResponse(response.data);

    try {
      const forecastResponse = await weatherApi.get<WeatherAPIForecastResponse>('/forecast.json', {
        params: { q: cityName, days: 1, aqi: 'no', alerts: 'no' },
      });
      weatherData = updateSunriseSunset(weatherData, forecastResponse.data);
    } catch (error) {
    }

    return weatherData;
  },

  getCurrentWeatherByCoords: async (lat: number, lon: number): Promise<WeatherData> => {
    const query = `${lat},${lon}`;
    const response = await weatherApi.get<WeatherAPICurrentResponse>('/current.json', {
      params: { q: query, aqi: 'no' },
    });

    let weatherData = mapCurrentWeatherResponse(response.data);

    try {
      const forecastResponse = await weatherApi.get<WeatherAPIForecastResponse>('/forecast.json', {
        params: { q: query, days: 1, aqi: 'no', alerts: 'no' },
      });
      weatherData = updateSunriseSunset(weatherData, forecastResponse.data);
    } catch (error) {
    }

    return weatherData;
  },

  getForecast: async (cityName: string): Promise<ForecastData> => {
    const response = await weatherApi.get<WeatherAPIForecastResponse>('/forecast.json', {
      params: { q: cityName, days: 5, aqi: 'no', alerts: 'no' },
    });
    return mapForecastResponse(response.data);
  },

  getForecastByCoords: async (lat: number, lon: number): Promise<ForecastData> => {
    const query = `${lat},${lon}`;
    const response = await weatherApi.get<WeatherAPIForecastResponse>('/forecast.json', {
      params: { q: query, days: 5, aqi: 'no', alerts: 'no' },
    });
    return mapForecastResponse(response.data);
  },

  searchCities: async (query: string): Promise<WeatherData[]> => {
    try {
      const response = await weatherApi.get<WeatherAPISearchResponse[]>('/search.json', {
        params: { q: query },
      });
      return mapSearchResults(response.data);
    } catch (error) {
      return [];
    }
  },
};

export const weatherUtils = {
  convertTemperature: (temp: number, from: 'C' | 'F', to: 'C' | 'F'): number => {
    if (from === to) return temp;
    if (from === 'C' && to === 'F') {
      return (temp * 9/5) + 32;
    }
    if (from === 'F' && to === 'C') {
      return (temp - 32) * 5/9;
    }
    return temp;
  },

  convertWindSpeed: (speed: number): number => {
    return speed * 3.6;
  },

  getWeatherIconUrl: (iconCode: string, size: '2x' | '4x' = '2x'): string => {
    if (iconCode.includes('weatherapi.com') || iconCode.startsWith('//') || iconCode.startsWith('http')) {
      if (iconCode.startsWith('//')) {
        return `https:${iconCode}`;
      }
      return iconCode;
    }

    const sizeMap = { '2x': '64x64', '4x': '128x128' };
    const iconSize = sizeMap[size];
    return `https://cdn.weatherapi.com/weather/${iconSize}/day/${iconCode}.png`;
  },

  formatDate: (timestamp: number, locale: string = 'en'): string => {
    return new Date(timestamp * 1000).toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US');
  },

  formatTime: (timestamp: number, locale: string = 'en'): string => {
    return new Date(timestamp * 1000).toLocaleTimeString(locale === 'fa' ? 'fa-IR' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  getWeatherConditionKey: (condition: string): string => {
    const conditionMap: Record<string, string> = {
      'Clear': 'weather.clear',
      'Clouds': 'weather.clouds',
      'Rain': 'weather.rain',
      'Snow': 'weather.snow',
      'Thunderstorm': 'weather.thunderstorm',
      'Drizzle': 'weather.drizzle',
      'Mist': 'weather.mist',
      'Fog': 'weather.fog',
      'Haze': 'weather.haze',
      'Dust': 'weather.dust',
    };
    return conditionMap[condition] || condition.toLowerCase();
  },
};

export default weatherService;