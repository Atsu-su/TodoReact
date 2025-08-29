import React, {useState, ChangeEvent, useRef} from 'react';
import './App.css';
import usePersist from './Persist';
import AccountData from './AccountData';
import Summary from './AccountSummary';
import Input from './AccountInput';
import DisplayList from './AccountDisplayList';
// import Expense from './AccountExpense';

// https://qiita.com/kana-wwib/items/6ef2653c63889b6348c1

function Account() {
  const [income, setIncome] = usePersist<AccountData[]>('account', [] as AccountData[]);
  const [expense, setExpense] = usePersist<AccountData[]>('expense', [] as AccountData[]);
  const [edit, setEdit] = useState<AccountData | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const updatedialogRef = useRef<HTMLDialogElement>(null);
  const deletedialogRef = useRef<HTMLDialogElement>(null);

  const handleUpdateItem = (data: AccountData, index: number) => {
    setEdit(data);
    setIndex(index);
    updatedialogRef.current?.showModal();
  }

  const handleDeleteItem = (data: AccountData, index: number) => {
    setEdit(data);
    setIndex(index);
    deletedialogRef.current?.showModal()
  }

  const updateItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // データの更新
    const formData = new FormData(e.currentTarget);
    const newData: AccountData = {
      type: edit!.type,
      name: formData.get('name') as string || '',
      price: Number(formData.get('price')),
      date: new Date(formData.get('date') as string),
    }

    if (income !== null && newData.type === 'income') {
      newItem(income, newData, index!, setIncome);
    } else if (expense !== null && newData.type === 'expense') {
      newItem(expense, newData, index!, setExpense);
    }

    updatedialogRef.current?.close();
  }

  const deleteItem = () => {
    if (income !== null && edit?.type === 'income') {
      const newIncome = [...income]; // 新しい配列を作成
      newIncome.splice(index!, 1);
      setIncome(newIncome);
    } else if (expense !== null && edit?.type === 'expense') {
      const newExpense = [...expense]; // 新しい配列を作成
      newExpense.splice(index!, 1);
      setExpense(newExpense);
    }

    deletedialogRef.current?.close();
  }

  type newItemSetter = (val: AccountData[] | null) => void;
  const newItem = (
    data: AccountData[],
    newData: AccountData,
    index: number,
    setter: newItemSetter) => {
      const newArray: AccountData[] = [...data];
      newArray[index] = newData;
      setter(newArray);
  }

  const closeUpdateDialog = () => {
    updatedialogRef.current?.close();
  }

  const closeDeleteDialog = () => {
    deletedialogRef.current?.close();
  }

  return (
    <div id="account">
      <h1>収支計算</h1>
      <Summary income={income || []} expense={expense || []} />
      <Input income={income || []} setIncome={setIncome} expense={expense || []} setExpense={setExpense} />
      <DisplayList
        listName={'収入一覧'}
        data={income || []}
        handleUpdateItem={handleUpdateItem}
        handleDeleteItem={handleDeleteItem}
      />
      <DisplayList
        listName={'支出一覧'}
        data={expense || []}
        handleUpdateItem={handleUpdateItem}
        handleDeleteItem={handleDeleteItem}
      />

      <dialog ref={updatedialogRef}>
        <h2>リスト更新</h2>
        <form onSubmit={updateItem} key={`${edit?.name}-${edit?.price}-${edit?.date.toString()}`}>
          <label>項目名</label>
          <input type="text" id="name" name="name" defaultValue={edit?.name}/>
          <label htmlFor="price">金額</label>
          <input type="number" id="price" name="price" defaultValue={edit?.price} />
          <label htmlFor="date">日付</label>
          <input type="date" id="date" name="date" defaultValue={edit?.date?.toString().split('T')[0]} />
          <button type="submit">更新</button>
          <button type="button" onClick={closeUpdateDialog}>閉じる</button>
        </form>
      </dialog>
      <dialog ref={deletedialogRef}>
        <h2>リスト削除</h2>
        <p>項目名：{edit?.name}</p>
        <p>金額：{edit?.price}</p>
        <p>日付：{edit?.date?.toString().split('T')[0]}</p>
        <button type="button" onClick={deleteItem}>削除</button>
        <button type="button" onClick={closeDeleteDialog}>閉じる</button>
      </dialog>
    </div>
  );
}

export default Account;
