import { useRef, useState } from "react";
import { Send } from "lucide-react";
import { CORREO, enlaceWhatsapp, servicios } from "./datos";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s()-]{7,20}$/;
const MIN_SECONDS_ON_PAGE = 4;
const MIN_SECONDS_BETWEEN_SUBMITS = 20;
const MAX_MESSAGE_LENGTH = 1200;

const EMPTY_FORM = { nombre: "", correo: "", telefono: "", mensaje: "", website: "" };

function sanitizeInput(value) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

export default function Contacto({ servicio, onServicio }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formNotice, setFormNotice] = useState({ type: "", text: "" });
  const [formOpenedAt] = useState(() => Date.now());
  const lastSubmitAtRef = useRef(0);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const clean = {
      nombre: sanitizeInput(formData.nombre),
      correo: sanitizeInput(formData.correo).toLowerCase(),
      telefono: sanitizeInput(formData.telefono),
      servicio,
      mensaje: sanitizeInput(formData.mensaje),
    };
    if (clean.nombre.length < 3 || clean.nombre.length > 80) return { error: "Escribe tu nombre (entre 3 y 80 caracteres)." };
    if (!EMAIL_PATTERN.test(clean.correo)) return { error: "Escribe un correo válido para poder responderte." };
    if (clean.telefono && !PHONE_PATTERN.test(clean.telefono)) return { error: "El número de WhatsApp no parece válido." };
    if (clean.mensaje.length < 10 || clean.mensaje.length > MAX_MESSAGE_LENGTH)
      return { error: "Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres)." };
    return { clean };
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setFormNotice({ type: "", text: "" });
    const now = Date.now();

    // Honeypot: los bots rellenan este campo oculto.
    if (formData.website.trim() !== "") {
      setFormNotice({ type: "success", text: "¡Gracias! Recibimos tu mensaje." });
      return;
    }
    if (now - formOpenedAt < MIN_SECONDS_ON_PAGE * 1000) {
      setFormNotice({ type: "error", text: "Por seguridad, espera unos segundos y vuelve a enviar." });
      return;
    }
    if (now - lastSubmitAtRef.current < MIN_SECONDS_BETWEEN_SUBMITS * 1000) {
      setFormNotice({ type: "error", text: "Ya recibimos un mensaje tuyo. Espera un momento antes de enviar otro." });
      return;
    }

    const { clean, error } = validateForm();
    if (error) {
      setFormNotice({ type: "error", text: error });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("nombre", clean.nombre);
      payload.append("correo", clean.correo);
      payload.append("whatsapp", clean.telefono || "No indicado");
      payload.append("servicio", clean.servicio || "No indicado");
      payload.append("mensaje", clean.mensaje);
      payload.append("website", formData.website);
      // FormSubmit descarta el mensaje si _honey llega con texto: debe ir vacío cuando escribe una persona
      payload.append("_honey", formData.website);
      payload.append("_subject", `Nueva cotización Escalvia: ${clean.servicio || "consulta general"}`);
      payload.append("_replyto", clean.correo);
      payload.append("_template", "table");
      payload.append("_captcha", "true");

      const response = await fetch(`https://formsubmit.co/ajax/${CORREO}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });
      if (!response.ok) throw new Error("No se pudo enviar");

      lastSubmitAtRef.current = now;
      setFormData(EMPTY_FORM);
      onServicio("");
      setFormNotice({
        type: "success",
        text: "¡Gracias! Recibimos tu solicitud y te responderemos pronto con los siguientes pasos.",
      });
    } catch {
      setFormNotice({
        type: "error",
        text: "No pudimos enviar el mensaje. Escríbenos directamente por WhatsApp y te atendemos de inmediato.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sendFormByWhatsApp = () => {
    const parts = ["Hola Escalvia, quiero cotizar un proyecto."];
    const nombre = sanitizeInput(formData.nombre);
    const mensaje = sanitizeInput(formData.mensaje).slice(0, 600);
    if (nombre) parts.push(`Soy ${nombre}.`);
    if (servicio) parts.push(`Me interesa: ${servicio}.`);
    if (mensaje) parts.push(mensaje);
    window.open(enlaceWhatsapp(parts.join(" ")), "_blank", "noopener,noreferrer");
  };

  const campo = (name, label, extra) => (
    <label className="block font-medium">
      {label}
      <input name={name} value={formData[name]} onChange={handleFormChange} className="campo" {...extra} />
    </label>
  );

  return (
    <form onSubmit={handleFormSubmit} noValidate className="grid gap-5 rounded-lg bg-white p-6 text-tinta sm:p-9">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" value={formData.website} onChange={handleFormChange} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {campo("nombre", "Nombre o empresa", { autoComplete: "name", maxLength: 80, required: true })}
        {campo("correo", "Correo", { type: "email", autoComplete: "email", maxLength: 120, required: true })}
        {campo("telefono", "WhatsApp (opcional)", { type: "tel", autoComplete: "tel", maxLength: 20 })}
        <label className="block font-medium">
          Servicio
          <select name="servicio" value={servicio} onChange={(e) => onServicio(e.target.value)} className="campo">
            <option value="">Elige una opción</option>
            {[...servicios.map((s) => s.nombre), "Otro o no estoy seguro"].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <label className="block font-medium">
        ¿Qué necesita tu negocio?
        <textarea name="mensaje" value={formData.mensaje} onChange={handleFormChange} rows={5} maxLength={MAX_MESSAGE_LENGTH} required className="campo resize-y" />
      </label>
      {formNotice.text && <p role={formNotice.type === "error" ? "alert" : "status"} className={`rounded-md px-4 py-3 font-medium ${formNotice.type === "error" ? "bg-[#fdecea] text-[#9c1f17]" : "bg-[#e6f6ee] text-[#14623c]"}`}>{formNotice.text}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={isSubmitting} className="boton boton-azul disabled:opacity-60">{isSubmitting ? "Enviando" : "Enviar solicitud"} <Send size={18} aria-hidden="true" /></button>
        <button type="button" onClick={sendFormByWhatsApp} className="boton boton-linea">Enviar por WhatsApp</button>
      </div>
      <p className="text-[15px] text-apagado">Tus datos solo se usan para responder tu solicitud.</p>
    </form>
  );
}
