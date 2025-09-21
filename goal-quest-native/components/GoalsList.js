import { FlatList, StyleSheet } from 'react-native';
import GoalItem from './GoalItem';
import InfoOverlay from './ui/InfoOverlay';

function GoalsList({ goals }) {
  if (!goals || goals.length === 0) {
    return <InfoOverlay text="No goals found." />;
  }

  return (
    <FlatList
      style={styles.goalsList}
      data={goals}
      renderItem={({ item }) => <GoalItem goal={item} />}
    />
  );
}

export default GoalsList;

const styles = StyleSheet.create({
  goalsList: {
    paddingHorizontal: 28,
    marginTop: 30,
  },
});
