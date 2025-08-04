import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function MessageA(props: {data: any, setData: any}) {
  const data = props.data;
  const msg = JSON.stringify(data);

  return (
    <div>
      <h2>{msg}</h2>
      <hr />
      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <td>{props.data.name}</td>
          </tr>
          <tr>
            <th>Mail</th>
            <td>{data.mail}</td>
          </tr>
          <tr>
            <th>Age</th>
            <td>{data.age}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function App() {
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [age, setAge] = useState(0);
  const [form, setForm] = useState(
    {name: name, mail: mail, age: age}
  );

  const doChangeName = (event: any) => {
    setName(event.target.value);
    setForm({name: event.target.value, mail: mail, age: age});
  }

  const doChangeMail = (event: any) => {
    setMail(event.target.value);
    setForm({name: name, mail: event.target.value, age: age});
  }

  const doChangeAge = (event: any) => {
    setAge(event.target.value);
    setForm({name: name, mail: mail, age: event.target.value});
  }

  const doSubmit = (event: any) => {
    event.preventDefault();
    setForm({name: name, mail: mail, age: age});
    setName('');
    setMail('');
    setAge(0);
  }

  return (
    <div className="main">
      <h1>React Hook</h1>
      {/* ここでformの内容を表示 */}
      <MessageA data={form} setData={setForm} />
      <hr />
      <form onSubmit={doSubmit}>
        <table>
          <tbody>
            <tr>
              <th>Name</th>
              <td><input type="text" value={name} onChange={doChangeName} /></td>
            </tr>
            <tr>
              <th>Mail</th>
              <td><input type="mail" value={mail} onChange={doChangeMail} /></td>
            </tr>
            <tr>
              <th>Age</th>
              <td><input type="number" value={age} onChange={doChangeAge} /></td>
            </tr>
          </tbody>
        </table>
        <button type="submit">クリックGo</button>
      </form>
    </div>
  );
}

export default App;
