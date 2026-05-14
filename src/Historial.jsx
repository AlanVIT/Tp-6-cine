function Historial({ historial }) {

  return (

    <div className="historial-container">

      <h2 className="historial-title">
        Historial de búsquedas
      </h2>

      <div className="historial-list">

        {historial.map((movie, index) => (
          <div className="historial-item" key={index}>
            {movie}
          </div>
        ))}

      </div>

    </div>
  );
}

export default Historial;