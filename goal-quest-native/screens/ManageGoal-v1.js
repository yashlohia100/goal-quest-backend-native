// Before adding isEditing mode
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import LabelInput from '../components/LabelInput';
import Button from '../components/ui/Button';
import SelectItemDropdown from '../components/ui/SelectItemDropdown';
import { useAuth } from '../contexts/authContext/useAuth';
import { useGoals } from '../contexts/goalsContext/useGoals';
import { createGoalApi } from '../services/goalsApi';

const priorities = ['High', 'Medium', 'Low'];

const statuses = ['Not Started', 'In Progress', 'Completed'];

function ManageGoal() {
  const navigation = useNavigation();

  const { authUser } = useAuth();
  const { token } = authUser;

  const { addGoal } = useGoals();

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');
  const [dueDate, setDueDate] = useState('2025-03-24');

  async function submitHandler() {
    if (!title || !priority || !status || !dueDate) return;

    try {
      const goal = await createGoalApi(
        { title, priority, status, dueDate },
        token
      );

      addGoal(goal);

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error adding goal.', error.message);
    }
  }

  return (
    <View style={styles.screen}>
      <LabelInput label="Title" value={title} onChangeText={setTitle} />

      <View style={styles.dropdownOuterContainer}>
        <SelectItemDropdown
          label="Priority"
          data={priorities}
          defaultValue={priority}
          onSelect={(selectedItem) => setPriority(selectedItem)}
        />

        <SelectItemDropdown
          label="Status"
          data={statuses}
          defaultValue={status}
          onSelect={(selectedItem) => setStatus(selectedItem)}
        />
      </View>

      <LabelInput label="Due date" value={dueDate} onChangeText={setDueDate} />

      <View style={styles.buttonContainer}>
        <Button onPress={submitHandler}>Add Goal</Button>
      </View>
    </View>
  );
}

export default ManageGoal;

const styles = StyleSheet.create({
  screen: {
    marginTop: 30,
    paddingHorizontal: 28,
    rowGap: 8,
  },
  dropdownOuterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16,
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
});
