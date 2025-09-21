import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Font_Size } from '../constants/styles';
import { formatDate } from '../helpers/date';

function GoalItem({ goal }) {
  const { title, priority, status, dueDate } = goal;

  const navigation = useNavigation();

  function editGoalHandler() {
    navigation.navigate('ManageGoal', goal);
  }

  return (
    <Pressable
      onPress={editGoalHandler}
      style={[styles.goalItem, styles[priority.toLowerCase()]]}
    >
      <Text style={styles.title}>{title}</Text>

      <View style={styles.detailRow}>
        <Text style={styles.text}>Due {formatDate(dueDate)}</Text>
        <Text style={styles.text}>{status}</Text>
      </View>
    </Pressable>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    backgroundColor: Colors.primary300,
    marginVertical: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    rowGap: 4,
    borderLeftWidth: 4,
    elevation: 6,
  },
  title: {
    fontSize: Font_Size.large,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    color: Colors.slate700,
    fontSize: Font_Size.small,
  },
  high: {
    borderLeftColor: Colors.red400,
  },
  medium: {
    borderLeftColor: Colors.orange400,
  },
  low: {
    borderLeftColor: Colors.primary500,
  },
});
