import React, {useState, ChangeEvent} from 'react';
import './App.css';
import usePersist from './Persist';
import MemoData from './MemoData';

interface Props {
  memo: MemoData[];
  setMemo: (memo: MemoData[]) => void;
}

function MemoAddForm({memo, setMemo}: Props) {
  const [message, setMessage] = useState<string>('');
  // const [memo, setMemo] = usePersist<MemoData[]>('memo', []);
  const [error, setError] = useState<string>('');

  const useSetMessage = (e: ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
  }

  const addMemo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: MemoData = {
      message: message,
      createdAt: new Date(),
    }

    if (message === '') {
      setError('メモを入力してください');
      return;
    }

    memo?.unshift(data)
    setMemo(memo!);
    setMessage('');
    window.location.reload();
  }

  return (
    <form onSubmit={addMemo}>
      <input type="text" value={message} onChange={useSetMessage} />
      <button type="submit">追加</button>
      <p>{error}</p>
    </form>
  )
}

export default MemoAddForm;