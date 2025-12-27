/**
 * React Native Detox Test App
 * Android-only application for Detox E2E testing
 */

import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Alert,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const App = (): React.JSX.Element => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const isDarkMode = false;

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleAddItem = () => {
    if (name.trim()) {
      setItems([...items, name]);
      setName('');
    } else {
      Alert.alert('Error', 'Please enter a name');
    }
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, isDarkMode && styles.darkContainer]}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={isDarkMode ? '#000000' : '#FFFFFF'}
        />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={styles.scrollView}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Detox Test App</Text>
            <Text style={styles.subtitle}>Android E2E Testing</Text>
          </View>

          {/* Counter Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Counter Demo</Text>
            <View style={styles.counterContainer}>
              <Text testID="counterValue" style={styles.counterValue}>
                {count}
              </Text>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                testID="decrementButton"
                style={styles.button}
                onPress={handleDecrement}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>

              <TouchableOpacity
                testID="resetButton"
                style={[styles.button, styles.resetButton]}
                onPress={handleReset}
              >
                <Text style={styles.buttonText}>Reset</Text>
              </TouchableOpacity>

              <TouchableOpacity
                testID="incrementButton"
                style={styles.button}
                onPress={handleIncrement}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Todo List Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Todo List</Text>

            <View style={styles.inputRow}>
              <TextInput
                testID="todoInput"
                style={styles.input}
                placeholder="Enter item name"
                value={name}
                onChangeText={setName}
                placeholderTextColor="#999999"
              />
              <TouchableOpacity
                testID="addButton"
                style={styles.addButton}
                onPress={handleAddItem}
              >
                <Text style={styles.buttonText}>Add</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.itemsList}>
              {items.length === 0 ? (
                <Text style={styles.emptyText} testID="emptyList">
                  No items yet
                </Text>
              ) : (
                items.map((item, index) => (
                  <View key={`${item}-${index}`} style={styles.item}>
                    <Text style={styles.itemText} testID={`item-${index}`}>
                      {item}
                    </Text>
                    <TouchableOpacity
                      testID={`deleteButton-${index}`}
                      onPress={() => handleRemoveItem(index)}
                      style={styles.deleteButton}
                    >
                      <Text style={styles.deleteButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </View>
          </View>

          {/* Info Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Info</Text>
            <Text style={styles.infoText}>Platform: Android</Text>
            <Text style={styles.infoText}>Total Items: {items.length}</Text>
            <Text style={styles.infoText}>Counter Value: {count}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  darkContainer: {
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: '#007AFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#E8E8E8',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },
  counterContainer: {
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    paddingVertical: 20,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  button: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    backgroundColor: '#FF9500',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
  addButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemsList: {
    gap: 8,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
  },
  deleteButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  deleteButtonText: {
    fontSize: 20,
    color: '#FF3B30',
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
    textAlign: 'center',
    paddingVertical: 20,
    fontStyle: 'italic',
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
    marginVertical: 4,
  },
});

export default App;
