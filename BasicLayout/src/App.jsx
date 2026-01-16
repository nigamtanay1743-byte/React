import './App.css'
import Nav from "./Nav.jsx"
import SidePanel from "./SidePanel.jsx"
import Content from "./Content.jsx"
function App() {


  return (
    <div className="Parent">
      <div>
        <Nav />
      </div>
      <div className="Align">
        <div className="Child">
        <SidePanel />
        <Content />
        </div>
        

      </div>
    </div>
  )
  
}

export default App
