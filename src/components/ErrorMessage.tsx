import React from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Alert,
} from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  variant?: 'card' | 'inline';
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  variant = 'card',
}) => {
  const { t } = useTranslation();

  if (variant === 'inline') {
    return (
      <Alert
        severity="error"
        action={
          onRetry && (
            <Button
              color="inherit"
              size="small"
              onClick={onRetry}
              startIcon={<Refresh />}
            >
              {t('common.retry')}
            </Button>
          )
        }
        sx={{ borderRadius: 2 }}
      >
        {message}
      </Alert>
    );
  }

  return (
    <Paper
      elevation={2}
      sx={{
        p: 4,
        textAlign: 'center',
        borderRadius: 3,
        border: 1,
        borderColor: 'error.light',
        bgcolor: 'background.paper',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <ErrorOutline
          sx={{
            fontSize: 48,
            color: 'error.main',
          }}
        />

        <Typography variant="h6" color="error" fontWeight="bold">
          {t('common.error')}
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          textAlign="center"
          sx={{ maxWidth: 400 }}
        >
          {message}
        </Typography>

        {onRetry && (
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={onRetry}
            sx={{
              mt: 1,
              textTransform: 'none',
              borderRadius: 2,
            }}
          >
            {t('common.retry')}
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default ErrorMessage;