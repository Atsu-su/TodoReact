import React, {useState, useEffect, useRef, ReactNode} from 'react';
import './App.css';

/*
useStateによって変更された値が反映されるタイミング

1. setState関数（またはsetValなど）を呼び出す
2. Reactは状態更新をキューに入れる
3. Reactは適切なタイミングで状態更新を処理し、コンポーネントの再レンダリングをスケジュールする
4. コンポーネントが再レンダリングされる際に、新しい状態値が使用される

--------------------------------------------------------------------------------------

import React, { useState, useEffect } from 'react';

function MyComponent() {
  const [val, setVal] = useState(0);
  const [msg, setMsg] = useState('first message');

  // valが変わったときだけ実行される
  useEffect(() => {
    // valを使った処理
    setMsg('val is ' + val);
  }, [val]); // 依存配列にvalを指定

  return (
    <div>
      <p>{msg}</p>
      <p>値: {val}</p>
      <button onClick={() => setVal(val + 1)}>値を増やす</button>
    </div>
  );
}

1. setVal(val+1)が呼ばれる
2. コンポーネントが再レンダリングされる（valの値が更新される）
3. レンダリング後、useEffectが実行される
4. useEffect内でsetMsg('val is ' + val)が呼ばれる
5. msgの状態が変わるため、再びコンポーネントがレンダリングされる

*/

function Message(props: {msg: ReactNode}) {
  return (
    <div>
      {props.msg}
    </div>
  )
}

function App5() {
  const [msg, setMsg] = useState(<p>set a price!</p>);
  const [val, setVal] = useState(0);
  const [taxIncluded1, setTaxIncluded1] = useState(0);
  const [taxIncluded2, setTaxIncluded2] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const doChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVal(Number(event.target.value));
    // setTaxIncluded1(price * 1.08);
    // setTaxIncluded2(price * 1.1);
  }

  useEffect(() => {
    const message = (
      <div>
        <h2>Tax included price is {taxIncluded1}</h2>
        <h2>Tax included price is {taxIncluded2}</h2>
      </div>
    );
    setMsg(message);
  }, [taxIncluded1, taxIncluded2]);


  useEffect(() => {
    setTaxIncluded1(val * 1.08);
    setTaxIncluded2(val * 1.1);
  }, [val]);

  return (
    <div id="App5">
      <Message msg={msg} />
      {/* <Message msg={taxIncluded2} /> */}
      <form>
        <input type="number" name="price" onChange={doChange}/>
        <button type="submit">Calculate</button>
      </form>
    </div>
  );
}

export default App5;
