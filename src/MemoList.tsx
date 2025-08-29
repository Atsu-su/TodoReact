import React, {useState} from 'react';
import './App.css';
import usePersist from './Persist';
import MemoData from './MemoData';
import MemoItem from './MemoItem';

interface Props {
  memo: MemoData[];
  setMemo: (memo: MemoData[]) => void;
}

function MemoList({ memo, setMemo }: Props) {
  const button = {
    margin: '20px 0 0'
  }

  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

  const handleCheckboxChange = (index: number, isChecked: boolean) => {
    const newSelected = new Set(selectedItems);
    if (isChecked) {
      newSelected.add(index);
    } else {
      newSelected.delete(index);
    }
    setSelectedItems(newSelected);
  }

  let data: React.JSX.Element[] = memo!.map((value: MemoData, key: number) => (
    <MemoItem
      key={key}
      itemKey={key}
      index={key + 1}
      message={value.message}
      createdAt={value.createdAt}
      isChecked={selectedItems.has(key)}
      onCheckboxChange={handleCheckboxChange}
    />
  ));

  function deleteMemo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const checkedItems = formData.getAll('delete') as string[];
    const indexesToDelete = checkedItems.map(item => parseInt(item));
    const newMemo = memo!.filter((_, index) => !indexesToDelete.includes(index));
    setMemo(newMemo);
    setSelectedItems(new Set());
  }

  return (
    <form onSubmit={deleteMemo}>
      <table>
        <tbody>{data}</tbody>
      </table>
      <button type="submit" style={button}>選択されたメモを削除</button>
    </form>
  );
}

export default MemoList;

// function MemoList({ memo, setMemo }: Props) {
//   const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

//   const handleCheckboxChange = (index: number, isChecked: boolean) => {
//     const newSelected = new Set(selectedItems);
//     if (isChecked) {
//       newSelected.add(index);
//     } else {
//       newSelected.delete(index);
//     }
//     setSelectedItems(newSelected);
//   };

//   function deleteMemo(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     const indexesToDelete = Array.from(selectedItems);
//     const newMemo = memo!.filter((_, index) => !indexesToDelete.includes(index));
//     setMemo(newMemo);
//     setSelectedItems(new Set()); // 削除後に選択状態をクリア
//   }

//   let data: React.JSX.Element[] = memo!.map((value: MemoData, key: number) => (
//     <MemoItem
//       key={key}
//       itemKey={key}
//       index={key + 1}
//       message={value.message}
//       createdAt={value.createdAt}
//       isChecked={selectedItems.has(key)}
//       onCheckboxChange={handleCheckboxChange}
//     />
//   ));

//   // 残りのコード...
// }
