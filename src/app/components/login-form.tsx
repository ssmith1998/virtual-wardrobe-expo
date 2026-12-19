import { useState } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { useAuth } from '../auth/AuthContext';
import { endpoints } from '../services/endpoints';
import { tokenStorage } from '../services/tokenStorage';

type LoginFormProps = {
  onLoginError: () => void;
};

export default function LoginForm({ onLoginError }: LoginFormProps) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const canSubmit = email.trim().length > 0 && password.length > 0 && !loading;

  const handleLogin = async () => {
    try {
      setLoading(true);

      const response = await endpoints.login({
        email: email.trim(),
        password,
      });

      await tokenStorage.saveTokens(
        JSON.stringify(response.data.token),
        JSON.stringify(response.data.refresh_token),
        JSON.stringify(response.data.refresh_token_expiration)
      );

      signIn();
    } catch (error: unknown) {
      console.error('Login request failed:', error);
      onLoginError();
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>VIRTUAL WARDROBE</Text>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to continue to your wardrobe.</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Email address</Text>
        <TextInput
          accessibilityLabel="Email address"
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          editable={!loading}
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor="#8b929c"
          returnKeyType="next"
          style={styles.input}
          value={email}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          accessibilityLabel="Password"
          autoComplete="current-password"
          editable={!loading}
          onChangeText={setPassword}
          onSubmitEditing={handleLogin}
          placeholder="Enter your password"
          placeholderTextColor="#8b929c"
          returnKeyType="go"
          secureTextEntry
          style={styles.input}
          value={password}
        />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canSubmit }}
        disabled={!canSubmit}
        onPress={handleLogin}
        style={({ pressed }) => [
          styles.submitButton,
          !canSubmit && styles.submitButtonDisabled,
          pressed && styles.submitButtonPressed,
        ]}
      >
        <Text style={styles.submitButtonText}>
          {loading ? 'Signing in...' : 'Sign in'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 5,
  },
  eyebrow: {
    marginBottom: 10,
    color: '#8a6c00',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: '#25292e',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 28,
    color: '#68717d',
    fontSize: 15,
    lineHeight: 22,
  },
  field: {
    marginBottom: 18,
  },
  label: {
    marginBottom: 8,
    color: '#343a40',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    minHeight: 52,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#d9dde2',
    borderRadius: 12,
    backgroundColor: '#f7f8fa',
    color: '#25292e',
    fontSize: 16,
  },
  submitButton: {
    minHeight: 54,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#ffd33d',
  },
  submitButtonDisabled: {
    opacity: 0.55,
  },
  submitButtonPressed: {
    opacity: 0.8,
  },
  submitButtonText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '700',
  },
});
