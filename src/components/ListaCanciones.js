import React, { useState } from "react";
import ReproductorMusica from "./ReproductorMusica";

function ListaCanciones({ artista }) {
  const [cancionSeleccionada, setCancionSeleccionada] = useState(null);
  const [letraSeleccionada, setLetraSeleccionada] = useState(null);

  if (!artista) {
    return <p>Selecciona un artista para ver sus canciones.</p>;
  }

  const mostrarLetraYReproductor = (cancion) => {
    setCancionSeleccionada(cancion);
    setLetraSeleccionada(letraSeleccionada === cancion.letra ? null : cancion.letra);
  };

  return (
    <div className="artistas">
      <h3>{artista.nombre}</h3>
      <ul>
        {artista.canciones.map((cancion, index) => (
          <li key={index}>
            <span
              className="cancion-titulo"
              onClick={() => mostrarLetraYReproductor(cancion)}
            >
              🎵 {cancion.titulo}
            </span>

            {letraSeleccionada === cancion.letra && (
              <p className="letra-cancion">{cancion.letra}</p>
            )}
          </li>
        ))}
      </ul>

      {/* reproductor debajo */}
      <ReproductorMusica cancion={cancionSeleccionada} />
    </div>
  );
}

export default ListaCanciones;
