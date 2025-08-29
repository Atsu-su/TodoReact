import React, { useReducer, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import usePersist from './Persist';
import DeleteModal from './TodoDeleteModal';
import FilterButtons from './TodoFilterButtons';
import Input from './TodoInput';
import Pagination from './TodoPagination';
import Search from './TodoSearch';
import TodoList from './TodoList';
import EditModal from './TodoEditModal';
import ChangeStatusModal from './TodoChangeStatusModal';
import ClearModal from './TodoClearModal';
import { Todo, TodoState, TodoAction } from './TodoTypes';
import animation from './Animation.module.css';

const initialState: TodoState = {
  todos: [],
  filter: 'all',
  expiryCheckDate: null,
  nextId: 1
}

const checkExpiredTodos = (state: TodoState, today: Date) => {
  const updatedTodos: Array<Todo> = state!.todos.map(todo => {
    // 期限超過・期限未設定・完了タスクはチェックしない
    if (todo.expired === false && todo.deadline !== null  && !todo.completed) {
      // 期限超過のチェック
      if (new Date(todo.deadline) < today) {
        return {...todo, expired: true}; // 期限切れのタスク
      } else {
        return todo;
      }
    } else {
      return todo;
    }
  });
  return updatedTodos;
}

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO':
      // タスクを追加
      return {
        ...state,
        todos: [...state.todos, {
          id: state.nextId,
          text: action.text,
          completed: false,
          deadline: action.deadline,
          expired: false,
        }],
        nextId: state.nextId + 1,
      };
    case 'EDIT_TODO':
      return {
        ...state,
          todos: state.todos.map(todo => {
            if (todo.id === action.targetId) {
              const oldDate = new Date(todo.deadline || '');
              const newDate = new Date(action.deadline || '');
              return {
                ...todo,
                text: action.text,
                completed: oldDate.getTime() === newDate.getTime() ? todo.completed : false,
                deadline: action.deadline,
                expired: action.deadline && new Date(action.deadline) < new Date() ? true : false,
              }
            } else {
              return todo;
            }
          }),
        };
    case 'TOGGLE_TODO':
      // タスクの完了状態を切り替え
      console.log('Toggle TODO:', action.id);
      return {
        ...state,
        todos: state.todos.map(todo => {
          return todo.id === action.id ? {...todo, completed: !todo.completed} : todo;
        }),
      };
    case 'DISPLAY_ALL_TODO':
      return {
        ...state,
        filter: 'all',
      };
    case 'DISPLAY_COMPLETE_TODO':
      return {
        ...state,
        filter: 'completed',
      };
    case 'DISPLAY_ACTIVE_TODO':
      return {
        ...state,
        filter: 'active',
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.id),
      };
    case 'CLEAR_TODO':
      return {
        ...state,
        ...initialState,
      };
    case 'UPDATE_TODOS':
      return {
        ...state,
        todos: [...action.todos],
        expiryCheckDate: action.expiryCheckDate,
      };
    case 'CHANGE_TODO_STATUS':
      return {
        ...state,
        todos: state.todos.map(todo => {
          if (todo.id === action.id) {
            return {
              ...todo,
              completed: false,
            }
          } else {
            return todo;
          }
        })
      }
    default:
      return state;
  }
}

