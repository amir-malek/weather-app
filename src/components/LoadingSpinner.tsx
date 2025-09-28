import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { CloudQueue } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

interface LoadingSpinnerProps {
  message?: string;
  size?: number;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message,
  size = 40,
}) => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        gap: 2,
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CloudQueue
          sx={{
            fontSize: size,
            color: 'primary.main',
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
              '0%': {
                opacity: 1,
              },
              '50%': {
                opacity: 0.5,
              },
              '100%': {
                opacity: 1,
              },
            },
          }}
        />
        <CircularProgress
          size={size + 10}
          thickness={4}
          sx={{
            position: 'absolute',
            insetBlockStart: -5,
            insetInlineStart: -5,
            color: 'primary.main',
          }}
        />
      </Box>
      <Typography
        variant="body1"
        color="text.secondary"
        textAlign="center"
      >
        {message || t('common.loading')}
      </Typography>
    </Box>
  );
};

export default LoadingSpinner;