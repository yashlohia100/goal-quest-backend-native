import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '../../constants/styles';

function Button({ children, onPress, disabled = false, isLoading = false }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.pressed,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{children} </Text>
      {isLoading && <ActivityIndicator color={Colors.primary50} />}
    </Pressable>
  );
}

export default Button;

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary800,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: Colors.primary50,
  },
  pressed: {
    opacity: 0.7,
  },
});
