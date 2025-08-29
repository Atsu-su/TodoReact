import React, {useState, ChangeEvent} from 'react';
import './App.css';
import usePersist from './Persist';
import MemoAddForm from './MemoAddForm';
import MemoDelForm from './MemoDelForm';
import MemoList from './MemoList';
import MemoData from './MemoData';

function Memo() {
  const [memo, setMemo] = usePersist<MemoData[]>('memo', [] as MemoData[]);
  return (
    <div id="Memo">
      <div className="display">
        <MemoAddForm memo={memo || []} setMemo={setMemo}  />
        <p className="error-add"></p>
        {/* <MemoDelForm memo={memo || []} setMemo={setMemo} /> */}
      </div>
      <MemoList memo={memo || []} setMemo={setMemo} />
    </div>
  );
}

export default Memo;
