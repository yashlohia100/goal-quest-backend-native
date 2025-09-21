import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import { Colors, Font_Size } from '../../constants/styles';

function SelectItemDropdown({ label, data, defaultValue, onSelect }) {
  return (
    <View style={styles.dropdownContainer}>
      <Text style={styles.title}>{label}</Text>
      <SelectDropdown
        data={data}
        defaultValue={defaultValue}
        onSelect={onSelect}
        renderButton={(selectedItem, isOpen) => (
          <View style={styles.dropdownButton}>
            <Text style={styles.dropdownButtonText}>
              {selectedItem || `Select ${label}`}
            </Text>
            <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={16} />
          </View>
        )}
        renderItem={(item, index, isSelected) => (
          <View
            style={[
              styles.dropdownItem,
              isSelected && styles.selectedDropdownItem,
            ]}
          >
            <Text style={styles.dropdownItemText}>{item}</Text>
          </View>
        )}
        dropdownStyle={styles.dropdownMenu}
      />
    </View>
  );
}

export default SelectItemDropdown;

const styles = StyleSheet.create({
  dropdownContainer: {
    flex: 1,
    rowGap: 4,
  },
  title: {
    color: Colors.slate700,
  },
  dropdownButton: {
    backgroundColor: Colors.primary200,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 4,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  dropdownButtonText: {
    fontSize: Font_Size.large,
  },
  dropdownMenu: {
    backgroundColor: Colors.primary100,
    borderRadius: 6,
    // marginTop: -36,
  },
  dropdownItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slate700,
  },
  dropdownItemText: {
    fontSize: Font_Size.large,
    textAlign: 'center',
  },
  selectedDropdownItem: {
    backgroundColor: Colors.primary200,
  },
});
