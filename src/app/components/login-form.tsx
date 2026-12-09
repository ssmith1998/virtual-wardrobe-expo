
import {
  Host,
  FieldGroup,
  Text,
  Button,
  TextInput,
  useNativeState,
} from '@expo/ui';

import { useState } from 'react';
import { Alert } from 'react-native';
// import { login } from '../services/auth';

export default function LoginForm() {
  const email = useNativeState('');
  const password = useNativeState('');

  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);

      const loginData = {
        email: email.value,
        password: password.value,
      };

    //   const response = await login(loginData);

      console.log('Login successful:', loginData);

    } catch (error: any) {
      console.error(error);
      Alert.alert('Login failed', 'Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Host style={{ flex: 1 }}>
      <FieldGroup>
        <FieldGroup.Section title="Login">

          <TextInput
            placeholder="Email address"
            value={email}
            onChangeText={(value) => {
              email.value = value;
            }}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={(value) => {
              password.value = value;
            }}
          />

          <Button
            onPress={onLogin}
            disabled={loading}
            label={loading ? 'Logging in...' : 'Login'}
          >
          </Button>

        </FieldGroup.Section>
      </FieldGroup>
    </Host>
  );
}
