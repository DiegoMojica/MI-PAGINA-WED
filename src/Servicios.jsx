import { createElement } from "react";
import { ArrowRight, BellRing, Boxes, Check, MessageCircle, ShoppingCart } from "lucide-react";
import { servicios } from "./datos";

const cobol = `INVENTARIO      INV030
----------------------
CODIGO  DESCRIPCION
P-001   ARROZ    48
P-002   ACEITE   12
P-004   AZUCAR    6

F1=AYUDA    F3=SALIR
OPCION: _`;
const productos = [["Arroz 500 g", 48], ["Aceite 1 L", 12], ["Azúcar 1 kg", 6]];
const flujo = [[ShoppingCart, "Se vende un producto"], [Boxes, "Baja el inventario"], [BellRing, "Queda poco: se genera la alerta"], [MessageCircle, "Llega el aviso por WhatsApp"]];
const charla = [["Hola, ¿tienen habitación para dos el sábado?", 1], ["Sí, la 203 está libre. ¿Quieres que la reserve?"], ["Sí, por favor", 1], ["Listo. Recepción te confirma en un momento."]];

/* Una escena por servicio: se ve el resultado, no un ícono */
const escenas = {
  sistema: <div className="marco marco-pc"><img src="/images/sistemas/hotel.webp" alt="Sistema para hoteles en un computador" width="1440" height="900" loading="lazy" decoding="async" /></div>,
  web: <div className="marco marco-web"><img src="/images/projects/ecografias-pc.webp" alt="Página web de Ecografías del Llano" width="1280" height="2060" loading="lazy" decoding="async" /></div>,
  app: <><div className="celu celu-atras"><img src="/images/sistemas/parqueadero-cel.webp" alt="" width="780" height="1000" loading="lazy" decoding="async" /></div><div className="celu"><img src="/images/sistemas/tienda-cel.webp" alt="Sistema para tiendas en un celular" width="780" height="1000" loading="lazy" decoding="async" /></div></>,
  migra: (
    <div className="migra" role="img" aria-label="Un inventario en COBOL se convierte en una aplicación web">
      <pre>{cobol}</pre>
      <div className="migra-web"><div><b>Inventario</b><span>3 productos</span>{productos.map(([n, c]) => <p key={n}>{n}<i style={{ "--c": `${c * 2}%` }} data-poco={c < 10 || undefined} /><b>{c}</b></p>)}</div></div>
      <span className="migra-linea" />
    </div>
  ),
  flujo: <ol className="flujo">{flujo.map(([icono, t], i) => <li key={t} style={{ "--i": i }}><span>{createElement(icono, { size: 26, "aria-hidden": true })}</span>{t}</li>)}</ol>,
  charla: <div className="charla" role="img" aria-label="Ejemplo de un asistente que atiende una reserva">{charla.map(([t, c], i) => <p key={t} className={c ? "cliente" : ""} style={{ "--i": i }}>{t}</p>)}</div>,
};

export default function Servicios({ onCotizar }) {
  return (
    <ul className="servicios">
      {servicios.map((s) => (
        <li key={s.nombre} className={`servicio servicio-${s.escena}`}>
          <div className="servicio-texto">
            <h3>{s.nombre}</h3>
            <p>{s.texto}</p>
            <ul>{s.incluye.map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>
            <button type="button" onClick={() => onCotizar(s.nombre)} aria-label={`Cotizar ${s.nombre}`}>Cotizar <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
          <div className="escena">{escenas[s.escena]}</div>
        </li>
      ))}
    </ul>
  );
}
