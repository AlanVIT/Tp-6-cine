import MovieCard from "./MovieCard";

function MovieList({ movies, onSelectMovie }) {
  
    function details(title) {
        fetch(`http://www.omdbapi.com/?t=${title}&apikey=a7130018`).then(response => response.json()).then(data => {
            onSelectMovie(data);
        });
    }

    return (
        <div className="movie-list">
            {movies.map(movie => {
                return <MovieCard key={movie.imdbID} title={movie.Title} year={movie.Year} poster={movie.Poster} details={details} />
            })}
        </div>
    );

}

export default MovieList;
