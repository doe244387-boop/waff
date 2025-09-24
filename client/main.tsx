import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "./App";

// Prevent multiple root creation during hot reloads
let root: Root | null = null;

function renderApp() {
  const container = document.getElementById("root");
  if (!container) {
    throw new Error("Root element not found");
  }

  if (!root) {
    root = createRoot(container);
  }

  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

// Handle hot module replacement for development
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    root = null;
  });
}

renderApp();
