import { useState } from "react";
import "./App.css";

function App() {
  const name = "Daniel Pereira";
  const hobby = "Lutar";
  const serie = "Breaking bad";
  const curso = "Desenvolvimento de Sistemas";
  const cor = "Vermelho";

  const [seguindo, setSeguindo] = useState(false);

  const lidarComSeguir = () => {
    setSeguindo(!seguindo);
  };

  return (
    <div className="app">
      <div className="card">
        <img
          src="https://i1.sndcdn.com/artworks-UcemSX9TzYTa10W8-O0zvEg-t500x500.jpg"
          alt="perfil"
        />

        <h1>{name}</h1>

        <p>Hobby: {hobby}</p>

        <p>Serie favorita: {serie}</p>

        <p>Curso: {curso}</p>

        <p>Cor favorita: {cor}</p>

        <button 
          onClick={lidarComSeguir}
          className={seguindo ? "btn-seguindo" : "btn-seguir"}
        >
          {seguindo ? "Seguindo ✓" : "Seguir"}
        </button>

      </div>
    </div>
  );
}

export default App;
