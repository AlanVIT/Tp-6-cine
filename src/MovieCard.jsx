function MovieCard({ title, year, poster, details }) {        
    
    if(poster == "N/A"){
        poster = "https://docs.nexthink.com/platform/~gitbook/image?url=https%3A%2F%2F268444917-files.gitbook.io%2F%7E%2Ffiles%2Fv0%2Fb%2Fgitbook-x-prod.appspot.com%2Fo%2Fspaces%252FxJSUDk9NTtCHYPG5EWs3%252Fuploads%252Fgit-blob-62191db217cdfce80b1fdb9c26f97bf471e943ce%252Fappex-1643624040.png%3Falt%3Dmedia&width=768&dpr=1&quality=100&sign=9aad34e9&sv=2"
    }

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
