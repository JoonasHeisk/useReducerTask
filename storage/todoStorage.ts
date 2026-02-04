import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../types/TodoTypes';

const STORAGE_KEY = 'TODOS';

export const saveTodos = async (todos: Todo[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Saving fail', error);
  }
};

export const loadTodos = async (): Promise<Todo[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Loading fail', error);
    return [];
  }
};
