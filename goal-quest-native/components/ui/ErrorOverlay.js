import { StyleSheet, Text, View } from 'react-native';
import { Colors, Font_Size } from '../../constants/styles';

function ErrorOverlay({ message }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>An error occurred.</Text>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

export default ErrorOverlay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: Font_Size.xlarge,
    fontWeight: 'bold',
    color: Colors.slate700,
    marginBottom: 8,
  },
  text: {
    fontSize: Font_Size.large,
    color: Colors.slate700,
  },
});
