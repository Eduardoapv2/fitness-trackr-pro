import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { ApiProvider } from "./api/ApiContext";
import { AuthProvider } from "./auth/AuthContext";

createRoot(document.getElementById("root")).render(

  <AuthProvider>
    <ApiProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ApiProvider>
  </AuthProvider>
);