import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "./site.css";

export function mount(App: ComponentType) {
  const el = document.getElementById("root");
  if (!el) throw new Error("Missing #root");
  createRoot(el).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
