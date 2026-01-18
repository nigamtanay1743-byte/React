import Component from './Component'
import Norway from "./Images/Norway.jpg";
import MountFuji from "./Images/MountFuji.jpg";
import Australia from "./Images/Australia.jpg";


import './App.css'

function App() {
  return (
    <div className="App">
      <div className="Navbar">
       &#x1F30F; my travel journal
      </div>
      <div className="MainContent">
        <Component
        imgsrc={MountFuji}
        title="  Japan"
        description="Mount Fuji"
        about="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). It is an active stratovolcano that last erupted in 1707–1708. Mount Fuji is located on Honshu Island, near the Pacific coast, and is about 100 kilometers (62 miles) southwest of Tokyo. It is a popular destination for tourists and climbers, known for its symmetrical cone shape and cultural significance in Japan."
  
        />
        <br/>
          <br/>
        <Component
        imgsrc={Australia}
        title="Australia"
        description="Sydney Opera House"
        about="The Sydney Opera House is a multi-venue performing arts center in Sydney, Australia. It is one of the most famous and distinctive buildings of the 20th century, known for its unique architectural design featuring a series of large, white sail-shaped shells. The Opera House is located on Bennelong Point in Sydney Harbour and was designed by Danish architect Jørn Utzon. It was officially opened in 1973 and has since become a UNESCO World Heritage Site. The Sydney Opera House hosts a wide range of performances, including opera, ballet, theater, and concerts."

        />
            <br/>
              <br/>
        <Component
             imgsrc={Norway}
        title="Norway"
        description="Geirangerfjord"
        about="Geirangerfjord is a stunning fjord located in the Sunnmøre region of Møre og Romsdal county in Norway. It is renowned for its breathtaking natural beauty, featuring steep cliffs, lush green vegetation, and cascading waterfalls. The fjord stretches approximately 15 kilometers (9 miles) inland from the Storfjorden and is surrounded by majestic mountains. Geirangerfjord is a popular destination for tourists, offering opportunities for sightseeing cruises, hiking, and photography. It is also a UNESCO World Heritage Site, recognized for its exceptional natural landscape."
   
        />
      </div>
    </div>
  )
}

export default App
