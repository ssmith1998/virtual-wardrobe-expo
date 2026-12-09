import { View, StyleSheet } from 'react-native';
import LoginForm from './components/login-form';

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <LoginForm />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaecef',
    justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    width: '100%',
    minHeight: 300,
  },
});