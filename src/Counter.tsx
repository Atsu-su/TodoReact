import React, {useState, useCallback, FC} from 'react';
import './App.css';
import usePersist from './Persist';

type CounterProps = {
  count: number;
  name: string;
  incrementFn: () => void;
}

const Counter: React.FC<CounterProps> = React.memo((props: CounterProps) => {
  console.log(`${props.name}のカウンターが描画されました`)
  return (
    <div>
      <p>{props.name}カウンター</p>
      <p>カウント：{props.count}</p>
      <button onClick={props.incrementFn}>+</button>
    </div>
  );
});

function CounterApp() {
  const [count1, setCount1] = useState<number>(0)
  const [count2, setCount2] = useState<number>(0)

  const incrementCounter1 = useCallback(() => {
    setCount1(count1 + 1);
  }, [count1])

  const incrementCounter2 = () => {
    setCount2(count2 + 1);
  }

  return (
    <div>
      <h1>カウンターテストアプリ</h1>
      <Counter count={count1} name="1st Counter" incrementFn={incrementCounter1} />
      <Counter count={count2} name="2nd Counter" incrementFn={incrementCounter2} />
    </div>
  )
}

export default CounterApp;
