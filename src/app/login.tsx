import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppModal from '../components/AppModal';
import LoginForm from './components/login-form';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const { isLoading } = useAuth();
  const [showLoginError, setShowLoginError] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {isLoading ? (
            <ActivityIndicator color="#ffd33d" />
          ) : (
            <LoginForm onLoginError={() => setShowLoginError(true)} />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <AppModal
        visible={showLoginError}
        title="Couldn't sign you in"
        message="Check your email and password, then try again."
        onClose={() => setShowLoginError(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
});