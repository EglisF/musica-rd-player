import React, { useState } from "react";
import "./App.css";
import { generos } from "./data";
import GeneroList from "./components/GeneroList";
import CarruselArtistas from "./components/CarruselArtistas";
import ListaCanciones from "./components/ListaCanciones";

function App() {
  // buscamos el genero Merengue para mostrarlo al inicio
  const generoInicial = generos.find((g) => g.nombre === "Merengue");

  // estado para el genero seleccionado (inicial: Merengue)
  const [generoSeleccionado, setGeneroSeleccionado] = useState(generoInicial);

  // estado para el artista seleccionado (inicial: primer artista de Merengue)
  const [artistaSeleccionado, setArtistaSeleccionado] = useState(
    generoInicial ? generoInicial.artistas[0] : null
  );

  // estado para el modo oscuro (false = claro por defecto)
  const [modoOscuro, setModoOscuro] = useState(false);

  // funcion para cambiar entre modo oscuro y claro
  const toggleModoOscuro = () => setModoOscuro(!modoOscuro);

  return (
    // clase principal depende del modo oscuro
    <div className={modoOscuro ? "App modo-oscuro" : "App"}>
      {/* cabecera */}
      <header>
        <h1>🎧 MusicaRD Player</h1>
        <p>Celebrando la diversidad musical de Republica Dominicana</p>

        {/* boton para cambiar el modo */}
        <button className="boton-modo" onClick={toggleModoOscuro}>
          {modoOscuro ? "🌞 Normal" : "🌙 Oscuro"}
        </button>
      </header>

      {/* lista de generos */}
      <GeneroList
        generos={generos}
        seleccionarGenero={(g) => {
          setGeneroSeleccionado(g);
          // al cambiar de genero, seleccionamos el primer artista del genero
          setArtistaSeleccionado(g.artistas[0]);
        }}
      />

      {/* carrusel de artistas */}
      {generoSeleccionado && (
        <>
          <h2>{generoSeleccionado.nombre}</h2>
          <p className="descripcion-genero">{generoSeleccionado.descripcion}</p>
          <CarruselArtistas
            artistas={generoSeleccionado.artistas}
            seleccionarArtista={setArtistaSeleccionado}
          />
        </>
      )}

      {/* lista de canciones y letras del artista seleccionado */}
      <ListaCanciones artista={artistaSeleccionado} />

      {/* pie de pagina */}
      <footer>
  <p>🎶 Ritmos de República Dominicana 🇩🇴</p>
  <p>Géneros: Merengue, Bachata, Dembow y más</p>
  <p>Artistas destacados: Juan Luis Guerra, Romeo Santos, Milly Quezada, Anthony Santos...</p>
  <p>© 2025 Proyecto Musical Dominicano</p>
</footer>
    </div>
  );
}

export default App;
