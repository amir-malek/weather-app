import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Fade,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { weatherService } from '../services/weatherApi';
import { WeatherData, ApiError } from '../types';

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const defaultCity = 'London';
    handleSearch(defaultCity);
  }, []);

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setSearchQuery(query);

    try {
      const weatherData = await weatherService.getCurrentWeather(query);
      setWeather(weatherData);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    setLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const weatherData = await weatherService.getCurrentWeatherByCoords(
            latitude,
            longitude
          );
          setWeather(weatherData);
          setSearchQuery(weatherData.name);
        } catch (err) {
          const apiError = err as ApiError;
          setError(apiError.message);
          setWeather(null);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError('Location access denied. Please enable location services.');
            break;
          case err.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.');
            break;
          case err.TIMEOUT:
            setError('Location request timed out.');
            break;
          default:
            setError('An unknown error occurred while retrieving location.');
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const handleRetry = () => {
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Box sx={{ mb: 4 }}>
          <SearchBar
            onSearch={handleSearch}
            onCurrentLocation={handleCurrentLocation}
            loading={loading}
          />
        </Box>

        <Box sx={{ minHeight: 400 }}>
          {loading && (
            <Fade in={loading}>
              <Box>
                <LoadingSpinner message={t('common.loading')} />
              </Box>
            </Fade>
          )}

          {error && !loading && (
            <Fade in={!loading}>
              <Box>
                <ErrorMessage
                  message={error}
                  onRetry={handleRetry}
                />
              </Box>
            </Fade>
          )}

          {weather && !loading && !error && (
            <Fade in={!loading}>
              <Box>
                <WeatherCard weather={weather} />
              </Box>
            </Fade>
          )}

          {!weather && !loading && !error && (
            <Fade in={!loading}>
              <Box
                sx={{
                  textAlign: 'center',
                  py: 8,
                  color: 'text.secondary',
                }}
              >
                <Typography variant="h5" gutterBottom>
                  {t('dashboard.currentWeather')}
                </Typography>
                <Typography variant="body1">
                  {t('dashboard.searchPlaceholder')}
                </Typography>
              </Box>
            </Fade>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default DashboardPage;