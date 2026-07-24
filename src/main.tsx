import { CssBaseline, ThemeProvider } from '@mui/material';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
import { App } from '@/App';
import { oauthConfig } from '@/config/oauth';
import i18n from '@/i18n';
import { store } from '@/store';
import { theme } from '@/theme/theme';

const appTree = (
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Provider store={store}>
          <App />
        </Provider>
      </ThemeProvider>
    </I18nextProvider>
  </StrictMode>
);

createRoot(document.getElementById('root')!).render(
  oauthConfig.googleClientId ? (
    <GoogleOAuthProvider clientId={oauthConfig.googleClientId}>
      {appTree}
    </GoogleOAuthProvider>
  ) : (
    appTree
  ),
);
