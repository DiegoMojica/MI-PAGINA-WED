export const WHATSAPP = "+57 322 844 1820";
export const CORREO = "diegomojica261@gmail.com";
export const PORTAFOLIO = "https://diegomojica.pages.dev";
export const LINKEDIN = "https://www.linkedin.com/in/ingdiegomojica/";
export const GITHUB = "https://github.com/DiegoMojica";

export const enlaceWhatsapp = (texto = "Hola Escalvia, quiero cotizar un proyecto.") =>
  `https://wa.me/${WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;

export const secciones = [
  ["servicios", "Servicios"],
  ["proyectos", "Proyectos"],
  ["calidad", "Calidad"],
  ["proceso", "Proceso"],
  ["empresa", "Empresa"],
];

export const sistemas = [
  { id: "hotel", nombre: "HotelDesk", sector: "Hoteles", frase: "La recepción ve qué habitación está ocupada, cuál se entrega hoy y cuál falta por limpiar.", hace: ["Calendario que impide reservas dobles", "Llegadas, salidas y limpieza", "Ocupación e ingresos del mes"] },
  { id: "tienda", nombre: "Inventario Pro", sector: "Tiendas", frase: "Cada venta descuenta el inventario y el sistema avisa qué pedir antes de que se agote.", hace: ["Punto de venta táctil", "Recibos de venta listos para imprimir", "Ganancia real por producto"] },
  { id: "restaurante", nombre: "Sazón POS", sector: "Restaurantes", frase: "El pedido pasa de la mesa a la cocina y de la cocina a la caja sin papeles.", hace: ["Plano de mesas en tiempo real", "Comandas en la pantalla de cocina", "Cobro con propina, Nequi o tarjeta"] },
  { id: "parqueadero", nombre: "ParkControl", sector: "Parqueaderos", frase: "La placa entra, el tiempo corre y el valor a cobrar sale calculado.", hace: ["Cobro por minuto con tope diario", "Cupos libres y mensualidades", "Cierre de caja exportable"] },
];

export const servicios = [
  { nombre: "Software a la medida", texto: "Un solo sistema para tu operación, tus datos y tu equipo, hecho según tu forma de trabajar.", incluye: ["Paneles administrativos", "Roles y permisos", "Reportes"] },
  { nombre: "Páginas web", texto: "Un sitio que explica bien lo que haces y lleva al cliente a escribirte.", incluye: ["Adaptada a celular", "Preparada para Google", "Contacto por WhatsApp"] },
  { nombre: "Aplicaciones móviles", texto: "Aplicaciones para Android y multiplataforma, conectadas a los sistemas que ya usas.", incluye: ["Android y Flutter", "Conexión con otros sistemas", "Publicación en la tienda"] },
  { nombre: "Modernización de sistemas", texto: "Pasamos programas en COBOL, de escritorio o en Excel a una aplicación web, sin perder tus datos.", incluye: ["Análisis del sistema actual", "Migración por etapas", "Capacitación del equipo"] },
  { nombre: "Automatización e integraciones", texto: "Tus programas se comunican entre sí y las tareas repetidas dejan de hacerse a mano.", incluye: ["Flujos automáticos", "Alertas y reportes", "WhatsApp y correo"] },
  { nombre: "Inteligencia artificial", texto: "Asistentes que responden las preguntas frecuentes y registran las solicitudes de tus clientes.", incluye: ["Asistentes virtuales", "Clasificación de solicitudes", "Paso a una persona cuando hace falta"] },
];

export const pasos = [
  ["Conversamos", "Entendemos cómo trabaja tu negocio y qué problema hay que resolver."],
  ["Propuesta", "Recibes alcance, tiempos y valor por escrito, sin compromiso."],
  ["Desarrollo", "Construimos por etapas y pruebas cada avance antes de seguir."],
  ["Entrega", "Publicamos, capacitamos a tu equipo y damos soporte."],
];

/* Nombres reales de las pruebas del repositorio del portafolio */
export const pruebas = [
  "calcula subtotal, IVA del 19 % y total",
  "rechaza cantidades inválidas o precios negativos",
  "total, propina y cambio",
  "evita la sobreventa",
  "valida los datos del huésped",
  "cobro por minuto",
  "tope diario y varios días",
  "bloquea tras 5 intentos fallidos",
];

export const garantias = [
  ["Pruebas automáticas", "Las reglas de dinero, reservas y existencias se comprueban solas cada vez que cambia el código."],
  ["Seguridad desde el inicio", "Conexión cifrada, validación de datos y permisos por usuario en cada sistema."],
  ["Código que se puede mantener", "Queda ordenado y documentado para seguir creciendo sin empezar de cero."],
];

export const tecnologias = [
  ["Interfaz", "Vue.js, Quasar, React, Tailwind CSS"],
  ["Servidor", "Node.js, Express, .NET y C#"],
  ["Datos", "MongoDB, PostgreSQL"],
  ["Escritorio y móvil", "Electron, Flutter"],
  ["Sistemas heredados", "COBOL"],
];

export const preguntas = [
  ["¿Cuánto cuesta un proyecto?", "Depende del alcance. Después de una primera conversación te enviamos una propuesta por escrito con lo que incluye, los tiempos y el valor, sin compromiso."],
  ["¿Cuánto tiempo toma?", "Lo definimos en la propuesta según el tamaño del proyecto. Trabajamos por etapas, así que ves avances desde el inicio."],
  ["¿Necesito saber de tecnología?", "No. Tú nos cuentas qué necesita tu negocio y nosotros te recomendamos la solución en lenguaje sencillo."],
  ["¿Qué pasa después de la entrega?", "Hacemos ajustes y podemos acompañarte con soporte y mejoras continuas."],
  ["¿Trabajan con empresas de otras ciudades?", "Sí. Trabajamos de forma remota con negocios de toda Colombia, por videollamada, WhatsApp y correo."],
];
