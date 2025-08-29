import React from 'react';
import './App.css';

interface MsgProps {
  msg: string;
  callback (msg: string): void;
}

function Msg(props: MsgProps) {
  props.callback('This is callback function.')
  return (
    <p>{props.msg}</p>
  )
}

function App4() {
  return (
    <div id="App4" className="App4">
      <Msg msg='これはメッセージです。'
        callback={(msg: string) => {
          console.log(msg);
          alert(msg);
        }} />
    </div>
  );
}

export default App4;
