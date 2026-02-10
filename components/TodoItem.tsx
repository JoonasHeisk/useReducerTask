import { View, Pressable, Text, Button, StyleSheet } from 'react-native';
import { Todo } from '../types/TodoTypes';

interface Props {
  item: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function TodoItem({ item, onToggle, onRemove }: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={() => onToggle(item.id)} style={styles.textContainer}>
        <Text style={[styles.text, item.done && styles.done]}>
          {item.text}
        </Text>
      </Pressable>
      <Button title="Delete" onPress={() => onRemove(item.id)} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 18,
    padding: 12,
  },
  done: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});