import React from 'react';
import './App.css';
import { count } from 'console';

// const title: string = 'React with TypeScript';
// const message: string = 'Yesterday it snowed.';
const data = [
  {name: 'John', age: 25, country: 'Poland'},
  {name: 'Jane', age: 24, country: 'USA'},
  {name: 'Tom', age: 28, country: 'UK'},
  {name: 'Tokoroten-taro', age: 3, country: 'Spain'}
]

interface DataInterface {
  data: {
    name: string,
    age: number,
    country: string
  },
  cost: number,
}

function GetData(n: number) {
  const flag = n % 2 === 0;
  return (
    <p
      style={flag ? {color: 'gray'} : {}}
    >
      [{n+1}] {data[n].name} is {data[n].age} years old.
    </p>
  )
}

function Data(props: DataInterface) {
  return (
    <p>
      {props.data.name} is from {props.data.country}. It takes {props.cost} dollars.
    </p>
  )
}

function Message(props: {children: Array<any>}) {
  return (
    <ol>
      {props.children.map((child: any) => {
        return (
          <li style={{margin: '10px'}}>
            {child}
          </li>
        )
      })}
    </ol>
  )
}

const google = {
  url: 'https://www.google.com',
  title: 'Google',
  caption: 'This is well-known search engine all over the world.'
}

function App2() {
  return (
    <div id="App2" className="App2">
      <div id="content2" className="content">
        <div className="container">
          <table>
            <tr>
              <th>name</th>
              <th>head size</th>
              <th>country</th>
            </tr>
            {data.map(value => (
              <tr>
                <td>{value.name}</td>
                <td>{value.age}</td>
                <td>{value.country}</td>
              </tr>
            ))}
          </table>
          <div className="container2">
            { GetData(0) }
            { GetData(1) }
          </div>
          <div className="container3">
            <Data data={{name: 'John', age: 25, country: 'Poland'}} cost={100}/>
          </div>
          <div className="container4">
            <div className="card">
              <h1>{google.title}</h1>
              <p>{google.caption}</p>
              <a href="{google.url}">GooGle</a>
              {( () => {
                return (
                  <p>This is an immediate invoked function.</p>
                )
              }) ()}
            </div>
            <div className="card">
              <h1>{google.title}</h1>
              <p>{google.caption}</p>
              <a href="{google.url}">GooGle</a>
              {( () => {
                return (
                  <p>This is an immediate invoked function.</p>
                )
              }) ()}
              <Message>
                <p>このメッセージが表示される</p>
                <p>本当か？</p>
              </Message>
            </div>
          </div>
          <div className="container4">
          </div>
        </div>
      </div>
    </div>
  );
}

export default App2;
