import { useState } from 'react'

import Navigation from './Navigation'
import './App.css'
import movies from"./data.js"
import MovieComp from './MovieComp'     

function App() {

  return (
    <div>
    <div className="ParentOne">
      <div id="Navigation"><Navigation /></div>
     <div className="Parent">
      {movies.map((movie) => (
        <MovieComp
          key={movie.id}
          poster={movie.poster}
          title={movie.title}
          year={movie.year}
          genre={movie.genre}
          description={movie.description}
          rating={movie.rating}
        />
      ))}
    </div>
    </div>

    </div>
  )
}

export default App
