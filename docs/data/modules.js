window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.modules = [
  {
    id: 1,
    menuLabel: "1. Gestion de equipos",
    badge: "6 opciones →",
    methodTag: "menuEquipos()",
    title: "1. Gestión de equipos",
    desc: "Controla el ciclo CRUD del inventario de instrumentos del laboratorio con guardado automático en equipos.txt tras cada modificación.",
    chips: [
      "1. registrarEquipo()", "2. listarEquipos(false)", "3. listarEquipos(true)",
      "4. consultarEquipo()", "5. modificarEquipo()", "6. eliminarEquipo()"
    ],
    rule: "<strong>Validación:</strong> Impide registrar códigos 0 o duplicados y bloquea la eliminación si el equipo figura en el historial de préstamos."
  },
  {
    id: 2,
    menuLabel: "2. Gestion de estudiantes",
    badge: "3 opciones →",
    methodTag: "menuEstudiantes()",
    title: "2. Estudiantes e historial",
    desc: "Centraliza el registro de alumnos autorizados y permite consultar todos los préstamos (activos o devueltos) asociados a un estudiante.",
    chips: ["1. registrarEstudiante()", "2. listarEstudiantes()", "3. historialEstudiante()"],
    rule: "<strong>Validación:</strong> Valida código numérico único (&gt;0) y nombre no vacío mediante leerEntero() y leerNombre()."
  },
  {
    id: 3,
    menuLabel: "3. Prestamos y devoluciones",
    badge: "4 opciones →",
    methodTag: "menuPrestamos()",
    title: "3. Préstamos y devoluciones",
    desc: "Registra entregas y devoluciones actualizando el estado del equipo en tiempo real y guardando si hubo daño al devolver.",
    chips: ["1. realizarPrestamo()", "2. devolverEquipo()", "3. listarPrestamos(true)", "4. listarPrestamos(false)"],
    rule: "<strong>Validación:</strong> Solo permite prestar equipos en Estado 1 (Disponible). Devolver con daño cambia el equipo automáticamente a Estado 3."
  },
  {
    id: 4,
    menuLabel: "4. Gestion de mantenimiento",
    badge: "Transiciones →",
    methodTag: "gestionarMantenimiento()",
    title: "4. Mantenimiento",
    desc: "Permite enviar equipos disponibles a revisión preventiva y resolver equipos en mantenimiento como reparados o irreparables.",
    chips: ["Estado 1 → 3 (Enviar)", "Estado 3 → 1 (Reparado)", "Estado 3 → 4 (Irreparable)"],
    rule: "<strong>Validación:</strong> Bloquea cualquier cambio sobre equipos prestados (Estado 2) o dados de baja definitiva (Estado 4)."
  },
  {
    id: 5,
    menuLabel: "5. Reportes y estadisticas",
    badge: "6 opciones →",
    methodTag: "menuReportes()",
    title: "5. Reportes y exportación a TXT",
    desc: "Calcula totales, porcentaje de disponibilidad y equipos más solicitados en pantalla o exporta los 4 archivos de reporte en un paso.",
    chips: [
      "1. reporte(cout)", "2. exportarEquipos()", "3. exportarPendientes()",
      "4. exportarMantenimiento()", "5. exportarReporteGeneral()", "6. Generar los 4 TXT"
    ],
    rule: "<strong>Reutilización:</strong> reporte(ostream &amp;salida) sirve tanto para pantalla (cout) como para archivo (ofstream)."
  }
];

window.APP_DATA.pooClasses = [
  {
    icon: "box",
    name: "Equipo",
    stereotype: "«entidad»",
    accent: "var(--accent)",
    items: [
      ["private:", "<code>codigo: int</code>, <code>nombre: string</code>, <code>estado: int</code> (1..4)."],
      ["Constructor:", "<code>Equipo(c=0, n=\"\", e=1)</code>."],
      ["public:", "Getters, <code>setNombre</code>, <code>setEstado</code>, <code>getEstadoTexto()</code> y <code>mostrarDatos()</code>."]
    ]
  },
  {
    icon: "graduation",
    name: "Estudiante",
    stereotype: "«entidad»",
    accent: "var(--accent)",
    items: [
      ["private:", "<code>codigo: int</code>, <code>nombre: string</code>."],
      ["Constructor:", "<code>Estudiante(c=0, n=\"\")</code>."],
      ["public:", "<code>getCodigo()</code>, <code>getNombre()</code> y <code>mostrarDatos()</code>."]
    ]
  },
  {
    icon: "repeat",
    name: "Prestamo",
    stereotype: "«transacción»",
    accent: "var(--accent-2)",
    items: [
      ["private:", "<code>codigoEquipo</code>, <code>codigoEstudiante</code>, <code>activo: bool</code>, <code>devueltoConDanio: bool</code>."],
      ["Constructor:", "<code>Prestamo(e=0, a=0)</code>."],
      ["public:", "Getters, <code>finalizarPrestamo(danio: bool)</code> y <code>mostrarDatos()</code>."]
    ]
  },
  {
    icon: "layers",
    name: "Laboratorio",
    stereotype: "«controlador»",
    accent: "var(--accent-3)",
    items: [
      ["private:", "<code>vector&lt;Equipo&gt;</code>, <code>vector&lt;Estudiante&gt;</code>, <code>vector&lt;Prestamo&gt;</code> + 3 búsquedas internas."],
      ["public (25):", "CRUD, préstamos, mantenimiento, 4 submenús, <code>guardarDatos/cargarDatos</code> y 4 exportadores."]
    ]
  }
];
