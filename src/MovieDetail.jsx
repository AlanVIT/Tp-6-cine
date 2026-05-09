function MovieDetail({ movie }) {

    return (
        <div className="movie-detail">
            <div className="movie-detail-poster">
                <img src={movie.Poster} alt={`${movie.Title} poster`} />
            </div>
            <div className="movie-detail-content">
                <span className="movie-detail-tag">{movie.Genre}</span>
                <h2>{movie.Title}</h2>
                <p className="movie-detail-plot">{movie.Plot}</p>
                <div className="movie-detail-meta">
                    <p><strong>Year</strong>{movie.Year}</p>
                    <p><strong>Director</strong>{movie.Director}</p>
                    <p><strong>Actors</strong>{movie.Actors}</p>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;
