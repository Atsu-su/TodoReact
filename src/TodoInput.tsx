import React, { useRef, useState } from 'react';
import { TodoAction } from './TodoTypes';

interface InputProps {
  dispatch: React.Dispatch<TodoAction>;
}

const Input = ({dispatch}: InputProps) => {
  const [input, setInput] = useState<string>('');
  const [deadline, setDeadline] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const deadlineRef = useRef<HTMLInputElement>(null);

  const validateInput = (length: number): boolean => {
    // 文字数は12文字以内
    if (length > 12) {
      setErrorMsg('12文字以内で入力してください');
      return false;
    } else if (length === 0) {
      setErrorMsg('タスクを入力してください');
      return false;
    } else {
      setErrorMsg(''); // エラーメッセージをクリア
      return true;
    }

    // 期限の入力チェック
    // 次はここから
  }

  const inputting = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateInput(e.target.value.length);
    setInput(e.target.value);
  }
  
  const addTodo = () => {
    if (!validateInput(input.length)) return;
    if (input.trim() !== '') {
      dispatch({type: 'ADD_TODO', text: input});
      setInput('');
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Enterキーでフォームの送信を防ぐ
      addTodo(); // タスクを追加
    }
  }

  return (
    <>
      <div>
        <input type="text"
          ref={inputRef}
          onChange={inputting}
          onKeyDown={handleKeyDown}
          style={{marginRight: '10px'}}
          value={input}
        />
        <input
          type="date"
          ref={deadlineRef}
          style={{marginRight: '10px'}}
        />
        <button onClick={() => addTodo()}>ついか</button>
      </div>
      <p style={{margin: '5px 0 0', height: '18px', fontSize: '12px', color: 'red', visibility: errorMsg ? 'visible' : 'hidden'}}>{errorMsg}</p>
    </>
  )
}

export default Input;