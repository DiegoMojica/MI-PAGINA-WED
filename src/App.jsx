import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Bot,
  Briefcase,
  Car,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShoppingCart,
  Ticket,
  UtensilsCrossed,
  ChartNoAxesColumn,
  ChevronDown,
  CircleCheck,
  Clock,
  Cog,
  Github,
  Globe,
  LayoutPanelTop,
  Linkedin,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  Send,
  ShieldCheck,
  Target,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/* ───────────────────────── Datos de contacto ───────────────────────── */

const WHATSAPP_NUMBER = "573228441820";
const WHATSAPP_DISPLAY = "+57 322 844 1820";
const CONTACT_EMAIL = "diegomojica261@gmail.com";

function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const WHATSAPP_DEFAULT = whatsappLink("Hola Escalvia, quiero cotizar un proyecto.");

/* ───────────────────────── Contenido ───────────────────────── */

const navItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Demos", href: "#demos" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas", href: "#preguntas" },
];

const services = [
  {
    title: "Páginas web",
    description: "Sitios profesionales que generan confianza y convierten visitas en clientes.",
    icon: Globe,
    image: "/images/services/web-corporativa.webp",
    benefits: ["Diseño adaptado a móvil", "Carga rápida y segura", "SEO técnico base", "Botones de contacto y WhatsApp"],
  },
  {
    title: "Software a medida",
    description: "Sistemas internos para controlar tu operación, tus datos y tu equipo en un solo lugar.",
    icon: LayoutPanelTop,
    image: "/images/services/sistema-medida.webp",
    benefits: ["Paneles administrativos", "Control de procesos", "Roles y permisos", "Reportes"],
  },
  {
    title: "Aplicaciones móviles",
    description: "Apps para Android y multiplataforma conectadas a tu negocio.",
    icon: MonitorSmartphone,
    image: "/images/services/aplicaciones-moviles.webp",
    benefits: ["Android nativo", "Flutter y Dart", "Integración con APIs", "Publicación y soporte"],
  },
  {
    title: "Automatización",
    description: "Menos tareas manuales y menos errores: tus procesos trabajan solos.",
    icon: Cog,
    image: "/images/services/automatizacion-procesos.webp",
    benefits: ["Flujos automáticos", "Integraciones entre sistemas", "Alertas y reportes", "WhatsApp y correo"],
  },
  {
    title: "IA para negocios",
    description: "Asistentes inteligentes que atienden, clasifican y responden más rápido.",
    icon: Bot,
    image: "/images/services/ia-negocios.webp",
    benefits: ["Asistentes virtuales", "Filtro de clientes potenciales", "Respuestas automáticas", "Mejor experiencia"],
  },
];

const serviceOptions = [...services.map((s) => s.title), "Otro / no estoy seguro"];

const outcomes = [
  { title: "Más clientes", text: "Una presencia digital seria que convierte visitas en contactos.", icon: Target },
  { title: "Atención más rápida", text: "Respondes antes y mejor, incluso fuera de horario.", icon: Clock },
  { title: "Menos trabajo manual", text: "Automatizamos lo repetitivo para que tu equipo se enfoque en vender.", icon: Cog },
  { title: "Control de tu negocio", text: "Datos y procesos centralizados para decidir con información.", icon: ChartNoAxesColumn },
];

const processSteps = [
  { step: "1", title: "Conversamos", text: "Nos cuentas tu idea o problema. Entendemos tu negocio y tus prioridades." },
  { step: "2", title: "Propuesta clara", text: "Te enviamos alcance, tiempos y valor por escrito, sin compromiso." },
  { step: "3", title: "Desarrollo por etapas", text: "Construimos y te mostramos avances para validar en cada paso." },
  { step: "4", title: "Entrega y soporte", text: "Publicamos, hacemos ajustes y te acompañamos después de la entrega." },
];

const heroCapabilities = [
  { title: "Web comercial", text: "Captación y confianza.", icon: Globe },
  { title: "App móvil", text: "Android y Flutter.", icon: MonitorSmartphone },
  { title: "IA aplicada", text: "Respuestas más rápidas.", icon: Bot },
  { title: "Sistemas internos", text: "Control y trazabilidad.", icon: LayoutPanelTop },
];

const PORTFOLIO_URL = "https://diegomojica.pages.dev";

