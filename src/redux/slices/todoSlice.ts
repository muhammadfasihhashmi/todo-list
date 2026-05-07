import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Todo {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
}

interface Todos {
  todos: Todo[];
}

const initialState: Todos = {
  todos: [],
};

const todoSlice = createSlice({
  initialState,
  name: "todos",
  reducers: {
    addTodo(state, action: PayloadAction<Todo>) {
      state.todos.push(action.payload);
    },
    removeTodo(state, action: PayloadAction<number>) {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    completeTodo(state, action: PayloadAction<number>) {
      state.todos = state.todos.map((todo) =>
        todo.id === action.payload ? { ...todo, isCompleted: true } : todo
      );
    },
    updateTodo(state, action: PayloadAction<Todo>) {
      state.todos = state.todos.map((todo) =>
        todo.id === action.payload.id
          ? {
              ...todo,
              title: action.payload.title,
              description: action.payload.description,
            }
          : todo
      );
    },
  },
});

export const { addTodo, removeTodo, completeTodo, updateTodo } =
  todoSlice.actions;
export const todosReducer = todoSlice.reducer;
