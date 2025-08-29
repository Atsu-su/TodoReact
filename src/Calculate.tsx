import React, {useState, ChangeEvent, useRef, useMemo, useCallback} from 'react';
import './App.css';
import usePersist from './Persist';

function sumUp(number: number): number {
  let result: number = 0;
  if (number > 0) {
    for (let i: number = 1; i <= number; i++) {
      result += i;
    }
  }
  console.log('Exexuted::'+ result);

  return result;
}

function Calculate() {
  const [input, setInput] = useState<number>(0);
  // const [result, setResult] = useState<number>(0);
  const [showTotal, setShowTotal] = useState<boolean>(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formInput = formData.get('input');
    const input: number = formInput ? parseInt(formData.get('input') as string) : 0;
    setInput(input);
    // setResult(sumUp(input));
  }

  const change = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value ? parseInt(e.target.value) : 0;
    setInput(input);
    // setResult(sumUp(input));
  }

  const showResult = () => {
    setShowTotal(!showTotal);
  }

  // const result = sumUp(input);
  const result: number = useMemo(() => {
    return sumUp(input);
  }, [input]);

  console.log('rendered!!');

  return (
    <div id="calculate" style={{margin: '20px 0 0 20px'}}>
      <h2>計算機</h2>
      <p>入力値：{input}</p>
      {/* <form onSubmit={submit}> */}
        {/* <input type="number" name="input" onChange={change} /> */}
        <input type="number" name="input" onChange={
          (e) => {
            const input = e.target.value ? parseInt(e.target.value, 10) : 0;
            setInput(input);
          }
        } />
        <button type="submit" style={{marginLeft: '10px'}}>計算開始！</button>
      {/* </form> */}
      <div>
        <button type="button" onClick={showResult} style={{margin: '10px 0 10px 0'}}>計算結果表示</button>
        {showTotal && (
          <div style={{border: '1px solid #ccc', padding: '5px'}}>
            <h2 style={{marginTop: '0'}}>計算結果</h2>
            <p style={{lineHeight: '1', margin: 0}}>1から{input}までの合計は{result}です。</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Calculate;
