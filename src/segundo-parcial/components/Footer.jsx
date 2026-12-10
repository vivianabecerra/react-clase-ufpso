export default function Footer() {
  return (
    <footer id="footer" className="bg-dark text-white py-5 mt-5">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-md-7 text-center text-md-start">
            <h4 className="fw-bold mb-1">Kheyla Viviana Becerra Sánchez</h4>
            <p className="text-secondary mb-0">
              Ingeniería de Sistemas · UFPSO · Ocaña, Norte de Santander
            </p>
          </div>

          <div className="col-md-5 text-center text-md-end">
            <div className="d-inline-flex gap-3 fs-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a
                href="#contacto"
                className="text-white text-decoration-none"
                aria-label="Contacto"
              >
                <i className="bi bi-envelope-fill"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <p className="text-center text-secondary small mb-0">
          © {new Date().getFullYear()} Kheyla Viviana Becerra Sánchez — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}


