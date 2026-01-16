import { useState } from 'react'  
import felix from './Images/felix.png'
import fluffykins from './Images/fluffykins.png'
import destroyer from './Images/destroyer.png'
import pumpkin from './Images/pumpkin.png'
import Contact from './Contact.jsx'
import './App.css'

function App() {
  return (
 <div className="Flex">
  <div className="App">
    <Contact 
    imgsrc = {felix}
    
    name="MR Whiskerson" 
    email="john@example.com" 
    phone="123-456-7890"
    />
    <Contact 
     imgsrc={fluffykins}
    name="MR Fluffykins" 
    email="john@example.com" 
    phone="123-456-7890"
    />
    <Contact 
    imgsrc={destroyer}
    name="  Destroyer" 
    email="john@example.com" 
    phone="123-456-7890"
    />
    <Contact 
     imgsrc= {pumpkin} 
    name="MR Cat" 
    email="john@example.com" 
    phone="123-456-7890"
    />

  </div>
  </div>
  )
}

export default App
