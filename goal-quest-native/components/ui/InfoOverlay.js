import { StyleSheet, Text, View } from 'react-native';
import { Colors, Font_Size } from '../../constants/styles';

function InfoOverlay({ text }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

export default InfoOverlay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: Font_Size.large,
    color: Colors.slate700,
  },
});
