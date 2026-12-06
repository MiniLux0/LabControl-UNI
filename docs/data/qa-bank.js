window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.demoSteps = [
  { num: "PASO 1", title: "Registrar 3 equipos y 2 alumnos", desc: "Probar 'abc' (error controlado) y registrar inventario + padrón.", keys: "1→1→101..103 | 2→1→202501, 202502", color: "var(--accent)" },
  { num: "PASO 2", title: "Realizar 2 préstamos", desc: "Prestar 101 a Ana Torres y 102 a Luis Paredes.", keys: "3 → 1 → 101 → 202501 | 102 → 202502", color: "var(--accent-2)" },
  { num: "PASO 3", title: "Validar rechazo repetido", desc: "Intentar prestar 101 otra vez → \"Equipo no disponible\".", keys: "3 → 1 → 101 (rechazo inmediato)", color: "var(--red)" },
  { num: "PASO 4", title: "Devolver equipo con daño", desc: "Devolver 102 con daño → pasa automático a En mantenimiento.", keys: "3 → 2 → 102 → Opción 2 (Con daño)", color: "var(--amber)" },
  { num: "PASO 5", title: "Generar los 4 reportes TXT", desc: "Desde una sola opción se exportan los 4 reportes al instante.", keys: "5 → Opción 6 (Generar todos)", color: "var(--accent-3)" },
  { num: "PASO 6", title: "Probar persistencia real", desc: "Salir con 0 y reabrir el ejecutable → \"Datos recuperados\".", keys: "0 (Salir) → Reabrir → 1 → 2 (Listar)", color: "var(--green)" },
  { num: "PASO 7", title: "Abrir reportes actualizados", desc: "Mostrar Prestamos_Pendientes.txt (101) y Reporte_Mantenimiento.txt (102).", keys: "Abrir .txt en Bloc de Notas", color: "var(--accent)" }
];
