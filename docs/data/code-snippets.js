window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.codeSnippets = [
  {
    tab: "1. leerEntero()",
    title: "Lectura de enteros (Validacion.h)",
    code: `// Validación robusta dígito a dígito (evita bucles infinitos de cin >>)
int leerEntero(const string& mensaje) {
    string texto;
    while (true) {
        cout << mensaje;
        if (!getline(cin, texto)) return 0;
        int numero = 0;
        bool valido = !texto.empty() && texto.size() <= 9;
        for (size_t i = 0; i < texto.size() && valido; i++) {
            if (texto[i] < '0' || texto[i] > '9') valido = false;
            else numero = numero * 10 + (texto[i] - '0');
        }
        if (valido) return numero;
        cout << "Ingrese un numero entero no negativo (maximo 9 digitos).\\n";
    }
}`
  },
  {
    tab: "2. cargarDatos()",
    title: "Carga de datos y verificación (Laboratorio.h)",
    code: `// Integridad cruzada al iniciar: protege contra archivos alterados o faltantes
if (ae >> resto || as >> resto || ap >> resto) return false;
for (const auto& eq : equipos) {
    bool prestado = buscarPrestamoActivo(eq.getCodigo()) != -1;
    // Todo equipo en Estado 2 DEBE tener un préstamo activo (y viceversa)
    if (prestado != (eq.getEstado() == 2)) return false;
}
cout << "Datos recuperados correctamente.\\n";
return true;
// En main(): si cargarDatos() devuelve false, aborta con return 1 SIN sobreescribir.`
  },
  {
    tab: "3. reporte(ostream&)",
    title: "Reporte para pantalla y archivo (Laboratorio.h)",
    code: `// Reutiliza la misma función para consola (cout) y archivo (ofstream)
void reporte(ostream& salida) const {
    // Calcula totales por estado, % de disponibilidad y más solicitados
    salida << "\\n--- REPORTE GENERAL ---\\n";
    salida << "Total de equipos: " << equipos.size() << '\\n';
    int decimas = static_cast<int>((1000.0 * disponibles / equipos.size()) + 0.5);
    salida << "Disponibilidad: " << (decimas / 10) << '.' << (decimas % 10) << "%\\n";
}
// En pantalla:  reporte(cout);
// En archivo:   ofstream archivo(REP_GENERAL); reporte(archivo);`
  },
  {
    tab: "4. Estructura del proyecto",
    title: "Estructura del proyecto (codigo_cpp_modular/)",
    code: `// codigo_cpp_modular/
// ├── include/Validacion.h   (leerEntero, leerNombre con const string&)
// ├── include/Equipo.h       (entidad encapsulada + getters const)
// ├── include/Estudiante.h   (entidad encapsulada + getters const)
// ├── include/Prestamo.h     (transacción + finalizarPrestamo)
// ├── include/Laboratorio.h  (rutas en constexpr, vectores y reportes)
// └── src/main.cpp           (punto de entrada limpio de 12 líneas)

static constexpr const char* ARCH_EQUIPOS      = "equipos.txt";
static constexpr const char* ARCH_ESTUDIANTES  = "estudiantes.txt";
static constexpr const char* ARCH_PRESTAMOS    = "prestamos.txt";`
  }
];
