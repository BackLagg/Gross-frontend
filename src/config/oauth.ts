export const oauthConfig = {
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '',
  appleClientId: import.meta.env.VITE_APPLE_CLIENT_ID ?? '',
  appleRedirectUri: import.meta.env.VITE_APPLE_REDIRECT_URI ?? '',
};

export function getAppleRedirectUri(): string {
  if (oauthConfig.appleRedirectUri) {
    return oauthConfig.appleRedirectUri;
  }
  return window.location.origin;
}
