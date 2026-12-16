
import "./App.css";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  return (
    <Routes>
      {/* Default Login Page */}
      <Route path="/" element={<Login />} />

      {/* Register Page */}
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
