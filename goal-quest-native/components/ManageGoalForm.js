import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getDateString } from '../helpers/date';
import LabelInput from './LabelInput';
import Button from './ui/Button';
import SelectItemDropdown from './ui/SelectItemDropdown';

const priorities = ['High', 'Medium', 'Low'];
const statuses = ['Not Started', 'In Progress', 'Completed'];

function ManageGoalForm({
  isEditMode,
  defaultValue,
  isSubmitting,
  onConfirm,
  onCancel,
}) {
  const [title, setTitle] = useState(isEditMode ? defaultValue.title : '');
  const [priority, setPriority] = useState(
    isEditMode ? defaultValue.priority : ''
  );
  const [status, setStatus] = useState(isEditMode ? defaultValue.status : '');
  const [dueDate, setDueDate] = useState(
    isEditMode ? getDateString(defaultValue.dueDate) : '2025-03-24'
  );

  function submitHandler() {
    if (!title || !priority || !status || !dueDate) return;

    const goalData = { title, priority, status, dueDate };

    onConfirm(goalData);
  }

  return (
    <View style={styles.form}>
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

      <View style={styles.buttonsContainer}>
        <Button onPress={onCancel}>Cancel</Button>

        <Button
          onPress={submitHandler}
          disabled={isSubmitting}
          isLoading={isSubmitting}
        >
          {isEditMode ? 'Edit Goal' : 'Add Goal'}
        </Button>
      </View>
    </View>
  );
}

export default ManageGoalForm;

const styles = StyleSheet.create({
  form: {
    rowGap: 24,
  },
  dropdownOuterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16,
  },
  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 16,
    marginTop: 16,
  },
});
