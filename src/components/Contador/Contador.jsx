import { useState } from "react";
import "./Contador.css";

export function Contador() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador((prev) => prev + 1);
  const decrementar = () => setContador((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setContador(0);

  return (
    <div className="contador">
        <h2>Contador</h2>
      <h1>{contador}</h1>
      <div className="botoes">
        <button onClick={incrementar}>+</button>
        <button onClick={decrementar}>-</button>
      </div>
      <div>
        <button onClick={reset} className="reset">Reset</button>
      </div>
    </div>
  );
}
