import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [Name, setName] = useState("")
  const [marks, setMarks] = useState("")
  const [m, setM] = useState(false)
  const[ques,setQues]=useState("")
  function handleChangeName(e) {
    setName(e.target.value);
  }
  function handleChange(e) {
    setMarks(Number(e.target.value));
  }


  function handleSubmit(e) {
    e.preventDefault();
    if (marks >= 100) {
      alert("Invalid marks");
      return;
    }
    setQues(marks)
    setM(true);



    }

    return (
      <div className="container">
        <form onSubmit={handleSubmit}>
          <input type="text" value={Name} onChange={handleChangeName} />
          <input type="text" value={marks} onChange={handleChange} />
          <button type="submit">Submit</button>
        </form>
        {m && <div>
        <p className={ques>60?"result":"result2"}>{ques> 90 ? "Excellent" : ques > 70 ? "Good" : ques > 40 ? "Average" : "Poor"}</p>
        <p className={ques>60?"result":"result2"}>{ques > 90 && "Top Performer"}</p>
        <p className={ques>60?"result":"result2"}>{ques < 45 && "Attend Remidial classes"}</p>
        </div>} 
      </div>
    )
  }


  export default App
