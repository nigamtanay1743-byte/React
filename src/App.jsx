import Component from './Component'
 import travelData from "./travelData";



import './App.css'

function App() {
  return (
    <div className="App">
      {travelData.map((item, index) => (
        <Component
          key={index}
          imgsrc={item.imgsrc}
          title={item.title}
          description={item.description}
          about={item.about}
        />
      ))}
    </div>
  );
}



export default App
