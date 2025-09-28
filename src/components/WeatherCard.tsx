import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Avatar,
} from '@mui/material';
import {
  Thermostat,
  Water,
  Air,
  Visibility,
  WbSunny,
  NightsStay,
  Speed,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { WeatherData } from '../types';
import { weatherUtils } from '../services/weatherApi';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const { t, i18n } = useTranslation();

  const weatherCondition = weather.weather[0];
  const iconUrl = weatherUtils.getWeatherIconUrl(weatherCondition.icon, '4x');

  const detailItems = [
    {
      label: t('dashboard.feelsLike'),
      value: `${Math.round(weather.main.feels_like)}${t('units.celsius')}`,
      icon: <Thermostat fontSize="small" />,
    },
    {
      label: t('dashboard.humidity'),
      value: `${weather.main.humidity}${t('units.percentage')}`,
      icon: <Water fontSize="small" />,
    },
    {
      label: t('dashboard.windSpeed'),
      value: `${Math.round(weatherUtils.convertWindSpeed(weather.wind.speed))} ${t('units.kmh')}`,
      icon: <Air fontSize="small" />,
    },
    {
      label: t('dashboard.pressure'),
      value: `${weather.main.pressure} ${t('units.hpa')}`,
      icon: <Speed fontSize="small" />,
    },
    {
      label: t('dashboard.visibility'),
      value: `${(weather.visibility / 1000).toFixed(1)} ${t('units.km')}`,
      icon: <Visibility fontSize="small" />,
    },
    {
      label: t('dashboard.sunrise'),
      value: weatherUtils.formatTime(weather.sys.sunrise, i18n.language),
      icon: <WbSunny fontSize="small" />,
    },
    {
      label: t('dashboard.sunset'),
      value: weatherUtils.formatTime(weather.sys.sunset, i18n.language),
      icon: <NightsStay fontSize="small" />,
    },
  ];

  return (
    <Card
      elevation={4}
      sx={{
        borderRadius: 3,
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {weather.name}, {weather.sys.country}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {weatherUtils.formatDate(weather.dt, i18n.language)}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h2" fontWeight="bold" sx={{ mb: 1 }}>
              {Math.round(weather.main.temp)}°
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography variant="h6">
                {t(weatherUtils.getWeatherConditionKey(weatherCondition.main))}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {weatherCondition.description}
            </Typography>
          </Box>

          <Avatar
            src={iconUrl}
            alt={weatherCondition.description}
            sx={{
              width: 100,
              height: 100,
              bgcolor: 'transparent',
            }}
          />
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Min</Typography>
            <Typography variant="body2">Max</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight="bold">
              {Math.round(weather.main.temp_min)}°
            </Typography>
            <Typography variant="h6" fontWeight="bold">
              {Math.round(weather.main.temp_max)}°
            </Typography>
          </Box>
        </Box>

        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {t('dashboard.weatherDetails')}
        </Typography>
        <Grid container spacing={2}>
          {detailItems.map((item, index) => (
            <Grid item xs={6} sm={4} key={index}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 1.5,
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: 2,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Box sx={{ mb: 1, color: 'rgba(255, 255, 255, 0.8)' }}>
                  {item.icon}
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    opacity: 0.8,
                    textAlign: 'center',
                    mb: 0.5,
                    fontSize: '0.75rem',
                  }}
                >
                  {item.label}
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  sx={{ textAlign: 'center' }}
                >
                  {item.value}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;