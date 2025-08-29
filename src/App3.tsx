import React from 'react';
import './App.css';
import Ellipse from './Ellipse';

function App3() {
  return (
    <div id="App3" className="App3">
      <p>circle will be displayed.</p>
      <Ellipse width={100} height={100} x={100} y={100} color="#f006" />
      <Ellipse width={80} height={100} x={150} y={220} color="#f067" />
      <Ellipse width={80} height={100} x={100} y={260} color="#f006" />
      <Ellipse width={100} height={50} x={250} y={260} color="#fa04" />
    </div>
  );
}

export default App3;
