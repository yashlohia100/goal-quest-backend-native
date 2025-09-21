import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useAuth } from '../contexts/authContext/useAuth';
import { loginApi } from '../services/authApi';
import LabelInput from './LabelInput';
import Button from './ui/Button';

function LoginForm() {
  const { authenticateUser } = useAuth();

  const [email, setEmail] = useState('john.doe@example.com');
  const [password, setPassword] = useState('pass1234');

  const [isLoading, setIsLoading] = useState(false);

  async function loginHandler() {
    if (!email || !password) return;

    setIsLoading(true);
    try {
      const { user, token } = await loginApi({ email, password });
      authenticateUser(user, token);
    } catch (error) {
      Alert.alert(
        'Error logging in.',
        'Please check your credentials or try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.form}>
      <LabelInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <LabelInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <View style={styles.buttonContainer}>
        <Button
          onPress={loginHandler}
          disabled={isLoading}
          isLoading={isLoading}
        >
          Login
        </Button>
      </View>
    </View>
  );
}

export default LoginForm;

const styles = StyleSheet.create({
  form: {
    marginTop: 30,
    paddingHorizontal: 28,
    rowGap: 12,
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
});
