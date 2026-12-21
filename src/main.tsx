import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// O HTML da página inicial já vem pronto do build (scripts/prerender.mjs), para IAs e
// buscadores; aqui o React assume a página normalmente.
createRoot(document.getElementById("root")!).render(<App />);
