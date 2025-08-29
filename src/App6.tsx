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

const sumUp = (n: number): number => {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    sum += i;
  }
  return sum;
}

const multiplyAll = (n: number): number => {
  let sum = 1;
  for (let i = 1; i <= n; i++) {
    sum = sum * i;
  }
  return sum;
}

const squartSum = (n: number): number => {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum = sum + i*i;
  }
  return sum;
}

function useCount(): [number, () => void] {
  const [num, setNum] = useState(0);
  const count = () => {
    setNum(num + 1);
  }
  return [num, count]
}

const useTax =
  (t1: number, t2: number):
  [number, () => number, () => number, React.Dispatch<React.SetStateAction<number>>] => {
    const [price, setPrice] = useState<number>(0);
    const [tax1] = useState<number>(t1);
    const [tax2] = useState<number>(t2);
    const tax = () => {
      return Math.floor(price * (1 + tax1 / 100));
    }
    const reduced = () => {
      return Math.floor(price * (1 + tax2 / 100));
    }
    return [price, tax, reduced, setPrice]
  }

const useCalc =
  (num: number, f: (n: number) => string | number):
  [React.ReactElement, (s: number) => void] => {
    const [msg, setMsg] = useState<React.ReactElement>(<>default value: {num}</>);
    const setValue = ((s: number): void => {
      let result = f(s);
      setMsg(<p>{s}の結果は{result}です</p>)
    });
    return [msg, setValue];
  }

function MyMessage() {
  const [n, setN] = useState(0);
  const [msg, setCalc] = useCalc(0, (n) => {
    if (n % 2 === 0) {
      return 'even number';
    } else {
      return n;
    }
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setN(Number(e.target.value));
    setCalc(Number(e.target.value));
  };
  return (
    <div>
      <hr />
      {msg}
      <p>結果は上に表示</p>
      <input type="number" onChange={onChange} />
      <hr />
    </div>
  );
}

function Total() {
  const [n, setN] = useState(0);
  const [msg, setCalc] = useCalc(0, sumUp);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setN(Number(e.target.value));
    setCalc(Number(e.target.value));
  }
  return (
    <div>
      <hr />
      {msg}
      <p>結果は上に表示</p>
      <input type="range" max="10000" min="100" onChange={onChange} />
    </div>
  );
}

function Multiply() {
  const [n, setN] = useState(0);
  const [msg, setCalc] = useCalc(0, multiplyAll);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setN(Number(e.target.value));
    setCalc(Number(e.target.value));
  }
  return (
    <div>
      <hr />
      {msg}
      <p>結果は上に表示</p>
      <input type="number" onChange={onChange} />
    </div>
  );
}

function SquartSum() {
  const [n, setN] = useState(0);
  const [msg, setCalc] = useCalc(0, squartSum);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setN(Number(e.target.value));
    setCalc(Number(e.target.value));
  }
  return (
    <div>
      <hr />
      {msg}
      <p>結果は上に表示</p>
      <input type="number" onChange={onChange} />
    </div>
  );
}

function App6() {
  return (
    <div id="App6">
      <MyMessage />
      <Total />
      <Multiply />
      <SquartSum />
    </div>
  );
}

export default App6;
