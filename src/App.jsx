import { useState, useEffect } from 'react'
import axios from 'axios'

import SearchBar from './SearchBar'
import MovieList from './MovieList'
import MovieDetail from './MovieDetail'
import ErrorMessage from './ErrorMessage'
import Historial from './Historial'
import './App.css'

function App() {

  const [movies, setMovies] = useState([]);
  const [res, setRes] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [historial, setHistorial] = useState([]);

  
  async function search(query) {

    const response = await axios.get(`http://www.omdbapi.com/?s=${query}&apikey=a7130018`);

        const data = response.data

        if (data.Response === "True"){
          setMovies(data.Search);
          setRes(true);
          setSelectedMovie(null);
          console.log(query);
          setHistorial(prev => [...prev, query]);


        }
        else {       
          setRes(false);
          setSelectedMovie(null);
        }
    };
    
    useEffect(() => { console.log(historial); }, [historial]);
    
    return (
      <div className="App">
      <h1>Movie Search App</h1>
      <SearchBar onSearch={search} />
      <Historial historial={historial}/>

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
