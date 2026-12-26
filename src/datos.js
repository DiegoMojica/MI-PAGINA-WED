export const WHATSAPP = "+57 322 844 1820";
export const CORREO = "diegomojica261@gmail.com";
export const PORTAFOLIO = "https://diegomojica.pages.dev";
export const LINKEDIN = "https://www.linkedin.com/in/ingdiegomojica/";
export const GITHUB = "https://github.com/DiegoMojica";

export const enlaceWhatsapp = (texto = "Hola Escalvia, quiero cotizar un proyecto.") =>
  `https://wa.me/${WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;

export const secciones = [
  ["servicios", "Servicios"],
  ["clientes", "Clientes"],
  ["sistemas", "Sistemas"],
  ["ingenieria", "Ingeniería"],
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
  { nombre: "Software a la medida", escena: "sistema", texto: "Un solo sistema para tu operación, tus datos y tu equipo, hecho según tu forma de trabajar.", incluye: ["Paneles administrativos", "Roles y permisos", "Reportes"] },
  { nombre: "Páginas web", escena: "web", texto: "Un sitio que explica bien lo que haces y lleva al cliente a escribirte.", incluye: ["Adaptada a celular", "Preparada para Google", "Contacto por WhatsApp"] },
  { nombre: "Aplicaciones móviles", escena: "app", texto: "Aplicaciones para Android y multiplataforma, conectadas a los sistemas que ya usas.", incluye: ["Android y Flutter", "Conexión con otros sistemas", "Publicación en la tienda"] },
  { nombre: "Modernización de sistemas", escena: "migra", texto: "Pasamos programas en COBOL, de escritorio o en Excel a una aplicación web, sin perder tus datos.", incluye: ["Análisis del sistema actual", "Migración por etapas", "Capacitación del equipo"] },
  { nombre: "Automatización e integraciones", escena: "flujo", texto: "Tus programas se comunican entre sí y las tareas repetidas dejan de hacerse a mano.", incluye: ["Flujos automáticos", "Alertas y reportes", "WhatsApp y correo"] },
  { nombre: "Inteligencia artificial", escena: "charla", texto: "Asistentes que responden las preguntas frecuentes y registran las solicitudes de tus clientes.", incluye: ["Asistentes virtuales", "Clasificación de solicitudes", "Paso a una persona cuando hace falta"] },
];

export const pasos = [
  ["Conversamos", "Entendemos cómo trabaja tu negocio y qué problema hay que resolver."],
  ["Propuesta", "Recibes alcance, tiempos y valor por escrito, sin compromiso."],
  ["Desarrollo", "Construimos por etapas y pruebas cada avance antes de seguir."],
  ["Entrega", "Publicamos, capacitamos a tu equipo y damos soporte."],
];

export const garantias = [
  ["Pruebas automáticas", "Las cuentas de dinero, reservas y existencias se comprueban solas en cada cambio. Nuestros cuatro sistemas de demostración pasan 25 de 25 pruebas."],
  ["Seguridad desde el inicio", "Conexión cifrada, validación de datos y permisos por usuario."],
  ["Código que se puede mantener", "Queda ordenado y documentado para seguir creciendo sin empezar de cero."],
];

/* De arriba hacia abajo: lo que ve la persona usuaria hasta donde viven los datos */
export const capas = [
  ["Pantallas", "Vue.js, Quasar, React, Tailwind CSS, Flutter"],
  ["Servidor", "Node.js, Express, .NET y C#"],
  ["Datos", "MongoDB y PostgreSQL"],
  ["Sistemas que ya tienes", "COBOL, programas de escritorio y Excel"],
];

export const preguntas = [
  ["¿Cuánto cuesta un proyecto?", "Depende del alcance. Después de una primera conversación te enviamos una propuesta por escrito con lo que incluye, los tiempos y el valor, sin compromiso."],
  ["¿Cuánto tiempo toma?", "Lo definimos en la propuesta según el tamaño del proyecto. Trabajamos por etapas, así que ves avances desde el inicio."],
  ["¿Necesito saber de tecnología?", "No. Tú nos cuentas qué necesita tu negocio y nosotros te recomendamos la solución en lenguaje sencillo."],
  ["¿Qué pasa después de la entrega?", "Hacemos ajustes y podemos acompañarte con soporte y mejoras continuas."],
  ["¿Trabajan con empresas de otras ciudades?", "Sí. Trabajamos de forma remota con negocios de toda Colombia, por videollamada, WhatsApp y correo."],
];
