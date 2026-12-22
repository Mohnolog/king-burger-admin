import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import TrainingBanner from "./components/trainingBanner/TrainingBanner";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TrainingBanner />
    <App />
  </StrictMode>
);
