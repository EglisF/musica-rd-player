import React, { useState } from "react";

// componente que simula un reproductor basico
function Reproductor() {
  const [reproduciendo, setReproduciendo] = useState(false);

  const cambiarEstado = () => {
    setReproduciendo(!reproduciendo);
  };

  return (
    <div className="reproductor">
      <p>{reproduciendo ? "Reproduciendo 🎶" : "Pausado ⏸️"}</p>
      <button onClick={cambiarEstado}>
        {reproduciendo ? "Pausar" : "Reproducir"}
      </button>
    </div>
  );
}

export default Reproductor;
