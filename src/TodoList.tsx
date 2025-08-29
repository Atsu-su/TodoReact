import React, { useCallback, useState, useRef } from 'react';
import { Todo, TodoState, TodoAction } from './TodoTypes';

interface TodoListProps {
  filteredTodos: Array<Todo>;
  isTodoEmpty: boolean;
  state: TodoState;
  setModal: React.Dispatch<React.SetStateAction<string | null>>;
  setTargetId: React.Dispatch<React.SetStateAction<number | null>>;
  dispatch: React.Dispatch<TodoAction>;
}

const TodoList = ({filteredTodos, isTodoEmpty, state, setModal, setTargetId, dispatch}: TodoListProps) => {
  const [toggleDeadlineFlag, setToggleDeadlineFlag] = useState<boolean>(false);
  const deadlineRef = useRef<HTMLSpanElement>(null);

  const handleTodoText = (todo: Todo) => {
    // 変更確認用のモーダルを表示する
    // 次はここから
    if (todo.completed) {
      setModal('change_status');
      setTargetId(todo.id);
    } else {
      setModal(null);
      dispatch({type: 'TOGGLE_TODO', id: todo.id})
    }
  }

  const getFilterMessage = useCallback((state: TodoState) => {
    if (state.filter === 'all') return 'ぜんぶは０...  入力しよう';
    if (state.filter === 'completed' && state.todos.length === 0) {
      return 'まずはタスクを登録しよう！'
    } else if (state.filter === 'completed' && state.todos.length > 0) {
      return 'かんりょうは０... とりかかるべし';
    }
    if (state.filter === 'active') return 'みかんりょうは０... あたらしいタスクが必要だ';
    return '';
  }, []);

  return (
  <>
    <ul style={{
      boxSizing: 'border-box',
      border: '1px solid #ccc',
      width: '100%',
      height: '199px',
      padding: '20px',
      margin: '30px 0 10px'}}>
    {isTodoEmpty ? (
      <li style={{fontWeight: 'bold', listStyle: 'none'}}>
        <span>{getFilterMessage(state)}</span></li>
    ) : (
      filteredTodos.map((todo, index) => (
        <li
          key={todo.id}
          onClick={() => handleTodoText(todo)}
          style={{
            minHeight: '24px',
            listStyle: 'none',
            ...(index > 0 ? {marginTop: '10px'} : {}),
          }}
        >
          <div style={{
            height: '24px',
            display: 'grid',
            gridTemplateColumns: '20px 1fr 100px 60px',
            columnGap: '10px',
          }}>
            <span style={{textAlign: 'right'}}>{todo.id}</span>
            <span style={
              todo.completed ? {
                color: '#666',
                textDecoration: 'line-through',
                textDecorationThickness: '2px',
                listStyle: 'none',
              } : {}
            }
            >
              <span style={{color: 'black'}}>{todo.text}</span>
            </span>
            {/* expiredの場合、「EXPIRED」の表示にする */}
            <span
              ref={deadlineRef}
              style={{
                fontSize: '12px',
                position: 'relative',
                top: '2px',
                textAlign: 'center',
                color: todo.expired ? 'red' : 'black',
                fontWeight: todo.expired ? 'bold' : 'normal',
              }}
                onClick={todo.expired ? (e) => {
                  e.stopPropagation();
                  setToggleDeadlineFlag(!toggleDeadlineFlag);
                } :
                (e) => {
                  e.stopPropagation();
                }}
              >
              {!toggleDeadlineFlag && todo.expired ? 'EXPIRED'
                : todo.deadline ? new Date(todo.deadline).toLocaleDateString('ja-JP', {year: 'numeric', month: '2-digit', day: '2-digit'}) : '---'
              }
              </span>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // クリックイベントの伝播を止める
                  setModal('edit');
                  setTargetId(todo.id);
                }}
                style={{
                  width: '40%',
                  height: '20px',
                  backgroundColor: '#f48f36',
                  color: 'white',
                  fontSize: '12px',
                  border: 'none',
                  borderRadius: '5px'}}
              >変</button>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // クリックイベントの伝播を止める
                  setModal('delete');
                  setTargetId(todo.id);
                }}
                style={{
                  paddingLeft: '5.5px',
                  width: '40%',
                  height: '20px',
                  color: 'black',
                  fontSize: '12px',
                  backgroundColor: 'white',
                  border: '1px solid black',
                  borderRadius: '5px'}}
              >滅</button>
            </div>
          </div>
        </li>
      ))
    )}
    </ul>
    {/* ここにページネーションコンポーネントを配置 */}
    {/* <Pagination /> */}
  </>);
}

export default TodoList;