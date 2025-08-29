import React, {useState, ChangeEvent} from 'react';
import './App.css';
import AccountData from './AccountData';

interface Props {
  income: AccountData[];
  expense: AccountData[];
}

function Summary(props: Props) {
  // 残高計算
  const totalIncome: number = props.income.reduce((sum: number, income: AccountData) => {
    return sum + income.price;
  }, 0);
  const totalExpense: number = props.expense.reduce((sum: number, expence: AccountData) => {
    return sum + expence.price;
  }, 0);
  const balance: number = totalIncome - totalExpense;
  const isPositiveBalance: boolean = balance >= 0;

  return (
    <div id="summary">
      <table>
        <thead>
          <tr>
            <th>残高</th>
            <th>収入</th>
            <th>支出</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={isPositiveBalance ? 'black' : 'red'}>{totalIncome - totalExpense}円</td>
            <td>{totalIncome}円</td>
            <td>{totalExpense}円</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Summary;
