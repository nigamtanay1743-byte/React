
import './App.css'

const App = () => {
  return (
    <div className="App">
     
      <div className="calculator">
      
        <div id ="input">
           <h5>Calculator</h5>
          <label id="result">Num1</label>
          <input type="text" id="result" disabled />
          <br/>
          <label id="result2">Result</label>
          <input type="text" id="result2" disabled />
          <div className="buttons">
          <button id="clear" className="box">C</button>
          <button id="backspace" clasNname="box">←</button>
          <button id="percent" className="box">%</button>
          <button id="divide" className="box">/</button>  
          <button id="SubTract" className="box">-</button>
          <button id="7" className="box">7</button>
          <button id="8" className="box">8</button>
          <button id="9" className="box">9</button>
          <button id="4" className="box">4</button>
          <button id="5" className="box">5</button>
          <button id="6" className="box">6</button>
          <button id="1" className="box">1</button>
          <button id="2" className="box">2</button>
          <button id="3" className="box">3</button>
           <button id="0" className="box">0</button>
           <button id="Equals" className="box">=</button>
     

          </div>

                           
        </div>
    </div>
  </div>
  )
}

export default App
