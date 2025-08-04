import React from 'react';
import { TodoAction } from './TodoTypes';

interface DeleteModalProps {
  modal: boolean;
  dispatch: React.Dispatch<TodoAction>;
  targetId: number | null;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const DeleteModal = ({modal, dispatch, targetId, setModal}: DeleteModalProps) => {
  return (
    <>
    {modal &&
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
        <h2>ほんとうに「滅」しますか？？</h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
        }}>
          <button onClick={() => {
            dispatch({type: 'DELETE_TODO', id: targetId});
            setModal(false);
          }}>滅！</button>
          <button onClick={() => setModal(false)}>やっぱりやめる</button>
        </div>
      </div>
    }
    </>
  );
}

export default DeleteModal;