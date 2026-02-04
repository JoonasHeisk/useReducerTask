import { View, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import TodoItem from './components/TodoItem';
import TodoInput from './components/TodoInput';
import { saveTodos, loadTodos } from './storage/todoStorage';
import { Todo } from './types/TodoTypes';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    loadTodos().then(setTodos);
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (text: string) => {
    setTodos(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        text,
        done: false,
      },
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  return (
    <View style={styles.container}>
      <TodoInput onAdd={addTodo} />
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem item={item} onToggle={toggleTodo} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
  },
});