const demos = [
  {
    name: "Inventario Pro",
    sector: "Tiendas",
    tagline: "Tu tienda bajo control, sin hojas de cálculo.",
    icon: ShoppingCart,
    features: ["Punto de venta táctil", "Alertas cuando algo se agota", "Facturas con IVA listas para imprimir", "Ganancia real por producto"],
    tech: "Vue 3 · Node.js · MongoDB",
    href: `${PORTFOLIO_URL}/demos/tienda/#demo`,
    accent: "from-[#2563eb] to-[#1e3a8a]",
  },
  {
    name: "Sazón POS",
    sector: "Restaurantes",
    tagline: "Del pedido a la cocina en un toque.",
    icon: UtensilsCrossed,
    features: ["Mesas libres, ocupadas y por cobrar", "Comandas a la pantalla de cocina", "Cobro con propina, Nequi o tarjeta", "Pensado para tableta"],
    tech: "Vue 3 · Chart.js · diseño táctil",
    href: `${PORTFOLIO_URL}/demos/restaurante/#demo`,
    accent: "from-[#ea580c] to-[#9a3412]",
  },
  {
    name: "HotelDesk",
    sector: "Hoteles",
    tagline: "Cada huésped, bien recibido.",
    icon: BedDouble,
    features: ["Calendario que impide reservas dobles", "Llegadas y salidas del día", "Check-in, check-out y limpieza", "Ocupación e ingresos del mes"],
    tech: "Vue 3 · Chart.js",
    href: `${PORTFOLIO_URL}/demos/hotel/#demo`,
    accent: "from-[#0d9488] to-[#115e59]",
  },
  {
    name: "PKC·001",
    sector: "Parqueaderos",
    tagline: "Entra, cobra y sale en segundos.",
    icon: Car,
    features: ["Placas de carro y moto validadas", "Cobro por minuto con tope diario", "Cupos en tiempo real y mensualidades", "Cierre de caja exportable"],
    tech: "Vue 3 · pruebas automáticas",
    href: `${PORTFOLIO_URL}/demos/parqueadero/#demo`,
    accent: "from-[#7c3aed] to-[#4c1d95]",
  },
];

const experienceHighlights = [
  "Módulos de salud, contabilidad, nómina, costos e inventarios usados por hospitales y empresas de la región.",
  "Modernización de sistemas antiguos en COBOL a aplicaciones web y de escritorio modernas.",
  "APIs e integraciones entre sistemas internos y de terceros.",
  "Soluciones de ventanilla única para empresas de servicios públicos.",
  "Atención directa a clientes: levantamiento de requerimientos y capacitación de usuarios.",
];

const techStack = [
  "Vue.js",
  "React",
  "Node.js",
  "Express",
  ".NET / C#",
  "Electron",
  "Quasar",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Flutter",
  "Socket.IO",
  "COBOL (modernización)",
];

const testimonial = {
  quote:
    "Escalvia entendió exactamente lo que necesitábamos y entregó una web clara, profesional y fácil de usar. Lo recomendamos totalmente para proyectos digitales serios.",
  author: "Ecografías del Llano",
  role: "Cliente Escalvia · Sitio en producción",
};

const faqs = [
  {
    q: "¿Cuánto cuesta un proyecto?",
    a: "Depende del alcance. Después de una primera conversación te enviamos una propuesta por escrito con lo que incluye, los tiempos y el valor, sin compromiso.",
  },
  {
    q: "¿Cuánto tiempo toma?",
    a: "Lo definimos en la propuesta según el tamaño del proyecto. Trabajamos por etapas, así que ves avances desde el inicio.",
  },
  {
    q: "¿Necesito saber de tecnología?",
    a: "No. Tú nos cuentas qué necesita tu negocio y nosotros te recomendamos la solución, explicada en lenguaje sencillo.",
  },
  {
    q: "¿Qué pasa después de la entrega?",
    a: "Hacemos ajustes posteriores a la entrega y podemos acompañarte con soporte y mejoras continuas para que tu solución siga creciendo contigo.",
  },
  {
    q: "¿Trabajan con empresas de otras ciudades?",
    a: "Sí. Trabajamos de forma remota con negocios de toda Colombia, por videollamada, WhatsApp y correo.",
  },
];

const contactChannels = [
  {
    label: "WhatsApp",
    value: WHATSAPP_DISPLAY,
    hint: "La forma más rápida de hablar con nosotros",
    href: WHATSAPP_DEFAULT,
    icon: MessageCircle,
  },
  { label: "Correo", value: CONTACT_EMAIL, hint: "Para enviar documentos o detalles", href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
  {
    label: "LinkedIn",
    value: "IngDiegoMojica",
    hint: "Conoce al fundador",
    href: "https://www.linkedin.com/in/IngDiegoMojica",
    icon: Linkedin,
  },
];

/* ───────────────────────── Formulario ───────────────────────── */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s()-]{7,20}$/;
const MIN_SECONDS_ON_PAGE = 4;
const MIN_SECONDS_BETWEEN_SUBMITS = 20;
const MAX_MESSAGE_LENGTH = 1200;

