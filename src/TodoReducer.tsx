import React, { useReducer, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import usePersist from './Persist';
import DeleteModal from './TodoDeleteModal';
import FilterButtons from './TodoFilterButtons';
import Input from './TodoInput';
import Pagination from './TodoPagination';
import Search from './TodoSearch';
import TodoList from './TodoList';
import { PaginationContext, PaginationProvider, usePaginationContext } from './TodoPaginationContext';
import { Todo, TodoState, TodoAction } from './TodoTypes';

const initialState: TodoState = {
  todos: [],
  filter: 'all',
  nextId: 1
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
          deadline: null, // 期限は初期値としてnullを設定
        }],
        nextId: state.nextId + 1,
      };
    case 'TOGGLE_TODO':
      // タスクの完了状態を切り替え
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
        todos: [],
      };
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
  const [modal, setModal] = useState<boolean>(false);
  const [targetId, setTargetId] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);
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

  // 表示データを作成（フィルタリング）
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
    setSavedTodos(state);
  },[state, setSavedTodos]);

  // ---------------------------------
  // View部分（return）
  // ---------------------------------
  return (
    <div style={{
      height: '100vh',
      ...(modal && {backgroundColor: 'rgba(0, 0, 0, 0.1)'})}}>
      <div className="container" style={{padding: '20px 0 0 60px'}}>
        <h1>とぅどぅ管理表</h1>
        {/* Inputコンポーネント */}
        <Input dispatch={dispatch} />
        <div className="display-container" style={{display: 'flex', gap: '70px'}}>
          <div className="display-todos" style={{width: '400px', margin: '30px 0'}}>
            <div className="todo-list">
              <h2 style={{lineHeight: '1', margin: '0'}}>た～すく（全：{todosCount.all} 完：{todosCount.completed} 未完：{todosCount.active}）</h2>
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
            {/* FilterButtonコンポーネントを作成 */}
            <FilterButtons
              filterType={state.filter}
              setPage={setPage}
              dispatch={dispatch}
            />
          </div>
          {/* Searchコンポーネント */}
          <Search state={state}/>
          <div className="overdue" style={{lineHeight: '1', margin: '30px 0 0 '}}>
            <h2 style={{lineHeight: '1', margin: '0 0 30px ', width: '200px'}}>きげんを超過！</h2>
          </div>
        </div>
      </div>
      {/* 削除モーダルコンポーネントを作成 */}
      <DeleteModal
        modal={modal}
        dispatch={dispatch}
        targetId={targetId}
        setModal={setModal}
      />
    </div>
  );
}

export default TodoReducerApp;