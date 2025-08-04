export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  deadline: Date | null;
}

export type TodoState = {
  todos: Array<Todo>;
  filter: 'all' | 'active' | 'completed';
  nextId: number;
}

export type TodoAction =
  | {type: 'ADD_TODO', text: string}
  | {type: 'TOGGLE_TODO', id: number}
  | {type: 'DISPLAY_ALL_TODO'}
  | {type: 'DISPLAY_COMPLETE_TODO'}
  | {type: 'DISPLAY_ACTIVE_TODO'}
  | {type: 'DELETE_TODO', id: number | null}
  | {type: 'CLEAR_TODO'};