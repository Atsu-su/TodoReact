import React, { useRef, useState } from 'react';
import { TodoAction } from './TodoTypes';

interface InputProps {
  type: 'add' | 'edit';
  targetId?: number | null;
  initialValue?: { text: string; deadline: string};
  dispatch: React.Dispatch<TodoAction>;
  setModal?: React.Dispatch<React.SetStateAction<string | null>>;
  setTargetId?: React.Dispatch<React.SetStateAction<number | null>>;
}

const formatDate = (date: Date, sep: string = ""): string => {
  const yyyy = date.getFullYear();
  const mm = ('00' + (date.getMonth() + 1)).slice(-2);
  const dd = ('00' + date.getDate()).slice(-2);

  return `${yyyy}${sep}${mm}${sep}${dd}`;
}

const dateFormatter = (date: Date) => {
  return formatDate(date, '-');
}

const Input = ({type, targetId, initialValue, dispatch, setModal, setTargetId}: InputProps) => {
  const KEYWORD: Array<string> = ['全滅', 'バルス'];
  const [input, setInput] = useState<string>(initialValue?.text || '');
  const [dateInput, setDateInput] = useState<string>(initialValue ? dateFormatter(new Date(initialValue?.deadline)) : '');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const deadlineRef = useRef<HTMLInputElement>(null);

  const validateInput = (): boolean => {
    if (input.length > 12) {
      return false;
    } else if (input.length === 0) {
      setErrorMsg('タスクを入力してください');
      return false;
    } else {
      setErrorMsg(''); // エラーメッセージをクリア
      return true;
    }
  }

  const validateDate = (date: Date): boolean => {
    const today = new Date();
    if (date <= today) {
      setErrorMsg('未来の日付を入力してください');
      return false;
    } else {
      setErrorMsg(''); // エラーメッセージをクリア
      return true;
    }
  }

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length > 12) {
      setErrorMsg('12文字以内で入力してください');
    } else {
      setErrorMsg('');
    }
    setInput(e.target.value);
  }

  const handleDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (validateDate(new Date(e.target.value))) setDateInput(e.target.value);
  }

  const handleTodo = (type: string) => {
    let deadlineValue = deadlineRef.current?.value;
    const deadline: Date | null = deadlineValue ? new Date(deadlineValue) : null;

    if (!validateInput()) return;
    if (input.trim() !== '') {
      switch(type) {
        case 'add':
          if (KEYWORD.includes(input)) {
            // 破滅の時を迎えよう！
            setModal && setModal('clear');
          } else {
            dispatch({type: 'ADD_TODO', text: input, deadline: deadline});
          } 
          break;
        case 'edit':
          dispatch({type: 'EDIT_TODO', targetId: targetId!, text: input, deadline: deadline});
          setTargetId && setTargetId(null);
          console.log(setModal);
          setModal && setModal(null);
          break;
        default:
          console.error('Unknown type:', type);
          return;
      }

      setInput('');
      // 入力フィールドをクリア
      if (inputRef.current) inputRef.current.value = '';
      if (deadlineRef.current) deadlineRef.current.value = '';
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Enterキーでフォームの送信を防ぐ
      handleTodo(type); // タスクを追加・変更
    }
  }

  return (
    <>
      <div>
        <input type="text"
          ref={inputRef}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          style={{marginRight: '10px'}}
          value={input}
        />
        <input
          type="date"
          onChange={handleDate}
          ref={deadlineRef}
          style={{
            marginRight: '10px',
          }}
          value={dateInput}
        />
        <button onClick={() => handleTodo(type)}>{type === 'add' ? 'ついか' : 'へんこう'}</button>
      </div>
      <p style={{margin: '0', height: '18px', fontSize: '12px', color: 'red', visibility: errorMsg ? 'visible' : 'hidden'}}>{errorMsg}</p>
    </>
  )
}

export default Input;