import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
  Select,
  MenuItem,
  FormControl,
  Tooltip,
} from '@mui/material';
import {
  CloudQueue,
  Logout,
  DarkMode,
  LightMode,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useThemeContext } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useThemeContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CloudQueue
            sx={{
              fontSize: 32,
              color: 'primary.main',
            }}
          />
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 'bold',
              color: 'text.primary',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            {t('dashboard.title')}
          </Typography>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary' }}
          >
            {t('dashboard.welcome', { name: user?.name })}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FormControl size="small" sx={{ minWidth: 80 }}>
            <Select
              value={i18n.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              variant="outlined"
              size="small"
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
                '& .MuiSelect-select': {
                  py: 0.5,
                  color: 'text.primary',
                },
              }}
            >
              <MenuItem value="en">EN</MenuItem>
              <MenuItem value="fa">فا</MenuItem>
            </Select>
          </FormControl>

          <Tooltip title={t(isDarkMode ? 'settings.lightMode' : 'settings.darkMode')}>
            <IconButton
              onClick={toggleTheme}
              sx={{ color: 'text.primary' }}
            >
              {isDarkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Tooltip>

          <Tooltip title={t('common.logout')}>
            <Button
              onClick={handleLogout}
              startIcon={<Logout />}
              variant="outlined"
              size="small"
              sx={{
                textTransform: 'none',
                display: { xs: 'none', sm: 'flex' },
              }}
            >
              {t('common.logout')}
            </Button>
          </Tooltip>

          <Tooltip title={t('common.logout')}>
            <IconButton
              onClick={handleLogout}
              sx={{
                color: 'text.primary',
                display: { xs: 'flex', sm: 'none' },
              }}
            >
              <Logout />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;