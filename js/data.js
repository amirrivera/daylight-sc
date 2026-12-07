/* =========================================================
   Proyectos y clientes — reemplaza estos EJEMPLOS por los reales.
   categoria: "web" | "movil" | "sistemas" | "ia"
   imagen: ruta opcional (ej. "assets/proyectos/pos.jpg"); si se deja vacía
           se genera una portada con los colores de la marca.
   ========================================================= */
window.DAYLIGHT_PROYECTOS = [
  {
    titulo: "Sistema de Preinscripciones",
    cliente: "Universidad Tecnológica de Escuinapa",
    categoria: "sistemas",
    resumen:
      "Sistema de Preinscripción para aspirantes a la universidad con dashboard para control de información.",
    detalle:
      "Aplicación web instalable que funciona sin internet y sincroniza al reconectar. Redujo la necesidad de trasladarse a la universidad para dejar documentación.",
    tecnologias: ["React JSX", "Node.js", "PostgreSQL", "PWA"],
    // resultado: "Redujo los tramites de 5 días a 1 día",
    resultado: "Redujo el tiempo del proceso de preinscripción de 5 días a 1 día, optimizando la gestión de solicitudes y agilizando la atención a los aspirantes.",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Sistema de Control de Asistencia",
    cliente: "Universidad Tecnológica de Escuinapa",
    categoria: "sistemas",
    resumen:
      "Sistema web para el registro y seguimiento de asistencias de alumnos",
    detalle:
      "Sistema web que permite a los docentes registrar y administrar las asistencias de sus grupos, consultar registros y gestionar información de manera centralizada.",
    tecnologias: ["React JSX", "Node.js", "Express.js"],
    // resultado: "Redujo el uso de Excel y disminuyó el tiempo de trabajo",
    resultado: "Digitalizó el registro de asistencias, redujo la dependencia de archivos Excel y optimizó los tiempos de trabajo y gestión docente.",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Sistema de Repositorio de Memorias de Estadías",
    cliente: "Universidad Tecnológica de Escuinapa",
    categoria: "sistemas",
    resumen:
      "Plataforma web para almacenar, consultar y administrar memorias de estadías profesionales de los alumnos.",
    detalle:
      "Plataforma web que centraliza las memorias de estadías en un repositorio digital, facilitando la carga, organización, búsqueda y consulta de documentos académicos. Permite mantener la información accesible y organizada para su aprovechamiento institucional.",
    tecnologias: ["React JSX", "Node.js", "Express.js"],
    resultado:  "Centralizó la documentación académica, facilitó la consulta de memorias de estadías y redujo la dependencia de archivos físicos.",
    imagen: "",
    enlace: "",
  },
  {
    titulo: "Sistema de Gestión para Consultorio Médico",
    cliente: "Consultorio Médico",
    categoria: "sistemas",
    resumen:
      "Sistema web para administrar pacientes, organizar expedientes médicos, gestionar consultas y generar recetas médicas.",
    detalle:
      "Sistema web diseñado para centralizar la información de los pacientes y facilitar la gestión de expedientes médicos, consultas y registros clínicos.",
          "Sistema web diseñado para centralizar la información de los pacientes y facilitar la gestión de expedientes médicos, consultas y registros clínicos, permitiendo organizar los tratamientos prescritos y mantener un mejor control de la información del consultorio.",

    tecnologias: ["React JSX", "Node.js", "Express.js"],
    resultado:  "Digitalizó la gestión del consultorio, centralizó la información de los pacientes y agilizó la administración de consultas y la creación de recetas médicas, optimizando los procesos administrativos.",
    imagen: "",
    enlace: "",
  },
];

/* logo: ruta opcional a la imagen del logo (ej. "assets/clientes/acme.png").
   Sin logo se muestran las iniciales. */
window.DAYLIGHT_CLIENTES = [
  {
    nombre: "Universidad Tecnológica de Escuinapa",
    sector: "Educación superior · Escuinapa, Sinaloa",
    logo: "assets/clientes/utlogo.jpeg",
  },
];

/* Testimonios reales de clientes. Formato:
   { texto: "…", autor: "Nombre Apellido", puesto: "Cargo · Institución" }
   Si la lista está vacía, el bloque de testimonios no se muestra. */
window.DAYLIGHT_TESTIMONIOS = [];
