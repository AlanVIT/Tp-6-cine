function MovieCard({ title, year, poster, details }) {        

    return (
        <div className="movie-card">
            <img src={poster} alt={`${title} poster`} onClick={() => {details(title)}} />
            <div className="movie-card-content">
                <h2>{title}</h2>
                <p>{year}</p>
            </div>
        </div>
    );

}

export default MovieCard;
