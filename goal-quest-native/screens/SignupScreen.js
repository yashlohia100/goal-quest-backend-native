import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import SignupForm from '../components/SignupForm';
import FlatButton from '../components/ui/FlatButton';
import { Font_Size } from '../constants/styles';

function SignupScreen() {
  const navigation = useNavigation();

  function navigateToLoginHandler() {
    navigation.replace('LoginScreen');
  }

  return (
    <View>
      <Text style={styles.title}>Create an account</Text>

      <SignupForm />

      <View style={styles.buttonContainer}>
        <FlatButton onPress={navigateToLoginHandler}>Login instead</FlatButton>
      </View>
    </View>
  );
}

export default SignupScreen;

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
