import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ListProvider } from "./context/ListContext";

import "./index.css";
import App from "./App";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root container missing in index.html");
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ListProvider>
        <App />
        </ListProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);