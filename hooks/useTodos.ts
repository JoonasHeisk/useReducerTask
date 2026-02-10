import { useReducer } from 'react';
import { Todo } from '../types/TodoTypes';



type TodoAction =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'REMOVE'; id: string };


function todoReducer( state: Todo[], action: TodoAction ): Todo[] {
  switch ( action.type ) {
    case 'ADD':
      return [
        ...state,
        {
          id: Date.now().toString(),
          text: action.text,
          done: false,
        },
      ];
    case 'TOGGLE':
      return state.map ( todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case 'REMOVE':
      return state.filter( todo => todo.id !== action.id );
    default:
      return state;
  }
}

export function useTodos() {
  const [ todos, dispatch ] = useReducer ( todoReducer, []);

  const addTodo = ( text: string ) => {
    dispatch({ type: 'ADD', text });
  };

  const toggleTodo = ( id: string ) => {
    dispatch({ type: 'TOGGLE', id });
  };

  const removeTodo = ( id: string ) => {
    dispatch({ type: 'REMOVE', id });
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
  };
}