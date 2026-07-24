import AppleSignin from 'react-apple-signin-auth';
import { GoogleLogin } from '@react-oauth/google';
import AppleIcon from '@mui/icons-material/Apple';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getAppleRedirectUri, oauthConfig } from '@/config/oauth';
import { useOauthLoginMutation } from '@/store/api';

const AUTH_BUTTON_WIDTH = 320;

const authRowCenterSx = {
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
} as const;

interface AuthSectionProps {
  onAuthenticated: (accessToken: string, refreshToken: string) => void;
}

export function AuthSection({ onAuthenticated }: AuthSectionProps) {
  const { t } = useTranslation();
  const [errorMessage, setErrorMessage] = useState('');
  const [oauthLogin, { isLoading }] = useOauthLoginMutation();

  const googleConfigured = Boolean(oauthConfig.googleClientId);
  const appleConfigured = Boolean(oauthConfig.appleClientId);

  const completeLogin = async (provider: 'google' | 'apple', idToken: string) => {
    setErrorMessage('');
    try {
      const response = await oauthLogin({ provider, idToken }).unwrap();
      onAuthenticated(response.accessToken, response.refreshToken);
    } catch {
      setErrorMessage(t('auth.loginFailed'));
    }
  };

  return (
    <Stack spacing={2.5} sx={{ width: '100%', alignItems: 'center' }}>
      <Stack spacing={0.75} sx={{ textAlign: 'center' }}>
        <Typography variant="h5">{t('auth.title')}</Typography>
        <Typography color="text.secondary">{t('auth.subtitle')}</Typography>
      </Stack>

      {!googleConfigured && !appleConfigured && (
        <Alert severity="warning">{t('auth.configMissing')}</Alert>
      )}

      {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

      {isLoading && (
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'center' }}>
          <CircularProgress size={20} />
          <Typography variant="body2">{t('auth.loggingIn')}</Typography>
        </Stack>
      )}

      <Stack spacing={1.5} sx={{ width: '100%', alignItems: 'center' }}>
        {googleConfigured && (
          <Box
            sx={{
              ...authRowCenterSx,
              '& > div': {
                display: 'flex',
                justifyContent: 'center',
              },
            }}
          >
            <GoogleLogin
              onSuccess={(response) => {
                if (!response.credential) {
                  setErrorMessage(t('auth.loginFailed'));
                  return;
                }
                void completeLogin('google', response.credential);
              }}
              onError={() => setErrorMessage(t('auth.loginFailed'))}
              useOneTap={false}
              theme="filled_blue"
              size="large"
              text="continue_with"
              shape="pill"
              width={`${AUTH_BUTTON_WIDTH}`}
            />
          </Box>
        )}

        {googleConfigured && appleConfigured && (
          <Box sx={authRowCenterSx}>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                width: AUTH_BUTTON_WIDTH,
                maxWidth: '100%',
                my: 0.5,
                alignItems: 'center',
              }}
            >
              <Box sx={{ flex: 1, borderTop: 1, borderColor: 'divider' }} />
              <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
                {t('auth.or')}
              </Typography>
              <Box sx={{ flex: 1, borderTop: 1, borderColor: 'divider' }} />
            </Stack>
          </Box>
        )}

        {appleConfigured && (
          <Box sx={authRowCenterSx}>
            <AppleSignin
              authOptions={{
              clientId: oauthConfig.appleClientId,
              scope: 'email name',
              redirectURI: getAppleRedirectUri(),
              state: 'grosstrack-auth',
              usePopup: true,
            }}
            uiType="dark"
            noDefaultStyle
            onSuccess={(response: {
              authorization?: { id_token?: string };
            }) => {
              const idToken = response.authorization?.id_token;
              if (!idToken) {
                setErrorMessage(t('auth.loginFailed'));
                return;
              }
              void completeLogin('apple', idToken);
            }}
            onError={() => setErrorMessage(t('auth.loginFailed'))}
            render={(props: { onClick?: () => void }) => (
              <Button
                type="button"
                variant="contained"
                onClick={props.onClick}
                startIcon={<AppleIcon sx={{ fontSize: 22 }} />}
                sx={{
                  width: AUTH_BUTTON_WIDTH,
                  maxWidth: '100%',
                  height: 44,
                  borderRadius: '999px',
                  bgcolor: '#000',
                  color: '#fff',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '15px',
                  boxShadow: 'none',
                  justifyContent: 'center',
                  '&:hover': {
                    bgcolor: '#111',
                    boxShadow: 'none',
                  },
                }}
              >
                {t('auth.continueWithApple')}
              </Button>
            )}
            />
          </Box>
        )}
      </Stack>
    </Stack>
  );
}
