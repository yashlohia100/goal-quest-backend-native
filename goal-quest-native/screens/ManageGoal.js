import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import ManageGoalForm from '../components/ManageGoalForm';
import IconButton from '../components/ui/IconButton';
import { Colors } from '../constants/styles';
import { useAuth } from '../contexts/authContext/useAuth';
import { useGoals } from '../contexts/goalsContext/useGoals';
import {
  createGoalApi,
  deleteGoalApi,
  updateGoalApi,
} from '../services/goalsApi';

function ManageGoal() {
  const navigation = useNavigation();
  const route = useRoute();

  const editedGoal = route.params;
  const isEditMode = Boolean(editedGoal);

  const { token } = useAuth();

  const { addGoal, updateGoal, deleteGoal } = useGoals();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(
    function () {
      navigation.setOptions({ title: isEditMode ? 'Edit Goal' : 'Add Goal' });
    },
    [isEditMode, navigation]
  );

  async function confirmHandler(goalData) {
    setIsSubmitting(true);
    try {
      if (isEditMode) {
        const goal = await updateGoalApi(editedGoal.id, goalData, token);
        updateGoal(goal.id, goal);
      } else {
        const goal = await createGoalApi(goalData, token);
        addGoal(goal);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'An error occurred.',
        `Error ${isEditMode ? 'editing' : 'adding'} goal.`
      );
      setIsSubmitting(false);
    }
  }

  function cancelHandler() {
    navigation.goBack();
  }

  async function deleteGoalHandler() {
    setIsDeleting(true);
    try {
      const goal = await deleteGoalApi(editedGoal.id, token);
      deleteGoal(goal.id);
      navigation.goBack();
    } catch (error) {
      Alert.alert('An error occurred.', 'Error deleting goal.');
      setIsDeleting(false);
    }
  }

  return (
    <View style={styles.screen}>
      <ManageGoalForm
        isEditMode={isEditMode}
        defaultValue={editedGoal}
        isSubmitting={isSubmitting}
        onConfirm={confirmHandler}
        onCancel={cancelHandler}
      />

      {isEditMode && (
        <View style={styles.buttonContainer}>
          <IconButton
            icon="trash"
            color={Colors.red400}
            size={32}
            onPress={deleteGoalHandler}
            disabled={isDeleting}
          />
        </View>
      )}
    </View>
  );
}

export default ManageGoal;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginTop: 42,
    paddingHorizontal: 28,
    justifyContent: 'space-between',
  },
  buttonContainer: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.slate700,
  },
});
