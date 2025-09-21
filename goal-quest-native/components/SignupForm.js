import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useAuth } from '../contexts/authContext/useAuth';
import { signupApi } from '../services/authApi';
import LabelInput from './LabelInput';
import Button from './ui/Button';

function SignupForm() {
  const { authenticateUser } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  async function signupHandler() {
    if (!name || !email || !password || !passwordConfirm) return;

    setIsLoading(true);
    try {
      const { user, token } = await signupApi({
        name,
        email,
        password,
        passwordConfirm,
      });
      authenticateUser(user, token);
    } catch (error) {
      Alert.alert(
        'Error signing up.',
        'Please check your credentials or try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.form}>
      <LabelInput label="Name" value={name} onChangeText={setName} />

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

      <LabelInput
        label="Confirm Password"
        value={passwordConfirm}
        onChangeText={setPasswordConfirm}
        secureTextEntry={true}
      />

      <View style={styles.buttonContainer}>
        <Button
          onPress={signupHandler}
          disabled={isLoading}
          isLoading={isLoading}
        >
          Signup
        </Button>
      </View>
    </View>
  );
}

export default SignupForm;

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
