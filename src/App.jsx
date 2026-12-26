import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Menu, Plus, X } from "lucide-react";
import Contacto from "./Contacto";
import Pruebas from "./Pruebas";
import Vitrina from "./Vitrina";
import { CORREO, GITHUB, LINKEDIN, PORTAFOLIO, WHATSAPP, enlaceWhatsapp, garantias, pasos, preguntas, secciones, servicios, tecnologias } from "./datos";

/* Versión simple del logo (barras que suben y flecha) para que se lea en tamaño pequeño */
function Marca() {
  return (
    <a href="#inicio" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
      <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
        <path d="M4 28h7v9H4zM14 23h7v14h-7zM24 17h7v20h-7z" fill="currentColor" />
        <path d="M2 23C14 21 23 15 31 6" fill="none" stroke="#ff9d2e" strokeWidth="4" /><path d="M24 4l12-3-2 12z" fill="#ff9d2e" />
      </svg>
      Escalvia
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
      <header className="sticky top-0 z-50 bg-marino text-white">
        <div className="ancho flex h-[72px] items-center justify-between">
          <Marca />
          <nav aria-label="Principal" className={`${menu ? "grid" : "hidden"} absolute inset-x-0 top-[72px] gap-1 bg-marino px-5 pb-6 lg:static lg:flex lg:items-center lg:gap-8 lg:p-0`}>
            {secciones.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="enlace py-3 text-lg lg:py-1 lg:text-[17px]">{t}</a>)}
            <a href="#contacto" onClick={() => setMenu(false)} className="boton boton-llama mt-2 lg:mt-0">Cotizar</a>
          </nav>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? "Cerrar menú" : "Abrir menú"} className="grid h-11 w-11 place-items-center lg:hidden">{menu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="contenido">
        <section id="inicio" className="portada text-white">
          <div className="ancho pb-14 pt-14 lg:pb-20 lg:pt-24">
            <h1 className="entra max-w-[19ch] text-balance text-[clamp(2.5rem,6.2vw,5.6rem)] font-bold leading-[1] tracking-[-.035em]">Software a la medida para negocios que crecen</h1>
            <div className="entra entra-2 mt-8 flex flex-wrap items-end justify-between gap-8">
              <p className="max-w-[52ch] text-xl leading-relaxed text-white/85">Diseñamos y construimos los sistemas, las páginas web y las aplicaciones con las que tu empresa vende, atiende y lleva el control.</p>
              <div className="flex flex-wrap gap-3">
                <a href="#contacto" className="boton boton-llama">Cotizar mi proyecto <ArrowRight size={20} aria-hidden="true" /></a>
                <a href={enlaceWhatsapp()} {...fuera} className="boton boton-claro">Escribir por WhatsApp</a>
              </div>
            </div>
          </div>
          <Vitrina />
        </section>

        <section id="servicios" className="ancho py-18 lg:py-36">
          <h2 className="titulo">Qué construimos</h2>
          <ul className="mt-12 border-t-2 border-tinta">
            {servicios.map((s) => (
              <li key={s.nombre} className="servicio">
                <h3 className="text-2xl font-semibold leading-tight tracking-tight lg:text-[28px]">{s.nombre}</h3>
                <p className="text-lg leading-relaxed text-apagado">{s.texto}</p>
                <ul className="text-[17px]">{s.incluye.map((x) => <li key={x} className="py-0.5">{x}</li>)}</ul>
                <button type="button" onClick={() => cotizar(s.nombre)} aria-label={`Cotizar ${s.nombre}`} className="flecha"><ArrowRight aria-hidden="true" /></button>
              </li>
            ))}
          </ul>
        </section>

        <section id="proyectos" className="overflow-clip bg-hielo py-18 lg:py-36">
          <div className="ancho grid items-center gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div>
              <h2 className="titulo">Ecografías del Llano</h2>
              <p className="mt-6 text-xl leading-relaxed text-apagado">Este centro de imágenes médicas de Villavicencio necesitaba una presencia clara para sus pacientes. Hicimos una página que explica cada examen, muestra cómo prepararse y lleva al portal de resultados.</p>
              <blockquote className="mt-8 border-t-2 border-azul pt-6">
                <p className="text-[22px] font-medium leading-snug">“Escalvia entendió exactamente lo que necesitábamos y entregó una web clara, profesional y fácil de usar. Lo recomendamos totalmente para proyectos digitales serios.”</p>
                <footer className="mt-3 text-apagado">Ecografías del Llano, cliente de Escalvia</footer>
              </blockquote>
              <a href="https://www.ecografiasdelllano.com/" {...fuera} className="boton boton-azul mt-8">Visitar la página <ArrowUpRight size={20} aria-hidden="true" /></a>
            </div>
            <div className="equipos">
              <div className="ventana"><img src="/images/projects/ecografias-pc.webp" alt="Página de Ecografías del Llano en un computador" width="1280" height="2060" loading="lazy" /></div>
              <div className="ventana ventana-cel"><img src="/images/projects/ecografias-cel.webp" alt="La misma página en un celular" width="390" height="2480" loading="lazy" /></div>
            </div>
          </div>
        </section>

        <section id="calidad" className="bg-marino py-18 text-white lg:py-36">
          <div className="ancho grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <h2 className="titulo">Lo que no se ve también se revisa</h2>
              <dl className="mt-10 grid gap-7">
                {garantias.map(([t, d]) => <div key={t}><dt className="text-xl font-semibold">{t}</dt><dd className="mt-1 max-w-[46ch] text-lg leading-relaxed text-white/80">{d}</dd></div>)}
              </dl>
            </div>
            <div className="min-w-0 self-center">
              <Pruebas />
              <p className="mt-4 text-white/75">Pruebas reales de nuestros cuatro sistemas de demostración.</p>
            </div>
          </div>
        </section>

        <section id="proceso" className="ancho overflow-clip py-18 lg:py-36">
          <h2 className="titulo max-w-[16ch]">Sabes qué sigue en cada paso</h2>
          <ol className="escalera">
            {pasos.map(([t, d], i) => <li key={t} style={{ "--i": i }}><div className="peldano"><b>{i + 1}</b></div><h3 className="mt-5 text-2xl font-semibold">{t}</h3><p className="mt-1 text-lg leading-relaxed text-apagado">{d}</p></li>)}
          </ol>
        </section>

        <section id="empresa" className="bg-hielo py-18 lg:py-36">
          <div className="ancho grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <img src="/images/diego-mojica.webp" alt="Diego Mojica" width="640" height="640" loading="lazy" className="w-full max-w-[420px] rounded-lg" />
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
              <dl className="mt-12 border-t-2 border-tinta">
                {tecnologias.map(([t, d]) => <div key={t} className="grid gap-x-6 border-b border-linea py-3.5 text-lg sm:grid-cols-[200px_1fr]"><dt className="text-apagado">{t}</dt><dd className="font-semibold">{d}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section id="preguntas" className="ancho grid gap-10 py-18 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:py-36">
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

        <section id="contacto" className="bg-marino py-18 text-white lg:py-32">
          <div className="ancho grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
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

      <footer className="bg-[#04122e] py-12 text-white">
        <div className="ancho flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <Marca />
          <nav aria-label="Enlaces" className="flex flex-wrap gap-x-8 gap-y-2">
            <a href={PORTAFOLIO} {...fuera} className="enlace">Portafolio</a><a href={LINKEDIN} {...fuera} className="enlace">LinkedIn</a><a href={GITHUB} {...fuera} className="enlace">GitHub</a>
          </nav>
          <p className="text-white/75">© {new Date().getFullYear()} Escalvia, Villavicencio, Colombia</p>
        </div>
      </footer>
    </>
  );
}
