import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '../../constants/styles';

function FlatButton({ children, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{children}</Text>
    </Pressable>
  );
}

export default FlatButton;

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  buttonText: {
    color: Colors.slate700,
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.7,
  },
});
