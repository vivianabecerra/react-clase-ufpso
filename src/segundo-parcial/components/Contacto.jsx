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
    <section id="contacto" className="py-2" style={{ padding: "12px 0" }}>
      <div className="container" style={{ padding: "0 12px" }}>
        <div
          className="mx-auto bg-white shadow-sm rounded-3 border"
          style={{ maxWidth: "380px", padding: "16px 20px" }}
        >
          <h6 className="fw-bold text-center mb-1" style={{ color: "#0f172a" }}>
            Contacto
          </h6>
          <p className="text-muted text-center mb-2" style={{ fontSize: "0.78rem" }}>
            Envíame un mensaje directo
          </p>

          <form ref={form} onSubmit={enviarCorreo}>
            <div className="mb-2 text-start" style={{ padding: 0 }}>
              <label className="form-label fw-semibold mb-1" style={{ fontSize: "0.78rem" }}>
                Nombre
              </label>
              <input
                type="text"
                name="from_name"
                className="form-control form-control-sm"
                style={{ fontSize: "0.8rem", padding: "4px 8px" }}
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="mb-2 text-start" style={{ padding: 0 }}>
              <label className="form-label fw-semibold mb-1" style={{ fontSize: "0.78rem" }}>
                Correo electrónico
              </label>
              <input
                type="email"
                name="reply_to"
                className="form-control form-control-sm"
                style={{ fontSize: "0.8rem", padding: "4px 8px" }}
                placeholder="tucorreo@ejemplo.com"
                required
              />
            </div>

            <div className="mb-2 text-start" style={{ padding: 0 }}>
              <label className="form-label fw-semibold mb-1" style={{ fontSize: "0.78rem" }}>
                Mensaje
              </label>
              <textarea
                name="message"
                rows="2"
                className="form-control form-control-sm"
                style={{ fontSize: "0.8rem", padding: "4px 8px", minHeight: "54px" }}
                placeholder="Escribe tu mensaje..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-sm w-100 fw-semibold text-white rounded-2 mt-1"
              style={{ backgroundColor: "#1e3a8a", fontSize: "0.82rem", padding: "6px" }}
              disabled={estado === "enviando"}
            >
              {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
            </button>

            {estado === "ok" && (
              <div className="alert alert-success py-1 mt-2 mb-0 text-center" style={{ fontSize: "0.78rem" }}>
                ✅ ¡Mensaje enviado correctamente!
              </div>
            )}

            {estado === "error" && (
              <div className="alert alert-danger py-1 mt-2 mb-0 text-center" style={{ fontSize: "0.78rem" }}>
                ❌ Error al enviar. Intenta de nuevo.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
