import { useCallback, useState } from 'react';

export function useAuthToken() {
  const [token, setTokenState] = useState<string | null>(
    () => localStorage.getItem('accessToken'),
  );

  const setToken = useCallback((accessToken: string, refreshToken: string) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setTokenState(accessToken);
  }, []);

  const clearToken = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setTokenState(null);
  }, []);

  return {
    token,
    isAuthenticated: Boolean(token),
    setToken,
    clearToken,
  };
}
