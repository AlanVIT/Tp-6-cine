import MovieCard from "./MovieCard";
import axios from "axios";

function MovieList({ movies, onSelectMovie }) {
  
    async function details(title) {

        const response = await axios.get(`http://www.omdbapi.com/?s=${title}&apikey=a7130018`);
        const data = response.data

        onSelectMovie(data);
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
