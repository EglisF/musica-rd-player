import React, { useState } from "react";

// componente que muestra artistas del genero seleccionado
function ArtistaCard({ generoSeleccionado }) {
  const [letraSeleccionada, setLetraSeleccionada] = useState(null);

  // funcion para mostrar o esconder la letra de la cancion
  const mostrarLetra = (letra) => {
    if (letraSeleccionada === letra) {
      setLetraSeleccionada(null); // si ya esta abierta, se cierra
    } else {
      setLetraSeleccionada(letra); // muestra la letra nueva
    }
  };

  if (!generoSeleccionado) {
    return <p>Selecciona un genero para ver los artistas.</p>;
  }

  return (
    <div className="artistas">
      <h3>{generoSeleccionado.nombre}</h3>
      <p>{generoSeleccionado.descripcion}</p>
      <ul>
        {generoSeleccionado.artistas.map((art, index) => (
          <li key={index} className="cancion-item">
            <span 
              className="cancion-titulo" 
              onClick={() => mostrarLetra(art.letra)}
            >
              🎵 <strong>{art.nombre}</strong> - "{art.cancion}"
            </span>
            {letraSeleccionada === art.letra && (
              <p className="letra">{art.letra}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ArtistaCard;
