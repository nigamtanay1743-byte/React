import { useState } from 'react'
import { useRef } from "react";
import './App.css'


function App() {
  let [count, setCount] = useState(0);
  function AddValue() {
    setCount(count + 1);
  }
  function DecValue() {
    setCount(count - 1);
  }
  return (

    <div className='Parent'>

      <div id="counter">Counter : {count}</div>
      <div className="Hello">
        <button onClick={AddValue}>Increment By 1</button>
        <button onClick={DecValue}>Decrement By 1</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}
export default App