const EMPTY_FORM = { nombre: "", correo: "", telefono: "", servicio: "", mensaje: "", website: "" };

function sanitizeInput(value) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

const inputClass =
  "mt-1 w-full rounded-xl border border-[#c9d7ef] bg-white px-3 py-3 text-[15px] outline-none transition focus:border-[#79a2ff] focus:ring-2 focus:ring-[rgba(29,78,216,0.2)]";

function SectionTitle({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`reveal mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-2 text-xs font-bold uppercase tracking-[0.08em] ${light ? "text-[#9cb8ff]" : "text-[var(--primary)]"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold leading-tight md:text-[2.6rem] ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-3 text-[1.05rem] ${light ? "text-white/80" : "text-[var(--muted-foreground)]"}`}>{text}</p>}
    </div>
  );
}

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01C2.63 6.9 6.86 2.68 12.06 2.68c2.52 0 4.88.98 6.66 2.77a9.35 9.35 0 0 1 2.76 6.66c0 5.2-4.23 9.42-9.43 9.42m8.02-17.44A11.25 11.25 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.66L.62 23.25l5.64-1.48a11.3 11.3 0 0 0 5.79 1.47h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01" />
    </svg>
  );
}

/* ───────────────────────── App ───────────────────────── */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroCodeError, setHeroCodeError] = useState(false);
  const [projectImageError, setProjectImageError] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formNotice, setFormNotice] = useState({ type: "", text: "" });
  const formOpenedAtRef = useRef(Date.now());
  const lastSubmitAtRef = useRef(0);
  const nameInputRef = useRef(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  const quoteService = (serviceTitle) => {
    setFormData((prev) => ({ ...prev, servicio: serviceTitle }));
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 600);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const clean = {
      nombre: sanitizeInput(formData.nombre),
      correo: sanitizeInput(formData.correo).toLowerCase(),
      telefono: sanitizeInput(formData.telefono),
      servicio: sanitizeInput(formData.servicio),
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
    if (now - formOpenedAtRef.current < MIN_SECONDS_ON_PAGE * 1000) {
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
      payload.append("_honey", "website");
      payload.append("_subject", `Nueva cotización Escalvia: ${clean.servicio || "consulta general"}`);
      payload.append("_replyto", clean.correo);
      payload.append("_template", "table");
      payload.append("_captcha", "true");

      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });
      if (!response.ok) throw new Error("No se pudo enviar");

      lastSubmitAtRef.current = now;
      setFormData(EMPTY_FORM);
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
    const servicio = sanitizeInput(formData.servicio);
    const mensaje = sanitizeInput(formData.mensaje).slice(0, 600);
    if (nombre) parts.push(`Soy ${nombre}.`);
    if (servicio) parts.push(`Me interesa: ${servicio}.`);
    if (mensaje) parts.push(mensaje);
    window.open(whatsappLink(parts.join(" ")), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] text-[var(--foreground)]">
      <div className="pointer-events-none fixed -top-30 -right-16 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.22),rgba(29,78,216,0))]" />
      <div className="pointer-events-none fixed -bottom-30 -left-16 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(106,164,255,0.18),rgba(106,164,255,0))]" />

      {/* ───────── Encabezado ───────── */}
      <header className="sticky top-0 z-50 border-b border-[rgba(216,227,245,0.8)] bg-[rgba(255,255,255,0.92)] backdrop-blur">
        <div className="mx-auto flex min-h-[72px] w-[min(1180px,92%)] items-center justify-between gap-4">
          <a href="#inicio" className="inline-flex items-center" onClick={scrollToTop} aria-label="Ir al inicio de Escalvia">
            <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-[17px] bg-[linear-gradient(160deg,#2f62e8,#2b57cc)] shadow-[0_6px_14px_rgba(20,61,170,0.2)] ring-1 ring-[#87a7ff]">
              <span className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[13px] bg-white">
                <img src="/logo-escalvia.webp" alt="Escalvia" width="256" height="256" loading="eager" decoding="async" className="h-9 w-9 rounded-md object-contain" />
              </span>
            </span>
            <span className="ml-3 leading-tight">
              <span className="block text-[24px] font-extrabold leading-none text-[#1b3560] sm:text-[26px]">Escalvia</span>
              <span className="mt-1 hidden text-[10px] font-bold tracking-[0.08em] text-[#4b6187] sm:block lg:hidden xl:block">SOFTWARE PARA ESCALAR NEGOCIOS</span>
            </span>
          </a>

          <nav
            aria-label="Principal"
            className={`absolute left-[4%] top-[76px] w-[92%] rounded-2xl border border-[var(--border)] bg-white p-3 shadow-[0_14px_28px_rgba(12,34,74,0.12)] lg:static lg:flex lg:w-auto lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${menuOpen ? "block" : "hidden lg:flex"}`}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block whitespace-nowrap rounded-lg px-3 py-2 font-semibold text-[#2a3d61] transition hover:bg-[#f2f6ff] hover:text-[var(--primary)] lg:px-2.5 xl:px-3"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button size="sm" className="mt-2 w-full lg:mt-0 lg:ml-2 lg:w-auto" asChild>
              <a href="#contacto" onClick={() => setMenuOpen(false)}>
                Cotizar proyecto
              </a>
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <main>
        {/* ───────── Portada ───────── */}
        <section id="inicio" className="relative z-10 pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="mx-auto grid w-[min(1180px,92%)] gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="reveal">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#bcd0ff] bg-[#eef4ff] px-3 py-1.5">
                <ShieldCheck size={14} className="text-[var(--primary)]" />
                <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--primary)]">Desarrollo de software en Colombia</p>
              </div>
              <h1 className="max-w-3xl text-[2.3rem] leading-[1.08] font-extrabold md:text-[3.6rem]">
                Software, páginas web y apps que hacen <span className="text-[var(--primary)]">crecer tu negocio</span>.
              </h1>
              <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-[var(--muted-foreground)]">
                En Escalvia diseñamos y construimos la tecnología que tu empresa necesita para vender más, atender mejor y
                trabajar con orden: sitios web, sistemas a medida, apps móviles, automatización e IA.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <a href="#contacto">
                    Cotizar mi proyecto <ArrowRight size={18} />
                  </a>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <a href={WHATSAPP_DEFAULT} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={18} /> Escribir por WhatsApp
                  </a>
                </Button>
              </div>
              <ul className="mt-7 grid gap-2 text-sm font-semibold text-[#354b73] sm:grid-cols-3">
                {["Propuesta clara por escrito", "Soluciones a la medida", "Soporte después de entregar"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CircleCheck size={17} className="shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal relative lg:pl-2">
              <div className="glow-pulse absolute -inset-2 rounded-[30px] bg-[linear-gradient(135deg,rgba(40,93,255,0.35),rgba(8,38,118,0.2))] blur-xl" />
              <div className="relative overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_15%_10%,#2e65f0_0%,#1644bf_60%,#143790_100%)] p-4 shadow-[0_20px_42px_rgba(14,35,84,0.24)] md:p-5">
                <div className="grid gap-3">
                  <Card className="overflow-hidden border-white/25 bg-white/95">
                    <CardContent className="p-3">
                      <div className="relative overflow-hidden rounded-xl">
                        {!heroCodeError ? (
                          <img
                            src="/images/profile/codigo.webp"
                            alt="Equipo desarrollando software"
                            width="1280"
                            height="720"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            className="h-[210px] w-full object-cover md:h-[230px]"
                            onError={() => setHeroCodeError(true)}
                          />
                        ) : (
                          <div className="h-[210px] w-full bg-[linear-gradient(145deg,#dbe7ff,#b8cdfb)] md:h-[230px]" />
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(8,30,90,0.05),rgba(8,30,90,0.78))] p-3 text-white">
                          <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#d8e5ff]">Lo que construimos</p>
                          <p className="mt-1 text-sm font-extrabold">Web, apps, sistemas, automatización e IA</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <div className="grid grid-cols-2 gap-3">
                    {heroCapabilities.map((item) => (
                      <Card key={item.title} className="border-white/25 bg-white/95">
                        <CardContent className="p-3">
                          <div className="flex items-start gap-2.5">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-[var(--primary)]">
                              <item.icon size={15} />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold text-[#1e355e]">{item.title}</p>
                              <p className="mt-0.5 text-xs text-[#4f6285] sm:text-sm">{item.text}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Resultados para el negocio ───────── */}
        <section className="relative z-10 bg-[linear-gradient(145deg,#0f2f84,#09215f)] py-16 md:py-20">
          <div className="mx-auto w-[min(1180px,92%)]">
            <SectionTitle
              light
              eyebrow="Por qué Escalvia"
              title="Tecnología pensada para resultados, no solo para verse bien"
              text="Cada proyecto empieza por una pregunta: ¿cómo va a ayudar esto a tu negocio?"
            />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {outcomes.map((item) => (
                <Card key={item.title} className="reveal bg-white">
                  <CardHeader>
                    <div className="mb-1 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[var(--primary)]">
                      <item.icon size={20} />
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription className="leading-6">{item.text}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Servicios ───────── */}
        <section id="servicios" className="relative z-10 scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto w-[min(1280px,94%)]">
            <SectionTitle
              eyebrow="Servicios"
              title="¿Qué necesita tu negocio?"
              text="Elige el servicio que te interesa y te preparamos una propuesta a tu medida."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="reveal flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(12,34,74,0.12)]"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-[linear-gradient(145deg,#dfe9ff,#c2d7ff)]">
                    <img
                      src={service.image}
                      alt={service.title}
                      width="640"
                      height="360"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="mb-1 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3ff] text-[var(--primary)]">
                      <service.icon size={18} />
                    </div>
                    <CardTitle className="leading-snug">{service.title}</CardTitle>
                    <CardDescription className="leading-6">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex flex-col gap-4 pt-0">
                    <ul className="space-y-1.5 text-sm text-[#344f7d]">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2">
                          <CircleCheck size={15} className="shrink-0 text-[var(--primary)]" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Button variant="secondary" size="sm" className="w-full" onClick={() => quoteService(service.title)}>
                      Cotizar {service.title.toLowerCase()} <ArrowRight size={16} />
                    </Button>
                  </CardContent>
                </Card>
              ))}

              <Card className="reveal flex h-full flex-col justify-center border-dashed border-[#9db8f5] bg-[#f4f8ff] p-6 text-center">
                <Rocket size={30} className="mx-auto text-[var(--primary)]" />
                <p className="mt-3 text-xl font-extrabold">¿Tienes otra idea?</p>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  Si tu necesidad no está en la lista, cuéntanos. Te decimos con honestidad si podemos ayudarte y cómo.
                </p>
                <Button className="mx-auto mt-5" onClick={() => quoteService("Otro / no estoy seguro")}>
                  Cuéntanos tu idea
                </Button>
              </Card>
            </div>
          </div>
        </section>

        {/* ───────── Demos en vivo ───────── */}
        <section id="demos" className="relative z-10 scroll-mt-20 bg-[linear-gradient(160deg,#0b1f55,#0f2f84)] py-20 md:py-24">
          <div className="mx-auto w-[min(1180px,92%)]">
            <SectionTitle
              light
              eyebrow="Portafolio · Demos en vivo"
              title="Pruébalo antes de comprarlo"
              text="Sistemas listos para negocios reales. Ábrelos y úsalos desde tu celular o computador: así funcionaría en tu empresa, adaptado a tu medida."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {demos.map((demo) => (
                <Card key={demo.name} className="reveal flex h-full flex-col overflow-hidden border-0 bg-white">
                  <div className={`flex items-center gap-4 bg-gradient-to-br ${demo.accent} p-5 text-white`}>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30">
                      <demo.icon size={28} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-white/80">{demo.sector}</p>
                      <h3 className="text-2xl font-extrabold leading-tight">{demo.name}</h3>
                      <p className="text-sm text-white/90">{demo.tagline}</p>
                    </div>
                  </div>
                  <CardContent className="flex flex-1 flex-col gap-4 p-5">
                    <ul className="grid gap-1.5 text-sm text-[#344f7d] sm:grid-cols-2">
                      {demo.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CircleCheck size={15} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs font-semibold text-[var(--muted-foreground)]">{demo.tech}</p>
                    <div className="mt-auto flex flex-col gap-2 sm:flex-row">
                      <Button className="w-full sm:flex-1" asChild>
                        <a href={demo.href} target="_blank" rel="noreferrer">
                          Abrir demo <ExternalLink size={16} />
                        </a>
                      </Button>
                      <Button variant="secondary" className="w-full sm:flex-1" onClick={() => quoteService("Software a medida")}>
                        Quiero uno así
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="reveal mt-5 border-0 bg-white/8 text-white ring-1 ring-white/15">
              <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/12 text-white">
                  <Ticket size={24} />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#9cb8ff]">Proyecto de grado</p>
                  <p className="text-lg font-extrabold">Sistema de tickets de soporte con inteligencia artificial</p>
                  <p className="mt-1 text-sm text-white/80">
                    Soporte multiempresa con 4 roles, tiempos de respuesta (SLA), notificaciones en tiempo real, reportes PDF y un
                    chatbot con IA que crea tickets solo. React · Node.js · MongoDB · Socket.IO
                  </p>
                </div>
                <Button variant="secondary" className="shrink-0" asChild>
                  <a href="https://github.com/DiegoMojica/PROYECTO-DE-GRADO" target="_blank" rel="noreferrer">
                    Ver código <Github size={16} />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <div className="reveal mt-8 text-center">
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-bold text-[#bcd0ff] underline-offset-4 hover:text-white hover:underline"
              >
                Ver portafolio completo <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* ───────── Cómo trabajamos ───────── */}
        <section id="proceso" className="relative z-10 scroll-mt-20 bg-[var(--muted)] py-20 md:py-24">
          <div className="mx-auto w-[min(1180px,92%)]">
            <SectionTitle
              eyebrow="Cómo trabajamos"
              title="Un proceso simple, sin sorpresas"
              text="Sabrás qué se va a hacer, cuándo y cuánto cuesta antes de empezar."
            />
            <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((item) => (
                <li key={item.step} className="reveal">
                  <Card className="h-full">
                    <CardHeader>
                      <div className="mb-1 grid h-10 w-10 place-items-center rounded-full bg-[var(--primary)] font-extrabold text-white">
                        {item.step}
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription className="leading-6">{item.text}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Proyecto real + reseña ───────── */}
        <section id="proyectos" className="relative z-10 scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto w-[min(1180px,92%)]">
            <SectionTitle eyebrow="Proyectos" title="Resultados reales para clientes reales" />

            <Card className="reveal overflow-hidden">
              <div className="grid lg:grid-cols-[0.48fr_0.52fr]">
                <div className="relative min-h-[260px] overflow-hidden bg-[linear-gradient(135deg,#2457df,#0b2f83)]">
                  {!projectImageError && (
                    <img
                      src="/images/projects/ecografias-home.webp"
                      alt="Sitio web de Ecografías del Llano"
                      width="1280"
                      height="720"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-90"
                      onError={() => setProjectImageError(true)}
                    />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,26,73,0.15),rgba(9,26,73,0.7))]" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#dbe7ff]">Sitio web corporativo · Salud</p>
                    <h3 className="mt-2 text-2xl font-extrabold">Ecografías del Llano</h3>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-sm font-bold text-[var(--primary)]">El reto</p>
                  <p className="mt-1 text-[var(--muted-foreground)]">
                    Un centro médico que necesitaba una presencia profesional, clara y fácil de usar para sus pacientes.
                  </p>
                  <p className="mt-4 text-sm font-bold text-[var(--primary)]">Lo que hicimos</p>
                  <p className="mt-1 text-[var(--muted-foreground)]">
                    Diseño y desarrollo de un sitio web moderno y adaptado a móvil, con sus servicios bien organizados y canales
                    de contacto visibles.
                  </p>

                  <figure className="mt-6 rounded-2xl border border-[#cfdcf7] bg-[#f5f9ff] p-5">
                    <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.05em] text-[var(--primary)]">
                      <ShieldCheck size={14} /> Reseña del cliente
                    </div>
                    <blockquote className="text-[15px] font-semibold leading-7 text-[#26406d]">“{testimonial.quote}”</blockquote>
                    <figcaption className="mt-3 text-sm">
                      <span className="font-extrabold text-[var(--primary)]">{testimonial.author}</span>
                      <span className="text-[var(--muted-foreground)]"> · {testimonial.role}</span>
                    </figcaption>
                  </figure>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild>
                      <a href="https://www.ecografiasdelllano.com/" target="_blank" rel="noreferrer">
                        Ver sitio en vivo
                      </a>
                    </Button>
                    <Button variant="secondary" onClick={() => quoteService("Páginas web")}>
                      Quiero algo similar
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* ───────── Nosotros ───────── */}
        <section id="nosotros" className="relative z-10 scroll-mt-20 bg-[var(--muted)] py-20 md:py-24">
          <div className="mx-auto grid w-[min(1180px,92%)] gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div className="reveal rounded-[24px] bg-[linear-gradient(170deg,#0d388f,#1751ce)] p-7 text-white shadow-[0_18px_46px_rgba(10,28,58,0.16)]">
              <div className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/35">
                <img src="/logo-escalvia.webp" alt="Logo Escalvia" width="256" height="256" loading="lazy" decoding="async" className="h-18 w-18 rounded-2xl object-cover" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold">Diego Mojica</h3>
              <p className="mt-1 text-white/90">Fundador de Escalvia · Ingeniero de Software · Desarrollador Full Stack</p>
              <ul className="mt-4 space-y-1.5 text-sm text-white/85">
                <li className="flex items-center gap-2">
                  <MapPin size={15} className="shrink-0" /> Villavicencio, Meta · trabajo remoto en toda Colombia
                </li>
                <li className="flex items-center gap-2">
                  <GraduationCap size={15} className="shrink-0" /> Universidad Manuela Beltrán
                </li>
              </ul>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
                  <p className="text-2xl font-extrabold">4+ años</p>
                  <p className="text-xs text-white/80">desarrollando software empresarial</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
                  <p className="text-2xl font-extrabold">4 demos</p>
                  <p className="text-xs text-white/80">en vivo listos para probar</p>
                </div>
              </div>
              <a
                href="https://www.linkedin.com/in/ingdiegomojica/"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:underline"
              >
                <Linkedin size={16} /> Ver perfil en LinkedIn
              </a>
            </div>

            <div className="reveal">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--primary)]">Nosotros</p>
              <h2 className="text-3xl font-extrabold leading-tight md:text-[2.4rem]">Experiencia real en software que se usa todos los días</h2>
              <p className="mt-4 text-[var(--muted-foreground)]">
                Escalvia nace en 2026 para ayudar a empresas y negocios a crecer con tecnología: páginas web, software a la
                medida, apps móviles, automatización e inteligencia artificial.
              </p>
              <p className="mt-3 text-[var(--muted-foreground)]">
                Detrás está <strong className="text-[#1e355e]">Diego Mojica</strong>, con más de 4 años como desarrollador full
                stack en <strong className="text-[#1e355e]">SC-Prosoft</strong>, construyendo software empresarial para clientes
                de salud, servicios públicos, hotelería, correspondencia y empresas privadas.
              </p>

              <div className="mt-5 rounded-2xl border border-[var(--border)] bg-white p-5">
                <p className="flex items-center gap-2 text-sm font-extrabold text-[#1e355e]">
                  <Briefcase size={16} className="text-[var(--primary)]" /> Experiencia destacada
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#344f7d]">
                  {experienceHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CircleCheck size={15} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-white p-4">
                <Lock size={20} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                <p className="text-sm text-[#344f7d]">
                  <strong>Seguridad desde el inicio:</strong> HTTPS, buenas prácticas de protección y código mantenible en
                  cada proyecto.
                </p>
              </div>

              <p className="mt-6 text-sm font-bold text-[#1e355e]">Tecnologías con las que trabajamos</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {techStack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Preguntas frecuentes ───────── */}
        <section id="preguntas" className="relative z-10 scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto w-[min(860px,92%)]">
            <SectionTitle center eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" />
            <div className="space-y-3">
              {faqs.map((item) => (
                <details key={item.q} className="reveal group rounded-2xl border border-[var(--border)] bg-white px-5 py-4 open:shadow-[0_10px_24px_rgba(12,34,74,0.07)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#1e355e] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown size={18} className="shrink-0 text-[var(--primary)] transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-7 text-[var(--muted-foreground)]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Contacto ───────── */}
        <section id="contacto" className="relative z-10 scroll-mt-20 bg-[linear-gradient(160deg,#0f2f84,#0a2466_60%,#081b4d)] py-20 md:py-24">
          <div className="mx-auto grid w-[min(1180px,92%)] gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="reveal text-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-[#9cb8ff]">Contacto</p>
              <h2 className="text-3xl font-extrabold leading-tight md:text-[2.6rem]">Cuéntanos tu proyecto y recibe una propuesta</h2>
              <p className="mt-4 text-[1.05rem] text-white/80">
                Escríbenos por el canal que prefieras. Te respondemos con una propuesta clara: solución, alcance, tiempos y
                valor.
              </p>

              <a
                href={WHATSAPP_DEFAULT}
                target="_blank"
                rel="noreferrer"
                className="mt-7 flex items-center gap-4 rounded-2xl bg-[#25D366] p-4 text-[#06301a] shadow-[0_14px_30px_rgba(37,211,102,0.3)] transition hover:-translate-y-0.5 hover:bg-[#2ee072]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/90 text-[#128C7E]">
                  <WhatsAppIcon size={26} />
                </span>
                <span>
                  <span className="block text-lg font-extrabold">Escríbenos por WhatsApp</span>
                  <span className="text-sm font-semibold">{WHATSAPP_DISPLAY} · respuesta más rápida</span>
                </span>
                <ArrowRight size={20} className="ml-auto shrink-0" />
              </a>

              <ul className="mt-4 space-y-3">
                {contactChannels.slice(1).map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="flex items-center gap-3 rounded-2xl bg-white/8 p-3 ring-1 ring-white/15 transition hover:bg-white/14"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/12 text-white">
                        <item.icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold">{item.label}</span>
                        <span className="block truncate text-sm text-white/75">{item.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl bg-white/6 p-5 ring-1 ring-white/12">
                <p className="text-sm font-extrabold">¿Qué pasa después de escribirnos?</p>
                <ol className="mt-3 space-y-2 text-sm text-white/80">
                  <li className="flex gap-2">
                    <span className="font-extrabold text-[#9cb8ff]">1.</span> Te contactamos para entender lo que necesitas.
                  </li>
                  <li className="flex gap-2">
                    <span className="font-extrabold text-[#9cb8ff]">2.</span> Te enviamos una propuesta por escrito, sin compromiso.
                  </li>
                  <li className="flex gap-2">
                    <span className="font-extrabold text-[#9cb8ff]">3.</span> Si te gusta, empezamos a construir.
                  </li>
                </ol>
              </div>
            </div>

            <Card className="reveal shadow-[0_24px_50px_rgba(3,12,40,0.35)]">
              <CardContent className="p-6 md:p-8">
                <h3 className="text-xl font-extrabold">Solicita tu cotización</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">Los campos con * son obligatorios.</p>

                <form onSubmit={handleFormSubmit} className="mt-5 space-y-4" noValidate>
                  <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                    Website
                    <input name="website" type="text" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleFormChange} />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-[#27416a]">
                      Nombre *
                      <input
                        ref={nameInputRef}
                        required
                        name="nombre"
                        type="text"
                        autoComplete="name"
                        value={formData.nombre}
                        onChange={handleFormChange}
                        maxLength={80}
                        placeholder="Tu nombre o empresa"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-sm font-semibold text-[#27416a]">
                      Correo *
                      <input
                        required
                        name="correo"
                        type="email"
                        autoComplete="email"
                        value={formData.correo}
                        onChange={handleFormChange}
                        maxLength={120}
                        placeholder="tu@empresa.com"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-[#27416a]">
                      WhatsApp <span className="font-normal text-[var(--muted-foreground)]">(opcional)</span>
                      <input
                        name="telefono"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={formData.telefono}
                        onChange={handleFormChange}
                        maxLength={20}
                        placeholder="300 000 0000"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-sm font-semibold text-[#27416a]">
                      ¿Qué necesitas?
                      <select name="servicio" value={formData.servicio} onChange={handleFormChange} className={inputClass}>
                        <option value="">Selecciona un servicio</option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block text-sm font-semibold text-[#27416a]">
                    Cuéntanos tu proyecto *
                    <textarea
                      required
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleFormChange}
                      maxLength={MAX_MESSAGE_LENGTH}
                      rows="5"
                      placeholder="Ej.: Tengo una tienda y quiero una página web con catálogo y botón de WhatsApp."
                      className={inputClass}
                    />
                  </label>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button type="submit" size="lg" className="w-full sm:flex-1" disabled={isSubmitting}>
                      <Send size={17} />
                      {isSubmitting ? "Enviando..." : "Enviar solicitud"}
                    </Button>
                    <Button type="button" size="lg" variant="secondary" className="w-full sm:flex-1" onClick={sendFormByWhatsApp}>
                      <WhatsAppIcon size={17} /> Enviar por WhatsApp
                    </Button>
                  </div>
                </form>

                {formNotice.text && (
                  <div
                    role="status"
                    className={`mt-4 rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                      formNotice.type === "success"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                        : "border-rose-300 bg-rose-50 text-rose-700"
                    }`}
                  >
                    {formNotice.text}
                  </div>
                )}

                <p className="mt-4 flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                  <Lock size={13} /> Tus datos solo se usan para responder tu solicitud.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* ───────── Pie de página ───────── */}
      <footer className="relative z-10 border-t border-[var(--border)] bg-white">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-8 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="text-lg font-extrabold">Escalvia</p>
            <p className="mt-1 max-w-xs text-sm text-[var(--muted-foreground)]">
              Software, páginas web, apps y automatización para que tu negocio crezca.
            </p>
          </div>
          <div>
            <p className="text-sm font-extrabold text-[#1e355e]">Navegación</p>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm font-semibold text-[#3b5682] hover:text-[var(--primary)]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-extrabold text-[#1e355e]">Contacto</p>
            <ul className="mt-2 space-y-1.5 text-sm font-semibold text-[#3b5682]">
              <li>
                <a href={WHATSAPP_DEFAULT} target="_blank" rel="noreferrer" className="hover:text-[var(--primary)]">
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:text-[var(--primary)]">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex gap-3 pt-1">
                <a href="https://www.linkedin.com/in/IngDiegoMojica" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[var(--primary)]">
                  <Linkedin size={18} />
                </a>
                <a href="https://github.com/DiegoMojica" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[var(--primary)]">
                  <Github size={18} />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted-foreground)]">
          © {year} Escalvia · Colombia
        </div>
      </footer>

      {/* ───────── Botón flotante de WhatsApp ───────── */}
      <a
        href={WHATSAPP_DEFAULT}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed right-4 bottom-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.45)] transition hover:scale-105 md:right-6 md:bottom-6"
      >
        <WhatsAppIcon size={30} />
      </a>
    </div>
  );
}

export default App;
