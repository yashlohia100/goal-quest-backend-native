import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Colors, Font_Size } from '../constants/styles';

function LabelInput({ label, value, onChangeText, ...textInputConfig }) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        {...textInputConfig}
      />
    </View>
  );
}

export default LabelInput;

const styles = StyleSheet.create({
  inputContainer: {},
  label: {
    color: Colors.slate700,
    marginBottom: 4,
  },
  input: {
    backgroundColor: Colors.primary200,
    paddingHorizontal: 6,
    paddingVertical: 8,
    fontSize: Font_Size.large,
    borderRadius: 6,
  },
});
