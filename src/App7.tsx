import React, {useState, ChangeEvent} from 'react';
import './App.css';
import usePersist from './Persist';

type Data = {
  name: string;
  mail: string;
  age: number;
}

function MyMessage() {
  const [name, setName] = useState<string>('入力待ち');
  const [mail, setMail] = useState<string>('入力待ち');
  const [age, setAge] = useState<number | string>('入力待ち');
  const [myData, setMyData] = usePersist<Data>('myData', null);

  const nameFunc = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const mailFunc = (e: ChangeEvent<HTMLInputElement>) => {
    setMail(e.target.value);
  };

  const ageFunc = (e: ChangeEvent<HTMLInputElement>) => {
    setAge(Number(e.target.value));
  };
  const saveDataFunc = () => {
    const data: Data = {
      name: name,
      mail: mail,
      age : typeof age === 'number' ? age : 0
    }
    setMyData(data);
  };

  const resetData = () => {
    setName('入力待ち');
    setMail('入力待ち');
    setAge('入力待ち');
    setMyData(null);
  }

  return (
    <div>
      <h3>{JSON.stringify(myData)}</h3>
      <table style={{margin: '20px 0'}}>
        <tr>
          <th>name</th>
          <th>mail</th>
          <th>age</th>
        </tr>
        <tr>
          <td>{name}</td>
          <td>{mail}</td>
          <td>{age}</td>
        </tr>
      </table>
      <p>name</p>
      <input type="text" name="name" onChange={nameFunc} />
      <p>mail</p>
      <input type="text" name="mail" onChange={mailFunc} />
      <p>age</p>
      <input type="number" name="age" onChange={ageFunc}/>
      <button style={{display: 'block', margin: '10px'}} onClick={saveDataFunc}>セーブ</button>
      <a style={{display: 'block'}} onClick={resetData}>リセット</a>
    </div>
  )
}

function App7() {
  return (
    <div id="App7">
      <h2>Persisting Data with Custom Hook</h2>
      <MyMessage />
      <p>Enter your name and email to persist data.</p>
    </div>
  );
}

export default App7;
