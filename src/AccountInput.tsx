import React, {useState, ChangeEvent} from 'react';
import './App.css';
import AccountData from './AccountData';

interface Props {
  income: AccountData[];
  setIncome: (income: AccountData[]) => void;
  expense: AccountData[];
  setExpense: (expense: AccountData[]) => void;
}

function Input({income, setIncome, expense, setExpense}: Props) {
  const createNewData = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: AccountData = {
      type: formData.get('type') as 'income' | 'expense',
      name: formData.get('name') as string || '',
      price: Number(formData.get('price')),
      date: new Date(formData.get('date') as string),
    }

    if (data.type === 'income') {
      console.log('収入:', data);
      setIncome([...income, data]);
    } else if (data.type === 'expense') {
      setExpense([...expense, data]);
    }

    e.currentTarget.reset(); // フォームをリセット
  }

  return (
    <div id="input">
      <form onSubmit={createNewData}>
        <select name="type">
          <option value="income">収入</option>
          <option value="expense">支出</option>
        </select>
        <p>内容</p>
        <input type="text" name="name" />
        <p>金額</p>
        <input type="number" name="price" />
        <p>日付</p>
        <input type="date" name="date" />
        <button type="submit">追加</button>
      </form>
    </div>
  );
}

export default Input;
