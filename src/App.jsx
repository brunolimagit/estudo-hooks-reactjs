import "./App.css";
import { useState } from "react";

//imgens
import avatar1 from "./assets/avatar_1.png";
import avatar2 from "./assets/avatar_2.png";
import avatar3 from "./assets/avatar_3.png";

function App() {
  const nomes = [
    { id: 1, name: "Bruno", age: 22, job: "Dev", imagem: avatar1 },
    { id: 2, name: "Lucas", age: 32, job: "Professor", imagem: avatar2 },
    { id: 3, name: "Maria", age: 12, job: "Estudante", imagem: avatar3 },
    { id: 4, name: "João", age: 30, job: "Educação Física", imagem: avatar1 },
    { id: 5, name: "matheus", age: 40, job: "advogado", imagem: avatar2 },
  ];

  const [mostrar, setMostrar] = useState(false);

  const handleClick = () => {
    setMostrar(true);
  };

  const handleClickReset = () => {
    setMostrar(false);
  };

  return (
    
    <div className="listagem">
      {mostrar &&
        nomes.map((pessoa) => (
          <div key={pessoa.id} className="lista">
            <div>
              <p>{pessoa.name}</p>
              <p>Idade: {pessoa.age} anos</p>
              <p>Profissão: {pessoa.job}</p>
            </div>
            <div className="img-div">
              <img src={pessoa.imagem} alt="" className="img"></img>
            </div>
          </div>
         
          
        ))}
      <div className="botoes">
        <button onClick={handleClick}>Mostrar todos</button>
        <button onClick={handleClickReset}>Ocultar</button>
      </div>
    </div>
  );
}

export default App;
