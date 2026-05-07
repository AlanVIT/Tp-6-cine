function MovieCard({ movie, onSelectMovie }) {
  return (
    <div
      className="movie-card"
      onClick={() => onSelectMovie(movie.imdbID)}
    >
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>

      <p>Año: {movie.Year}</p>

      <p>Tipo: {movie.Type}</p>
    </div>
  );
}

export default MovieCard;