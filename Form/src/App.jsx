import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [score,setscore]=useState(0)
  function correctanswer(){
    setscore(score+1)
    console.log(score)
  }
  function wronganswer(){
    setscore(score=score)
    console.log(score)
  }
  function ShowScore()
  {

  }
  return(
    <div>
      <h1> Quiz App</h1>
      <form className='Parent'>
        <label id="Q1">1.Which Library is used to buid UI</label>
        <button type='button' id="Q1" onClick={correctanswer}>Angular</button>
        <button type='button' id="Q1" onClick={wronganswer}>React</button>
        <br />
        <br/>
        <label id="Q2">2.Which Hook is used for state in React</label>
        <button type='button' id="Q2" onClick={correctanswer}>UseState</button>
        <button type='button' id="Q2" onClick={wronganswer} >Use hook</button>
          <br />
        <br/>
        <label id="Q3">3.React is Mainly used For</label>
        <button type='button' id="Q3" onClick={wronganswer}>Database</button>
        <button type='button' id="Q3" onClick={correctanswer}>UI</button>
          <br />
        <br/>
        <label id="Q4">4.JSX stands For</label>
        <button type='button' id="Q4" onClick={correctanswer}>java Script XML</button>
        <button type='button' id="Q4" onClick={wronganswer}>Java Syntax</button>
          <br />
        <br/>
        <label id="Q5">5.Symbol used to write JS in JSX</label>
        <button type='button' id="Q5" onClick={correctanswer}>"{}"</button>
        <button type='button' id="Q5" onClick={wronganswer}>"()"</button>
        <br/>
        <br/>
        <button type='button' id="show">Check Score: {score}</button>


      </form>
    
    </div>
  )
}

export default App
