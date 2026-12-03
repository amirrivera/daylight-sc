/* =========================================================
   Proyectos y clientes — reemplaza estos EJEMPLOS por los reales.
   categoria: "web" | "movil" | "sistemas" | "ia"
   imagen: ruta opcional (ej. "assets/proyectos/pos.jpg"); si se deja vacía
           se genera una portada con los colores de la marca.
   ========================================================= */
window.DAYLIGHT_PROYECTOS = [
  {
    titulo: "Punto de venta para restaurantes",
    cliente: "Cliente de ejemplo · Restaurantero",
    categoria: "sistemas",
    resumen: "Sistema POS con comandas en cocina, control de mesas, inventario y corte de caja.",
    detalle: "Aplicación web instalable que funciona sin internet y sincroniza al reconectar. Redujo el tiempo de toma de pedidos y eliminó los descuadres de caja al cierre del día.",
    tecnologias: ["React", "Node.js", "PostgreSQL", "PWA"],
    resultado: "-40% tiempo por orden",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "App de citas para clínica",
    cliente: "Cliente de ejemplo · Salud",
    categoria: "movil",
    resumen: "App móvil para agendar, confirmar y recordar citas por WhatsApp.",
    detalle: "Pacientes agendan desde la app; el personal administra la agenda desde un panel web. Recordatorios automáticos que bajaron las inasistencias.",
    tecnologias: ["Flutter", "Firebase", "WhatsApp API"],
    resultado: "-35% inasistencias",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Portal de facturación CFDI 4.0",
    cliente: "Cliente de ejemplo · Distribuidora",
    categoria: "web",
    resumen: "Autofacturación para clientes finales con timbrado y envío automático.",
    detalle: "Los clientes generan su factura con el ticket de compra. Integración con PAC, validación de datos fiscales y descarga de XML/PDF.",
    tecnologias: ["Next.js", "API PAC", "MySQL"],
    resultado: "+1,200 facturas/mes",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Monitoreo agrícola",
    cliente: "Cliente de ejemplo · Agroindustria",
    categoria: "sistemas",
    resumen: "Tablero de riego y clima con sensores en campo y alertas.",
    detalle: "Lecturas de humedad y temperatura en tiempo real, histórico por parcela y alertas por SMS cuando un valor sale de rango.",
    tecnologias: ["IoT", "Python", "Grafana"],
    resultado: "-20% consumo de agua",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Asistente con IA para atención",
    cliente: "Cliente de ejemplo · Servicios",
    categoria: "ia",
    resumen: "Bot que responde preguntas frecuentes y pasa los casos a un asesor humano.",
    detalle: "Entrenado con la documentación del negocio; atiende 24/7 en web y WhatsApp y deriva a un asesor cuando detecta un caso complejo.",
    tecnologias: ["LLM", "RAG", "WhatsApp API"],
    resultado: "70% resuelto sin asesor",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Sitio corporativo y catálogo",
    cliente: "Cliente de ejemplo · Comercio",
    categoria: "web",
    resumen: "Sitio rápido con catálogo administrable y pedidos por WhatsApp.",
    detalle: "Panel para que el cliente actualice productos y precios sin depender de un programador. Optimizado para búsquedas locales.",
    tecnologias: ["Astro", "CMS", "SEO"],
    resultado: "x3 contactos mensuales",
    imagen: "",
    enlace: "",
  },
];

/* logo: ruta opcional a la imagen del logo (ej. "assets/clientes/acme.png").
   Sin logo se muestran las iniciales. */
window.DAYLIGHT_CLIENTES = [
  { nombre: "Cliente Ejemplo 1", sector: "Restaurantes", logo: "" },
  { nombre: "Cliente Ejemplo 2", sector: "Salud", logo: "" },
  { nombre: "Cliente Ejemplo 3", sector: "Distribución", logo: "" },
  { nombre: "Cliente Ejemplo 4", sector: "Agroindustria", logo: "" },
  { nombre: "Cliente Ejemplo 5", sector: "Servicios", logo: "" },
  { nombre: "Cliente Ejemplo 6", sector: "Comercio", logo: "" },
];

window.DAYLIGHT_TESTIMONIOS = [
  {
    texto: "Entendieron nuestro negocio antes de escribir una línea de código. El sistema quedó a tiempo y el soporte responde el mismo día.",
    autor: "Nombre de ejemplo",
    puesto: "Director · Cliente Ejemplo 1",
  },
  {
    texto: "Pasamos de hojas de cálculo a un sistema que todo el equipo usa. La capacitación fue clara y sencilla.",
    autor: "Nombre de ejemplo",
    puesto: "Administración · Cliente Ejemplo 3",
  },
  {
    texto: "La app de citas se pagó sola en tres meses con las inasistencias que evitamos.",
    autor: "Nombre de ejemplo",
    puesto: "Gerente · Cliente Ejemplo 2",
  },
];
