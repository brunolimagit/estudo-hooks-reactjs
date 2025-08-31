import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { Contador } from "./components/Contador/Contador.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Contador />
    <hr />
    <App />
  </StrictMode>
);
