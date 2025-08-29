import React, {useState, ChangeEvent} from 'react';
import './App.css';
import usePersist from './Persist';
import MemoData from './MemoData';

interface Props {
  memo: MemoData[];
  setMemo: (memo: MemoData[]) => void;
}

function MemoDelForm2({memo, setMemo}: Props) {
  const [value, setValue] = useState<string>('');
  const [error, setError] = useState<string>('');

  function doChange(e: ChangeEvent<HTMLSelectElement>) {
    setValue(e.target.value);
  }

  function deleteMemo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (value === '') {
      setError('削除するメモを選択してください');
      return;
    }

    if (value === 'all') {
      setMemo([]);
      setValue('');
      return;
    }

    const newMemo = memo!.filter((_, index) => index !== parseInt(value));
    setMemo(newMemo);
  }

  let options: React.JSX.Element[] = memo!.map((value: MemoData, key: number) => (
    <option key={key} value={key}>{value.message}</option>
  ));

  return (
    <form onSubmit={deleteMemo}>
      <select onChange={doChange}>
        <option value="">削除するメモを選択してください</option>
        {options}
        <option value="all">全て削除</option>
      </select>
      <button type="submit">削除</button>
      <p>{error}</p>
    </form>
  );
}

export default MemoDelForm2;