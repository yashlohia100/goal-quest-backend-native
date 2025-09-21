import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import LoginForm from '../components/LoginForm';
import FlatButton from '../components/ui/FlatButton';
import { Font_Size } from '../constants/styles';

function LoginScreen() {
  const navigation = useNavigation();

  function navigateToSignupHandler() {
    navigation.replace('SignupScreen');
  }

  return (
    <View>
      <Text style={styles.title}>Welcome</Text>

      <LoginForm />

      <View style={styles.buttonContainer}>
        <FlatButton onPress={navigateToSignupHandler}>
          Signup instead
        </FlatButton>
      </View>
    </View>
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: Font_Size.xlarge,
    textAlign: 'center',
    marginTop: 40,
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
});
