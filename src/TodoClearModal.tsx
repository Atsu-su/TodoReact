import React from 'react';
import { TodoAction } from './TodoTypes';

interface ClearModalProps {
  modal: string | null;
  dispatch: React.Dispatch<TodoAction>;
  setModal: React.Dispatch<React.SetStateAction<string | null>>;
  setArmageddon: React.Dispatch<React.SetStateAction<boolean>>; // 追加
}

const ClearModal = ({modal, dispatch, setModal, setArmageddon}: ClearModalProps) => {
  const handleClear = () => {
      dispatch({type: 'CLEAR_TODO'});
      setModal(null);
      setArmageddon(true); // 追加
  }

  return (
    <>
    {modal === 'clear' &&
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
        <h2>ほんとうに「全 滅」しますか？？</h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
        }}>
          <button onClick={handleClear}>全！ 滅！！！</button>
          <button onClick={() => setModal(null)}>やっぱりやめる</button>
        </div>
      </div>
    }
    </>
  );
}

export default ClearModal;