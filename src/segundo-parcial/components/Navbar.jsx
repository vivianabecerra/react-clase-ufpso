import { useState } from "react";

function Navbar() {
  const [abierto, setAbierto] = useState(false);

  const cerrarMenu = () => setAbierto(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-cv sticky-top shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#perfil" onClick={cerrarMenu}>
          <i className="bi bi-person-badge me-2"></i>Kheyla Becerra
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="menuPrincipal"
          aria-expanded={abierto}
          aria-label="Abrir menú"
          onClick={() => setAbierto(!abierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse ${abierto ? "show" : ""}`}
          id="menuPrincipal"
        >
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#perfil" onClick={cerrarMenu}>Perfil</a></li>
            <li className="nav-item"><a className="nav-link" href="#sobre-mi" onClick={cerrarMenu}>Sobre mí</a></li>
            <li className="nav-item"><a className="nav-link" href="#formacion" onClick={cerrarMenu}>Formación</a></li>
            <li className="nav-item"><a className="nav-link" href="#habilidades" onClick={cerrarMenu}>Habilidades</a></li>
            <li className="nav-item"><a className="nav-link" href="#contacto" onClick={cerrarMenu}>Contacto</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;