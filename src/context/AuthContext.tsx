import {
    getMe,
    loginUser,
    registerUser,
    setAuthToken,
    setUnauthorizedHandler,
    User,
} from '@/services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

const TOKEN_KEY = 'truefit_token';
const USER_KEY = 'truefit_user';
const ONBOARDED_KEY = 'truefit:onboarded';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  onboarded: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  finishOnboarding: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [onboarded, setOnboarded] = useState(false);
  const [loading, setLoading] = useState(true);

  const saveSession = useCallback(async (t: string, u: User) => {
    setAuthToken(t);
    setToken(t);
    setUser(u);
    await SecureStore.setItemAsync(TOKEN_KEY, t);
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(u));
  }, []);

  const logout = useCallback(async () => {
    setAuthToken(null);
    setToken(null);
    setUser(null);
    await SecureStore.deleteItemAsync(TOKEN_KEY).catch(() => {});
    await SecureStore.deleteItemAsync(USER_KEY).catch(() => {});
  }, []);

  // Si el servidor responde 401 a una petición con sesión, cerramos sesión
  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
    });
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  // Restaurar la sesión al abrir la app
  useEffect(() => {
    (async () => {
      try {
        const flag = await AsyncStorage.getItem(ONBOARDED_KEY);
        setOnboarded(flag === '1');

        const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
        const storedUser = await SecureStore.getItemAsync(USER_KEY);
        if (storedToken && storedUser) {
          setAuthToken(storedToken);
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          // Refresca los datos del usuario sin bloquear la app (si falla por red, se mantiene la sesión)
          getMe()
            .then(setUser)
            .catch(() => {});
        }
      } catch {
        // sin sesión guardada
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await loginUser(email.trim(), password);
      await saveSession(res.token, res.user);
    },
    [saveSession],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const res = await registerUser(name.trim(), email.trim(), password);
      await saveSession(res.token, res.user);
    },
    [saveSession],
  );

  const finishOnboarding = useCallback(async () => {
    setOnboarded(true);
    await AsyncStorage.setItem(ONBOARDED_KEY, '1').catch(() => {});
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, onboarded, login, register, logout, finishOnboarding }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}