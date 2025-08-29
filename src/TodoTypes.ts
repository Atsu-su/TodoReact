export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  deadline: Date | null;
  expired: boolean; // 期限切れかどうか
}

export type TodoState = {
  todos: Array<Todo>;
  filter: 'all' | 'active' | 'completed';
  expiryCheckDate: Date | null;
  nextId: number;
}

export type TodoAction =
  | {type: 'ADD_TODO', text: string, deadline: Date | null}
  | {type: 'EDIT_TODO', targetId: number | null, text: string, deadline: Date | null}
  | {type: 'UPDATE_TODOS', todos: Array<Todo>, expiryCheckDate: Date | null}
  | {type: 'CHANGE_TODO_STATUS', id: number | null}
  | {type: 'TOGGLE_TODO', id: number | null}
  | {type: 'DISPLAY_ALL_TODO'}
  | {type: 'DISPLAY_COMPLETE_TODO'}
  | {type: 'DISPLAY_ACTIVE_TODO'}
  | {type: 'DELETE_TODO', id: number | null}
  | {type: 'CLEAR_TODO'};