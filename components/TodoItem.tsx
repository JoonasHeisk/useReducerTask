import { Pressable, Text, StyleSheet } from 'react-native';
import { Todo } from '../types/TodoTypes';

interface Props {
  item: Todo;
  onToggle: (id: string) => void;
}

export default function TodoItem({ item, onToggle }: Props) {
  return (
    <Pressable onPress={() => onToggle(item.id)}>
      <Text style={[styles.text, item.done && styles.done]}>
        {item.text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    padding: 12,
  },
  done: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
