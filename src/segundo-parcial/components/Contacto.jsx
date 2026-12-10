
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contacto() {
  const form = useRef();
  const [estado, setEstado] = useState(null); // "ok" | "error" | "enviando"

  const enviarCorreo = (e) => {
    e.preventDefault();
    setEstado("enviando");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      )
      .then(() => {
        setEstado("ok");
        form.current.reset();
      })
      .catch(() => setEstado("error"));
  };

  return (
    <section id="contacto" className="seccion">
      <div className="container">
        <h2 className="titulo-seccion">Contacto</h2>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card tarjeta shadow-sm">
              <div className="card-body p-4">
                <form ref={form} onSubmit={enviarCorreo}>
                  <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input type="text" name="from_name" className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Correo electrónico</label>
                    <input type="email" name="reply_to" className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Mensaje</label>
                    <textarea name="message" rows="4" className="form-control" required />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                    disabled={estado === "enviando"}
                  >
                    {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
                  </button>
                </form>

                {estado === "ok" && (
                  <div className="alert alert-success mt-3 mb-0">
                    ✅ ¡Mensaje enviado correctamente!
                  </div>
                )}
                {estado === "error" && (
                  <div className="alert alert-danger mt-3 mb-0">
                    ❌ No se pudo enviar el mensaje. Intenta de nuevo.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacto;