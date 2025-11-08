import React from "react";

// componente que muestra los botones de generos
function GeneroList({ generos, seleccionarGenero }) {
  return (
    <div className="genero-lista">
      <h2>Generos Musicales Dominicanos</h2>
      <div className="botones-genero">
        {generos.map((g, index) => (
          <button key={index} onClick={() => seleccionarGenero(g)}>
            {g.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GeneroList;
