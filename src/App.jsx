import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import SearchBar from './SearchBar'
import MovieList from './MovieList'
import './App.css'

function App() {

  return (
    <div className="app">
      <h1>Buscador IMDb</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={searchMovies}
      />

      {loading && <Loader />}

      {error && <ErrorMessage message={error} />}

      {noResults && <p>No se encontraron resultados.</p>}

      <MovieList
        movies={movies}
        onSelectMovie={getMovieDetail}
      />

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App