// ---------------------------------
// メイン関数
// ---------------------------------
function TodoReducerApp() {
  const [savedTodos, setSavedTodos] = usePersist<TodoState>('todos', initialState);
  const [state, dispatch] = useReducer(todoReducer, savedTodos || initialState);
  const [modal, setModal] = useState<string | null>(null);
  const [targetId, setTargetId] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);
  const [armageddon, setArmageddon] = useState<boolean>(false);
  const TODOS_PER_PAGE: number = 5;
  const todosCount = {
    'all': state!.todos.length,
    'active': state!.todos.filter(todo => !todo.completed).length,
    'completed': state!.todos.filter(todo => todo.completed).length,
  }
  const PAGE_ALL: number = Math.ceil(todosCount.all / TODOS_PER_PAGE);
  const PAGE_ACTIVE: number = Math.ceil(todosCount.active / TODOS_PER_PAGE);
  const PAGE_COMPLETED: number = Math.ceil(todosCount.completed / TODOS_PER_PAGE);
  const startIndex: number = TODOS_PER_PAGE * (page - 1);
  const endIndex: number = TODOS_PER_PAGE * page - 1;
  let totalPages: number = 1; // 選択された状態のページ数を格納する変数

  switch (state!.filter) {
    case 'all':
      totalPages = PAGE_ALL;
      break;
    case 'active':
      totalPages = PAGE_ACTIVE;
      break;
    case 'completed':
      totalPages = PAGE_COMPLETED;
      break;
    default:
      totalPages = PAGE_ALL;
  }

  const filteredTodos = state!.todos.filter((todo) => {
      if (state!.filter === 'active') return !todo.completed;
      if (state!.filter === 'completed') return todo.completed;
      return true;
  }).slice(startIndex, endIndex + 1);

  let isTodoEmpty: boolean = false; // タスクが空かどうかのフラグ
  if (filteredTodos.length === 0 && page - 1 < 1) {
    isTodoEmpty = true; // ページ1でタスクがない場合は空とする
  } else if (filteredTodos.length === 0 && page - 1 >= 1) {
    isTodoEmpty = false; // ページ1以外でタスクがない場合は空ではない
    setPage(page - 1); // 前のページに移動
  }

  useEffect(() => {
    const today: Date = new Date();
    const oldExpiryCheckDate: Date = new Date(state.expiryCheckDate || '')
    if (oldExpiryCheckDate === null || oldExpiryCheckDate < today) {
      const updatedTodos = checkExpiredTodos(state, today);
      dispatch({type: 'UPDATE_TODOS', todos: updatedTodos, expiryCheckDate: today});
    }
  }, []); // 監視する変数がない場合、マウント時のみに実行される

  useEffect(() => {
    setSavedTodos(state);
  },[state, setSavedTodos]);

  if (armageddon) {
    setTimeout(() => {
      setArmageddon(false);
    }, 4000)
  }

  // ---------------------------------
  // View部分（return）
  // ---------------------------------
  return (
    <div style={{
      height: '100vh',
      ...(modal !== null && {backgroundColor: 'rgba(0, 0, 0, 0.1)'})}}
      >
      {/* 次はここから */}
      <div className={`container ${armageddon ? animation.armageddon : ''}`}
        style={{
          padding: '20px 0 0 60px',
        }}
      >
        <h1>仕事管理表</h1>
        {/* Inputコンポーネント */}
        <Input type={'add'} dispatch={dispatch} setModal={setModal} />
        <div className="display-container" style={{display: 'flex', gap: '70px'}}>
          <div className="display-todos" style={{width: '450px', margin: '30px 0'}}>
            <div className="todo-list">
              <h2 style={{lineHeight: '1', margin: '0'}}>タスク（全:{todosCount.all} 完:{todosCount.completed} 未完:{todosCount.active}）</h2>
                {/* TodoListコンポーネント */}
                <TodoList
                  isTodoEmpty={isTodoEmpty}
                  filteredTodos={filteredTodos}
                  state={state}
                  setModal={setModal}
                  setTargetId={setTargetId}
                  dispatch={dispatch}
                />
                {/* Paginationコンポーネント */}
                <div style={{margin: '0 auto', width: '200px'}}>
                  <Pagination
                    isTargetEmpty={isTodoEmpty}
                    page={page}
                    totalPages={totalPages}
                    setPage={setPage}
                  />
                </div>
            </div>
            <div style={{marginTop: '10px'}}>
              {/* FilterButtonコンポーネントを作成 */}
              <FilterButtons
                filterType={state.filter}
                setPage={setPage}
                dispatch={dispatch}
              />
            </div>
          </div>
          {/* Searchコンポーネント */}
          <Search state={state}/>
          {/* <div className="overdue" style={{lineHeight: '1', margin: '30px 0 0 '}}>
            <h2 style={{lineHeight: '1', margin: '0 0 30px ', width: '200px'}}>きげんを超過！</h2>
          </div> */}
        </div>
      </div>
      {/* 変更モーダルコンポーネントを作成 */}
      <EditModal
        state={state}
        modal={modal}
        targetId={targetId}
        dispatch={dispatch}
        setModal={setModal}
        setTargetId={setTargetId}
      />
      {/* 削除モーダルコンポーネントを作成 */}
      <DeleteModal
        modal={modal}
        dispatch={dispatch}
        targetId={targetId}
        setModal={setModal}
      />
      <ChangeStatusModal
        modal={modal}
        targetId={targetId}
        state={state}
        dispatch={dispatch}
        setModal={setModal}
      />
      <ClearModal
        modal={modal}
        dispatch={dispatch}
        setModal={setModal}
        setArmageddon={setArmageddon}
      />
    </div>
  );
}

export default TodoReducerApp;