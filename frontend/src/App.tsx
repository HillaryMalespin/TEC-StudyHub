import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import "./styles/global.css";
import "./styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="navbar">
      <div className="navbar-left">
        {/* Back */}
        <button
          className="icon-button"
          aria-label="Volver"
          onClick={() => navigate(-1)}
        >
          ←
        </button>

        {/* Logo */}
        <button
          className="logo"
          onClick={() => navigate("/")}
          aria-label="Ir a inicio"
        >
          📘 <span>StudyHub</span>
        </button>
      </div>

      <div className="navbar-right">
        {/* Dark mode */}
        <button
          className="icon-button"
          aria-label="Cambiar modo de color"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {/* Hamburger */}
        <button
          className="icon-button hamburger"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="mobile-menu" role="menu">
          <button onClick={() => navigate("/")}>Inicio</button>
          <button onClick={() => navigate("/semester/1")}>Semestres</button>
          <button onClick={() => setMenuOpen(false)}>Cerrar</button>
        </nav>
      )}
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* luego agregas SemesterPage */}
      </Routes>
    </BrowserRouter>
  );
}
