import React, { useCallback } from 'react';
import { Todo, TodoState, TodoAction } from './TodoTypes';

interface TodoListProps {
  isTodoEmpty: boolean;
  filteredTodos: Array<Todo>;
  state: TodoState;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  setTargetId: React.Dispatch<React.SetStateAction<number | null>>;
  dispatch: React.Dispatch<TodoAction>;
}

const TodoList = ({isTodoEmpty, filteredTodos, state, setModal, setTargetId, dispatch}: TodoListProps) => {
  const getFilterMessage = useCallback((state: TodoState) => {
    if (state.filter === 'all') return 'ぜんぶは０ 入力しよう';
    if (state.filter === 'completed') return 'かんりょうは０ とりかかるべし';
    if (state.filter === 'active') return 'みかんりょうは０ あたらしいタスクが必要だ';
    return '';
  }, []);

  return (
  <>
    <ul style={{boxSizing: 'border-box', border: '1px solid #ccc', width: '400px', height: '199px', padding: '20px', margin: '30px 0 10px'}}>
    {isTodoEmpty ? (
      <li style={{fontWeight: 'bold', listStyle: 'none'}}>
        <span>{getFilterMessage(state)}</span></li>
    ) : (
      filteredTodos.map((todo, index) => (
        <li
          key={todo.id}
          onClick={() => dispatch({type: 'TOGGLE_TODO', id: todo.id})}
          style={{
            minHeight: '24px',
            listStyle: 'none',
            ...(index > 0 ? {marginTop: '10px'} : {}),
          }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: '20px 1fr 80px',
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
            <button
              onClick={(e) => {
                e.stopPropagation(); // クリックイベントの伝播を止める
                setModal(true);
                setTargetId(todo.id);
              }}
              style={{
                width: '100%',
                height: '20px',
                backgroundColor: '#f48f36',
                color: 'white',
                fontSize: '12px',
                border: 'none',
                borderRadius: '5px'}}
            >滅</button>
          </div>
        </li>
      ))
    )}
    </ul>
  </>);
}

export default TodoList;