import React from 'react';
import { TodoAction, TodoState } from './TodoTypes';

interface ChangeStatusModalProps {
  modal: string | null;
  targetId: number | null;
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
  setModal: React.Dispatch<React.SetStateAction<string | null>>;
}

const ChangeStatusModal = ({modal, targetId, state, dispatch, setModal}: ChangeStatusModalProps) => {
  return (
    <>
    {modal === 'change_status' &&
      <div className="modal" style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'white',
        padding: '30px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      }}>
        <h2 style={{margin: '0', textAlign: 'center'}}>完了 ⇒ 未完へ？</h2>
        <p style={{textAlign: 'center', marginTop: '5px'}}>
          『{targetId !== null && state.todos.find(todo => todo.id === targetId)?.text}』
        </p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
        }}>
          <button onClick={() => {
            dispatch({type: 'TOGGLE_TODO', id: targetId})
            setModal(null);
          }}>変更（泣）</button>
          <button onClick={() => setModal(null)}>やっぱりやめる</button>
        </div>
      </div>
    }
    </>
  );
}

export default ChangeStatusModal;