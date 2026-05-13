import { useState } from 'react'
import SearchBar from './SearchBar'
import MovieList from './MovieList'
import MovieDetail from './MovieDetail'
import ErrorMessage from './ErrorMessage'
import './App.css'

function App() {

  const [movies, setMovies] = useState([]);
  const [res, setRes] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [historial, setHistorial] = useState([]);

  function search(query) {
    fetch(`http://www.omdbapi.com/?s=${query}&apikey=a7130018`).then(response => response.json()).then(data => {
      if (data.Response === "True"){
        setMovies(data.Search);
        setRes(true);
        setSelectedMovie(null);
        console.log(query);
        setHistorial(prev => [...prev, query]);
        console.log(historial);
        
      }
      else {       
        setRes(false);
        setSelectedMovie(null);
      }
    });
  }

  return (
    <div className="App">
      <h1>Movie Search App</h1>
      <SearchBar onSearch={search} />

      {res ? (
        selectedMovie ? (
          <MovieDetail movie={selectedMovie} />
        ) : (
          <MovieList movies={movies} onSelectMovie={setSelectedMovie} />
        )
      ) : (
        <ErrorMessage message="No se encontraron resultados" />
      )}
    </div>
  )

}

export default App
