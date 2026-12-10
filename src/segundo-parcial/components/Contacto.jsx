import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contacto() {
  const form = useRef();
  const [estado, setEstado] = useState("idle");

  const enviarCorreo = (e) => {
    e.preventDefault();
    setEstado("enviando");

    emailjs
      .sendForm(
        "service_kkrzqa8",
        "template_77ulzit",
        form.current,
        { publicKey: "Khabar674LkbnVYbf" }
      )
      .then(() => {
        setEstado("ok");
        form.current.reset();
      })
      .catch(() => setEstado("error"));
  };

  return (
    <section id="contacto" className="py-3">
      <div className="container">
        <div className="mx-auto" style={{ maxWidth: "460px" }}>
          <div className="card border-0 shadow-sm rounded-4 p-3">
            <h5 className="fw-bold text-center mb-1" style={{ color: "#0f172a" }}>
              Contacto
            </h5>
            <p className="text-muted text-center small mb-2">
              ¿Tienes alguna propuesta o consulta? Escríbeme.
            </p>

            <form ref={form} onSubmit={enviarCorreo}>
              <div className="mb-2 text-start">
                <label className="form-label small fw-semibold mb-0">Nombre</label>
                <input
                  type="text"
                  name="from_name"
                  className="form-control form-control-sm"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="mb-2 text-start">
                <label className="form-label small fw-semibold mb-0">Correo electrónico</label>
                <input
                  type="email"
                  name="reply_to"
                  className="form-control form-control-sm"
                  placeholder="tucorreo@ejemplo.com"
                  required
                />
              </div>

              <div className="mb-2 text-start">
                <label className="form-label small fw-semibold mb-0">Mensaje</label>
                <textarea
                  name="message"
                  rows="2"
                  className="form-control form-control-sm"
                  placeholder="Escribe tu mensaje..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-sm w-100 py-2 fw-semibold text-white rounded-3"
                style={{ backgroundColor: "#1e3a8a" }}
                disabled={estado === "enviando"}
              >
                {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
              </button>

              {estado === "ok" && (
                <div className="alert alert-success py-1 small mt-2 mb-0 text-center">
                  ✅ ¡Mensaje enviado correctamente!
                </div>
              )}

              {estado === "error" && (
                <div className="alert alert-danger py-1 small mt-2 mb-0 text-center">
                  ❌ No se pudo enviar el mensaje. Intenta de nuevo.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
