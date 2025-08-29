import React, {useState, ChangeEvent} from 'react';
import './App.css';
import AccountData from './AccountData';
import ListItem from './AccountListItem';
// import Expense from './AccountExpense';

interface Props {
  listName: string;
  data: AccountData[];  // incomeまたはexpenseのデータ
  handleUpdateItem: (data: AccountData, index: number) => void;
  handleDeleteItem: (data: AccountData, index: number) => void;
}

// dataにはincomeまたはexpenseのデータが入る
function DisplayList(props: Props) {
  const displayData: React.JSX.Element[] = props.data!.map((value: AccountData, key: number) => {
    return <ListItem
      key={key}
      data={value}
      index={key}
      handleUpdateItem={props.handleUpdateItem}
      handleDeleteItem={props.handleDeleteItem}
    />;
  });

  return (
    <div id="list">
      <h2>{props.listName}</h2>
      <table>
        <thead>
          <tr>
            <th>項目</th>
            <th>金額</th>
            <th>日付</th>
            <th>追加日</th>
          </tr>
        </thead>
        <tbody>
          {displayData}
        </tbody>
      </table>
    </div>
  );
}

export default DisplayList;
