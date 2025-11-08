import React from "react";

function ReproductorMusica({ cancion }) {
  if (!cancion) return null;

  // funcion para limpiar la URL de YouTube y convertirla a embed
  const obtenerEmbedUrl = (url) => {
    try {
      const urlObj = new URL(url);

      // solo se aceptan URLs de youtube.com o youtu.be
      if (urlObj.hostname.includes("youtube.com") && urlObj.searchParams.get("v")) {
        const videoId = urlObj.searchParams.get("v");
        return `https://www.youtube.com/embed/${videoId}`;
      } else if (urlObj.hostname === "youtu.be") {
        const videoId = urlObj.pathname.slice(1);
        return `https://www.youtube.com/embed/${videoId}`;
      } else {
        // si no es YouTube, devuelve la URL tal cual (por si quieres mp3)
        return url;
      }
    } catch {
      return url; // si no es una URL valida, devuelve tal cual
    }
  };

  const embedUrl = obtenerEmbedUrl(cancion.audio);

  return (
    <div className="reproductor">
      <h4>🎧 Reproduciendo: {cancion.titulo}</h4>
      <iframe
        width="300"
        height="170"
        src={embedUrl}
        title={cancion.titulo}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default ReproductorMusica;
