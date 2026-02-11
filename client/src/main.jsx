import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import EditTodo from "./EditTodo.jsx";
import axios from "axios";
import tailwindcss from "tailwindcss";

createRoot(document.getElementById("root")).render(
  <>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<App />}
        />
        <Route
          path="/:todoId"
          element={<EditTodo />}
        />
      </Routes>
    </BrowserRouter>
  </>
);
