import { useState } from "react";

function SearchBar({onSearch}) {

  const [query, setQuery] = useState("");

  return (
    <div className="search-bar">
      <input type="text" placeholder="buscar pelicula" id="search-input" value={query} onChange={(e) => setQuery(e.target.value)}/>
      
      <button onClick={() => onSearch(query)}>Search</button>
      <button onClick={() => setQuery("")}>Limpiar</button>

    </div>
  )

}

export default SearchBar;