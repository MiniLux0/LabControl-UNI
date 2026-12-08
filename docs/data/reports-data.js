window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.testCases = [
  { name: "Compilación estricta", detail: "g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static → 0 errores y 0 warnings" },
  { name: "Entradas y duplicados", detail: "'abc' re-solicitado; código 0 y código 101 repetido rechazados" },
  { name: "Préstamo ocupado", detail: "Prestar 101 ya prestado → \"Equipo no disponible\"" },
  { name: "Devolución con daño", detail: "Devolver 102 con daño → pasa automático a En mantenimiento" },
  { name: "Persistencia reinicio", detail: "Reabrir ejecutable → \"Datos recuperados correctamente\"" },
  { name: "Archivo faltante", detail: "Sin prestamos.txt → aborta (RC=1) sin sobreescribir datos" }
];

window.APP_DATA.reports = [
  {
    filename: "Reporte_General.txt",
    content: `LABCONTROL UNI

--- REPORTE GENERAL ---
Total de equipos: 3
Disponibles: 1
Prestados: 1
En mantenimiento: 1
Fuera de servicio: 0
Estudiantes registrados: 2
Prestamos realizados: 2
Disponibilidad: 33.3%
Equipos mas solicitados (1 prestamos):
101 | Osciloscopio Digital Tektronix
102 | Multimetro Digital Fluke`
  },
  {
    filename: "Prestamos_Pendientes.txt",
    content: `LABCONTROL UNI - PRESTAMOS PENDIENTES

Estudiante: Ana Torres | Codigo: 202501
Equipo: Osciloscopio Digital Tektronix | Codigo: 101

Total de prestamos pendientes: 1`
  },
  {
    filename: "Reporte_Mantenimiento.txt",
    content: `LABCONTROL UNI - MANTENIMIENTO
102 | Multimetro Digital Fluke | En mantenimiento
Total de equipos no operativos: 1`
  },
  {
    filename: "Reporte_Equipos.txt",
    content: `LABCONTROL UNI - INVENTARIO
Codigo | Equipo | Estado | Total de prestamos
101 | Osciloscopio Digital Tektronix | Prestado | 1
102 | Multimetro Digital Fluke | En mantenimiento | 1
103 | Fuente de Poder DC 30V | Disponible | 0
Total de equipos: 3`
  }
];

window.APP_DATA.kpis = [
  { target: 616, suffix: "", label: "Líneas de código", sub: "6 archivos · 0 warnings", color: "var(--accent)" },
  { target: 4, suffix: " Clases", label: "Diseño con UML", sub: "Composición y asociación", color: "var(--accent-2)" },
  { target: 7, suffix: " TXT", label: "Archivos de texto", sub: "3 de datos y 4 de reportes", color: "var(--green)" },
  { target: 5, suffix: " Módulos", label: "Menú principal", sub: "Equipos, alumnos, préstamos, mantenimiento y reportes", color: "var(--amber)" }
];
