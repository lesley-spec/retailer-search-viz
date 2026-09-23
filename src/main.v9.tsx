import { createRoot } from "react-dom/client";
import App from "./app/App.v8.tsx";
import "./styles/index.css";

/** Cache-bust entry — conversion-paths + MeasurementChrome.v3 StatRow fix. */
createRoot(document.getElementById("root")!).render(<App />);
