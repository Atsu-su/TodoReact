import React, {useState, ChangeEvent} from 'react';
import './App.css';
import AccountData from './AccountData';

interface IncomeProps {
  data: AccountData;
  index: number;
  handleUpdateItem: (data: AccountData, index: number) => void;
  handleDeleteItem: (data: AccountData, index: number) => void;
}

function ListItem(props: IncomeProps) {
  // mapでdata.typeがincomeのものとexpenseのものを分けて表示する
  const today: string = new Date().toLocaleDateString();
  const date: string = new Date(props.data.date).toLocaleDateString();

  const openUpdateDialog = () => {
    props.handleUpdateItem(props.data, props.index);
  }

  const openDeleteDialog = () => {
    console.log('削除ボタンが押されました');
    props.handleDeleteItem(props.data, props.index);
  }

  return (
    <tr data-index={props.index}>
      <td>{props.data.name}</td>
      <td>{props.data.price}</td>
      <td>{date}</td>
      <td>{today}</td>
      <td><button onClick={openUpdateDialog}>変更</button></td>
      <td><button onClick={openDeleteDialog}>削除</button></td>
    </tr>
  );
}

export default ListItem;
