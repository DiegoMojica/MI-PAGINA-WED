import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Github, Linkedin, Menu, MessageCircle, Plus, X } from "lucide-react";
import Contacto from "./Contacto";
import Ascenso, { Cohete } from "./Ascenso";
import Servicios from "./Servicios";
import Vitrina from "./Vitrina";
import { CORREO, GITHUB, LINKEDIN, PORTAFOLIO, WHATSAPP, capas, enlaceWhatsapp, garantias, pasos, preguntas, secciones, sistemas } from "./datos";

/* Logo original: solo se le quitó el fondo blanco y se puso el nombre al lado */
function Marca() {
  return (
    <a href="#inicio" aria-label="Escalvia, inicio" className="marca">
      <img src="/images/escalvia-simbolo.webp" alt="" width="580" height="520" /><img src="/images/escalvia-nombre.webp" alt="Escalvia" width="666" height="100" />
    </a>
  );
}

const fuera = { target: "_blank", rel: "noreferrer" };

export default function App() {
  const [menu, setMenu] = useState(false);
  const [servicio, setServicio] = useState("");

  const cotizar = (nombre) => {
    setServicio(nombre);
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <a href="#contenido" className="saltar">Ir al contenido</a>
      <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_#d5e2f0]">
        <div className="ancho flex h-[76px] items-center justify-between">
          <Marca />
          <nav aria-label="Principal" className={`${menu ? "grid" : "hidden"} absolute inset-x-0 top-[76px] gap-1 bg-white px-5 pb-6 shadow-[0_24px_30px_-20px_#071f4540] lg:static lg:flex lg:items-center lg:gap-7 lg:p-0 lg:shadow-none`}>
            {secciones.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="enlace py-3 text-lg lg:py-1 lg:text-[17px]">{t}</a>)}
            <a href="#contacto" onClick={() => setMenu(false)} className="boton boton-azul mt-2 lg:mt-0">Cotizar</a>
          </nav>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? "Cerrar menú" : "Abrir menú"} className="grid h-11 w-11 place-items-center lg:hidden">{menu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="contenido">
        <section id="inicio" className="portada ancho">
          <div className="portada-texto">
            <h1>Creamos el software que hace crecer tu empresa</h1>
            <p>Sistemas a la medida, páginas web y aplicaciones para vender, atender y tener el control de tu negocio.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#contacto" className="boton boton-azul">Cotizar mi proyecto <ArrowRight size={20} aria-hidden="true" /></a>
              <a href={enlaceWhatsapp()} {...fuera} className="boton boton-linea"><MessageCircle size={20} aria-hidden="true" /> WhatsApp</a>
            </div>
          </div>
          <Ascenso />
          <ul className="portada-pie">
            {["tienda", "parqueadero", "restaurante", "hotel"].map((id) => { const s = sistemas.find((x) => x.id === id); return <li key={id}><a href={`${PORTAFOLIO}/demos/${id}/#demo`} {...fuera}><b>{s.nombre}</b> {s.sector}</a></li>; })}
          </ul>
        </section>

        <section id="servicios" className="bg-hielo">
          <div className="ancho seccion">
            <h2 className="titulo max-w-[18ch]">Lo que podemos hacer por tu empresa</h2>
            <Servicios onCotizar={cotizar} />
          </div>
        </section>

        <section id="clientes" className="cliente">
          <div className="ancho cliente-caja">
            <div className="cliente-texto">
              <h2 className="titulo">Ecografías del Llano, un cliente satisfecho</h2>
              <blockquote>
                <p>“Escalvia entendió exactamente lo que necesitábamos y entregó una web clara, profesional y fácil de usar. Lo recomendamos totalmente para proyectos digitales serios.”</p>
                <footer>Ecografías del Llano, centro de imágenes médicas en Villavicencio</footer>
              </blockquote>
              <ul>
                {["Cada examen explicado, con su preparación", "Acceso al portal de resultados", "Contacto directo por WhatsApp y teléfono"].map((x) => <li key={x}><Check size={22} aria-hidden="true" />{x}</li>)}
              </ul>
              <a href="https://www.ecografiasdelllano.com/" {...fuera} className="boton boton-blanco">Visitar su página <ArrowUpRight size={20} aria-hidden="true" /></a>
            </div>
            <div className="cliente-pantallas">
              <div className="marco marco-web"><img src="/images/projects/ecografias-pc.webp" alt="Página de Ecografías del Llano en un computador" width="1280" height="2060" loading="lazy" decoding="async" /></div>
              <div className="celu"><img src="/images/projects/ecografias-cel.webp" alt="La misma página en un celular" width="390" height="2480" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </section>

        <section id="sistemas" className="ancho seccion">
          <div className="mb-10 grid gap-x-16 gap-y-5 lg:mb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="titulo">Cuatro sistemas que puedes usar ahora mismo</h2>
            <p className="text-xl leading-relaxed text-apagado">Entras sin registro y con datos de ejemplo. Si uno se parece a tu negocio, lo adaptamos a tu forma de trabajar.</p>
          </div>
          <Vitrina />
        </section>

        <section id="ingenieria" className="bg-hielo">
          <div className="ancho seccion grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="titulo">Ingeniería en cada capa</h2>
              <dl className="mt-9 grid gap-7">
                {garantias.map(([t, d]) => <div key={t}><dt className="text-xl font-bold">{t}</dt><dd className="mt-1.5 max-w-[50ch] text-lg leading-relaxed text-apagado">{d}</dd></div>)}
              </dl>
            </div>
            <ol className="capas">
              {capas.map(([t, d], i) => <li key={t} style={{ "--i": i }}><span className="placa" aria-hidden="true" /><div><b>{t}</b>{d}</div></li>)}
            </ol>
          </div>
        </section>

        <section id="proceso" className="ancho seccion">
          <h2 className="titulo max-w-[18ch]">De la primera charla al lanzamiento</h2>
          <div className="ruta">
            <svg viewBox="0 0 1320 330" aria-hidden="true">
              <path d="M0 300C420 290 860 230 1240 60" fill="none" stroke="#cfe3f6" strokeWidth="10" strokeLinecap="round" />
              <path className="ruta-hecha" pathLength="1" d="M0 300C420 290 860 230 1240 60" fill="none" stroke="url(#arco)" strokeWidth="10" strokeLinecap="round" />
              {[[20, 299], [353, 278], [686, 231], [1019, 149]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="13" fill="#fff" stroke="#0a55b0" strokeWidth="7" />)}
              <g className="ruta-cohete"><g transform="rotate(90) scale(.62)"><Cohete /></g></g>
            </svg>
            <ol>{pasos.map(([t, d], i) => <li key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section id="empresa" className="bg-hielo">
          <div className="ancho seccion grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <img src="/images/diego-mojica.webp" alt="Diego Mojica" width="640" height="640" loading="lazy" decoding="async" className="w-full max-w-[420px] rounded-lg" />
              <p className="mt-5 text-2xl font-semibold">Diego Mojica</p>
              <p className="text-lg text-apagado">Fundador e ingeniero de software</p>
            </div>
            <div>
              <h2 className="titulo">Hablas con quien construye tu sistema</h2>
              <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-apagado">Diego es ingeniero de software de la Universidad Manuela Beltrán y lleva más de cuatro años en software empresarial: salud, contabilidad, nómina, costos e inventarios para hospitales y empresas. Fundó Escalvia en Villavicencio en 2026 y trabaja con negocios de toda Colombia.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={PORTAFOLIO} {...fuera} className="boton boton-azul">Ver su portafolio <ArrowUpRight size={20} aria-hidden="true" /></a>
                <a href={LINKEDIN} {...fuera} className="boton boton-linea"><Linkedin size={20} aria-hidden="true" /> LinkedIn</a>
                <a href={GITHUB} {...fuera} className="boton boton-linea"><Github size={20} aria-hidden="true" /> GitHub</a>
              </div>
            </div>
          </div>
        </section>

        <section id="preguntas" className="ancho seccion grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <h2 className="titulo">Preguntas frecuentes</h2>
          <div className="border-t-2 border-tinta">
            {preguntas.map(([q, a]) => (
              <details key={q} name="preguntas" className="group border-b border-linea">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold">{q}<Plus className="shrink-0 text-azul transition-transform group-open:rotate-45" aria-hidden="true" /></summary>
                <p className="max-w-[62ch] pb-6 text-lg leading-relaxed text-apagado">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contacto" className="fondo-azul text-white">
          <div className="ancho seccion grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="titulo">Cuéntanos qué quieres resolver</h2>
              <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-white/85">Te respondemos con una propuesta por escrito: solución, alcance, tiempos y valor.</p>
              <dl className="mt-10 grid gap-5 text-xl">
                <div><dt className="text-base text-white/75">WhatsApp</dt><dd><a href={enlaceWhatsapp()} {...fuera} className="enlace font-semibold">{WHATSAPP}</a></dd></div>
                <div><dt className="text-base text-white/75">Correo</dt><dd><a href={`mailto:${CORREO}`} className="enlace break-all font-semibold">{CORREO}</a></dd></div>
              </dl>
            </div>
            <Contacto servicio={servicio} onServicio={setServicio} />
          </div>
        </section>
      </main>

      <footer className="py-10">
        <div className="ancho flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <Marca />
          <nav aria-label="Enlaces" className="flex flex-wrap gap-x-8 gap-y-2">
            <a href={PORTAFOLIO} {...fuera} className="enlace">Portafolio</a><a href={LINKEDIN} {...fuera} className="enlace">LinkedIn</a><a href={GITHUB} {...fuera} className="enlace">GitHub</a>
          </nav>
          <p className="text-apagado">© {new Date().getFullYear()} Escalvia, Villavicencio, Colombia</p>
        </div>
      </footer>
    </>
  );
}
