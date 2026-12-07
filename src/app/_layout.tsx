import { AuthProvider } from '@/context/AuthContext';
import { SavedProvider } from '@/context/SavedContext';
import { colors } from '@/theme';
import { Stack } from 'expo-router';

const detailOptions = {
  headerShown: true,
  headerTintColor: colors.primary,
  headerStyle: { backgroundColor: colors.background },
  headerShadowVisible: false,
} as const;

export default function RootLayout() {
  return (
    <AuthProvider>
      <SavedProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="myth/[id]" options={{ ...detailOptions, title: 'Detalle' }} />
          <Stack.Screen name="exercise/[id]" options={{ ...detailOptions, title: 'Ejercicio' }} />
        </Stack>
      </SavedProvider>
    </AuthProvider>
  );
}