import React, {useReducer, useState} from 'react';
import './App.css';
import usePersist from './Persist';

type State = {
  count: number;
}

const initialState: State = {count: 0};
type Action = {type: 'increment'} | {type: 'decrement'} | {type: 'reset'};
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return {count: state.count + 1};
    case 'decrement':
      return {count: state.count - 1};
    case 'reset':
      return initialState;
    default:
      throw new Error('Unknown action type');
  }
}

function notReducer(count: number, action: Action, setCount: React.Dispatch<React.SetStateAction<number>>) {
    switch (action.type) {
    case 'increment':
      setCount(count + 1);
      break;
    case 'decrement':
      setCount(count - 1);
      break;
    case 'reset':
      setCount(0);
      break;
    default:
      throw new Error('Unknown action type');
  }
}

function ReducerApp() {
  const [count, setCount] = useState(0)
  const [state, dispatch] = useReducer(reducer, initialState);

  function notReducer(count: number, action: Action) {
      switch (action.type) {
      case 'increment':
        setCount(count + 1);
        break;
      case 'decrement':
        setCount(count - 1);
        break;
      case 'reset':
        setCount(0);
        break;
      default:
        throw new Error('Unknown action type');
    }
  }

  return (
    <div>
      <h1>Reducer</h1>
      <p>カウント：{count}</p>
      {/* <button onClick={() => dispatch({type: 'increment'})}> *** +1 ***</button>
      <button onClick={() => dispatch({type: 'decrement'})}>*** -1 ***</button>
      <button onClick={() => dispatch({type: 'reset'})}>reset</button> */}
      {/* <button onClick={() => notReducer(count, {type: 'increment'}, setCount)}> *** +1 ***</button>
      <button onClick={() => notReducer(count, {type: 'decrement'}, setCount)}>*** -1 ***</button>
      <button onClick={() => notReducer(count, {type: 'reset'}, setCount)}>reset</button> */}
      <button onClick={() => notReducer(count, {type: 'increment'})}> *** +1 ***</button>
      <button onClick={() => notReducer(count, {type: 'decrement'})}>*** -1 ***</button>
      <button onClick={() => notReducer(count, {type: 'reset'})}>reset</button>
    </div>
  );
}

export default ReducerApp;
