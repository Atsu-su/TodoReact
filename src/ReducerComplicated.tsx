import React, { useReducer, useState } from 'react';

// 複雑な状態の例
type TodoState = {
  todos: Array<{id: number, text: string, completed: boolean}>;
  filter: 'all' | 'active' | 'completed';
  nextId: number;
};

type TodoAction = 
  | { type: 'ADD_TODO', text: string }
  | { type: 'TOGGLE_TODO', id: number }
  | { type: 'DELETE_TODO', id: number }
  | { type: 'SET_FILTER', filter: 'all' | 'active' | 'completed' }
  | { type: 'CLEAR_COMPLETED' };

const initialState: TodoState = {
  todos: [],
  filter: 'all',
  nextId: 1
};

// useReducer版：状態更新ロジックが一箇所にまとまっている
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, {
          id: state.nextId,
          text: action.text,
          completed: false
        }],
        nextId: state.nextId + 1
      };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.id ? {...todo, completed: !todo.completed} : todo
        )
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.id)
      };
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.filter
      };
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
    default:
      return state;
  }
}

function TodoAppWithReducer() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputValue, setInputValue] = useState('');

  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TODO', text: inputValue });
      setInputValue('');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">useReducer版 Todo</h2>
      
      <div className="mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="新しいタスクを入力"
        />
        <button
          onClick={handleAddTodo}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          追加
        </button>
      </div>

      <div className="mb-4">
        <button
          onClick={() => dispatch({ type: 'SET_FILTER', filter: 'all' })}
          className={`mr-2 px-3 py-1 rounded ${state.filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          全て
        </button>
        <button
          onClick={() => dispatch({ type: 'SET_FILTER', filter: 'active' })}
          className={`mr-2 px-3 py-1 rounded ${state.filter === 'active' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          未完了
        </button>
        <button
          onClick={() => dispatch({ type: 'SET_FILTER', filter: 'completed' })}
          className={`px-3 py-1 rounded ${state.filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          完了済み
        </button>
      </div>

      <ul className="space-y-2">
        {filteredTodos.map(todo => (
          <li key={todo.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <span
              className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : ''}`}
              onClick={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })}
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}
              className="ml-2 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              削除
            </button>
          </li>
        ))}
      </ul>

      {state.todos.some(todo => todo.completed) && (
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          className="mt-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          完了済みをクリア
        </button>
      )}
    </div>
  );
}

// useState版：状態更新ロジックが散らばっている
function TodoAppWithState() {
  const [todos, setTodos] = useState<Array<{id: number, text: string, completed: boolean}>>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [nextId, setNextId] = useState(1);
  const [inputValue, setInputValue] = useState('');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: nextId,
        text: inputValue,
        completed: false
      }]);
      setNextId(nextId + 1);
      setInputValue('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? {...todo, completed: !todo.completed} : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">useState版 Todo</h2>
      
      <div className="mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="新しいタスクを入力"
        />
        <button
          onClick={handleAddTodo}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          追加
        </button>
      </div>

      <div className="mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`mr-2 px-3 py-1 rounded ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          全て
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`mr-2 px-3 py-1 rounded ${filter === 'active' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          未完了
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-3 py-1 rounded ${filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          完了済み
        </button>
      </div>

      <ul className="space-y-2">
        {filteredTodos.map(todo => (
          <li key={todo.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <span
              className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : ''}`}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="ml-2 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              削除
            </button>
          </li>
        ))}
      </ul>

      {todos.some(todo => todo.completed) && (
        <button
          onClick={clearCompleted}
          className="mt-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          完了済みをクリア
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <TodoAppWithReducer />
        <TodoAppWithState />
      </div>
    </div>
  );
}