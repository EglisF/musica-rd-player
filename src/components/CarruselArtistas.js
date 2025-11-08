import React from "react";

// carrusel automatico que muestra las fotos de los artistas
function CarruselArtistas({ artistas, seleccionarArtista }) {
  return (
    <div className="carrusel">
      <div className="carrusel-contenido">
        {artistas.concat(artistas).map((art, index) => (
          <img
            key={index}
            src={art.foto}
            alt={art.nombre}
            title={art.nombre}
            className="foto-artista"
            onClick={() => seleccionarArtista(art)}
          />
        ))}
      </div>
    </div>
  );
}

export default CarruselArtistas;
