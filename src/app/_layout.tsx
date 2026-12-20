import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from './auth/AuthContext';

function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Protected guard={!isAuthenticated} redirectTo="tabs">
        <Stack.Screen name="login" options={{ title: '' }} />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated} redirectTo="login">
        <Stack.Screen name="tabs" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
