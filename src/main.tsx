import { createRoot } from "react-dom/client";
import App from "./app/App.v8.tsx";
import "./styles/index.css";

/** Cache-bust entry after PartnerSlideout infinite-loop nav freeze fix. */
createRoot(document.getElementById("root")!).render(<App />);
