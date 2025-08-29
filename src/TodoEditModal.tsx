import React from 'react';
import { TodoAction, TodoState } from './TodoTypes';
import Input from './TodoInput';

interface EditModalProps {
  state: TodoState;
  modal: string | null;
  targetId: number | null;
  dispatch: React.Dispatch<TodoAction>;
  setModal: React.Dispatch<React.SetStateAction<string | null>>;
  setTargetId: React.Dispatch<React.SetStateAction<number | null>>;
}

const EditModal = ({state, modal, dispatch, targetId, setModal, setTargetId}: EditModalProps) => {
  const todo = state.todos.find(todo => todo.id === targetId);
  const text = todo ? todo.text : '';
  const deadline: Date | string = todo?.deadline ? new Date(todo.deadline).toLocaleDateString('ja-JP', {year: 'numeric', month: '2-digit', day: '2-digit'}) : '---';

  return (
    <>
    {modal === 'edit' &&
      <div className="modal" style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'white',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      }}>
        <h2>タスク修正</h2>
        <div>
          <h3>変更前</h3>
          <p>ID: {targetId}</p>
          <p>内容: {text}</p>
          <p>期限: {deadline}</p>
        </div>
        <h3>変更後</h3>
        <Input
          type={'edit'}
          targetId={targetId}
          initialValue={{text: text, deadline: deadline}}
          dispatch={dispatch}
          setTargetId={setTargetId}
          setModal={setModal}
        />
        <div style={{
          marginTop: '10px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
        }}>
          <button onClick={() => setModal(null)}>やっぱりやめる</button>
        </div>
      </div>
    }
    </>
  );
}

export default EditModal;