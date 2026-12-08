# LabControl UNI

**Sistema de consola en C++17 para la gestión de inventario, préstamos, mantenimiento y reportes de un laboratorio universitario.**

Proyecto del curso **Fundamentos de Programación (Programación Orientada a Objetos en C++)** — **Universidad Nacional de Ingeniería (UNI)**.

| Recurso | Enlace |
| :--- | :--- |
| **Informe Técnico (PDF)** | [`informe/Informe_Tecnico_LabControl_UNI.pdf`](informe/Informe_Tecnico_LabControl_UNI.pdf) |
| **Presentación Interactiva Web** | [minilux0.github.io/LabControl-UNI](https://minilux0.github.io/LabControl-UNI/) |
| **Código Fuente (archivo único)** | [`codigo/LabControl.cpp`](codigo/LabControl.cpp) |
| **Código Fuente (por cabeceras `.h`)** | [`codigo/modular/`](codigo/modular/) |

---

## Descripción general

En laboratorios académicos de ingeniería, el registro manual de instrumentos (osciloscopios, multímetros, fuentes de poder) genera pérdida de trazabilidad, préstamos sin responsable claro y mezcla de equipos averiados con equipos operativos.

**LabControl UNI** resuelve este escenario mediante una aplicación de consola portable escrita íntegramente con la biblioteca estándar de **C++17** (`<iostream>`, `<string>`, `<vector>`, `<fstream>`), sin dependencias externas ni servidores de base de datos. Toda operación valida sus entradas, actualiza automáticamente los archivos de persistencia y permite exportar cuatro reportes en texto plano.

---

## Arquitectura orientada a objetos

El dominio se modela en **cuatro clases encapsuladas**, priorizando cohesión y estabilidad de memoria:

| Clase | Archivo | Responsabilidad |
| :--- | :--- | :--- |
| `Equipo` | [`Equipo.h`](codigo/modular/include/Equipo.h) | Entidad de instrumento (`codigo`, `nombre`, `estado` en `1..4`) con getters `const` y representación textual de estado. |
| `Estudiante` | [`Estudiante.h`](codigo/modular/include/Estudiante.h) | Entidad de alumno autorizado (`codigo`, `nombre`). |
| `Prestamo` | [`Prestamo.h`](codigo/modular/include/Prestamo.h) | Transacción que vincula `codigoEquipo` y `codigoEstudiante`, controla `activo` y registra si hubo daño al devolver. |
| `Laboratorio` | [`Laboratorio.h`](codigo/modular/include/Laboratorio.h) | Controlador principal: administra los tres `std::vector`, menús interactivos, persistencia (`fstream`) y generación de reportes. |

**Decisiones clave de diseño:**
- **Composición por valor (`1 ◆ 0..*`):** `Laboratorio` posee las colecciones `std::vector<Equipo>`, `std::vector<Estudiante>` y `std::vector<Prestamo>` bajo RAII (sin gestión manual de memoria).
- **Asociación por código entero:** `Prestamo` almacena códigos en lugar de punteros crudos (`Equipo*`), evitando invalidación de punteros ante realocaciones internas de `std::vector`.
- **Sin herencia artificial:** ninguna clase representa un subtipo de otra, evitando acoplamiento innecesario.

### Diagrama de clases UML

![Diagrama de clases UML de LabControl UNI](docs/assets/UML_LabControl_UNI.svg)

---

## Módulos funcionales y ciclo de vida

| Opción | Módulo | Operaciones principales |
| :---: | :--- | :--- |
| `1` | **Gestión de equipos** | Registrar, listar todos, listar disponibles, consultar, modificar nombre y eliminar (bloqueado si tiene historial). |
| `2` | **Gestión de estudiantes** | Registrar alumno, listar padrón y consultar historial completo de préstamos por estudiante. |
| `3` | **Préstamos y devoluciones** | Realizar préstamo (solo Estado 1), registrar devolución sin daño (`2 → 1`) o con daño (`2 → 3`), listar activos e historial. |
| `4` | **Gestión de mantenimiento** | Envío preventivo (`1 → 3`) y resolución de taller como reparado (`3 → 1`) o irreparable (`3 → 4`, estado terminal). |
| `5` | **Reportes y estadísticas** | Resumen en consola (`reporte(std::ostream&)`) y exportación individual o conjunta de 4 archivos `.txt`. |
| `6` / `0` | **Guardar / Salir** | Respaldo manual en disco (`guardarDatos()`) y cierre controlado del programa. |

```text
Disponible (1) ──prestar──▶ Prestado (2) ──devolver sin daño──▶ Disponible (1)
      │                          │
      │ envío preventivo         │ devolver con daño
      ▼                          ▼
En mantenimiento (3) ◀───────────┘
  ├── reparado ──────▶ Disponible (1)
  └── irreparable ───▶ Fuera de servicio (4)  [estado terminal]
```

---

## Persistencia e integridad de datos

El sistema guarda automáticamente tras cada modificación en tres archivos de texto plano:
- `equipos.txt` — cantidad `N`, seguida de `<codigo> <estado>` y `<nombre>` en líneas separadas (admite nombres con espacios).
- `estudiantes.txt` — cantidad `N`, seguida de `<codigo>` y `<nombre>`.
- `prestamos.txt` — cantidad `N`, seguida de `<codigoEquipo> <codigoEstudiante> <activo> <devueltoConDanio>`.

Al arrancar (`main.cpp`), `Laboratorio::cargarDatos()` aplica **cinco verificaciones antes de habilitar el menú**:
1. **Existencia atómica:** arranca vacío si no existe ninguno de los 3 archivos; si falta 1 o 2, aborta.
2. **Rango y unicidad:** códigos estrictamente positivos (`> 0`), sin duplicados, estados en `1..4` y nombres no vacíos.
3. **Integridad referencial:** todo préstamo debe referenciar un equipo y un estudiante existentes, sin préstamos activos duplicados ni activos con daño.
4. **Lectura exhaustiva:** rechaza datos basura residuales tras leer los `N` registros declarados.
5. **Consistencia cruzada:** exige equivalencia exacta entre `Equipo::estado == 2` y la existencia de un préstamo activo. Si falla cualquier verificación, `main()` termina con código `1` sin sobrescribir archivos en disco.

Los reportes exportables (`Reporte_Equipos.txt`, `Prestamos_Pendientes.txt`, `Reporte_Mantenimiento.txt` y `Reporte_General.txt`) se generan bajo demanda desde el módulo 5.

> **Alcance:** el sistema no incluye fechas de vencimiento, multas ni contraseñas. El término *«préstamos pendientes»* designa préstamos actualmente activos (`activo == true`).

---

## Estructura del repositorio

```text
LabControl-UNI/
├── codigo/
│   ├── LabControl.cpp                        # Todo el programa en un solo archivo (509 líneas)
│   └── modular/
│       ├── compilar.bat                      # Script de compilación en Windows (MinGW g++)
│       ├── include/
│       │   ├── Validacion.h                  # Lectura segura con std::getline (dígito a dígito)
│       │   ├── Equipo.h                      # Clase Equipo
│       │   ├── Estudiante.h                  # Clase Estudiante
│       │   ├── Prestamo.h                    # Clase Prestamo
│       │   └── Laboratorio.h                 # Controlador, menús, persistencia y reportes
│       └── src/
│           └── main.cpp                      # Punto de entrada (12 líneas)
├── informe/
│   └── Informe_Tecnico_LabControl_UNI.pdf    # Informe técnico completo del proyecto (7 páginas A4)
└── docs/                                     # Presentación interactiva web (HTML/CSS/JS offline)
    ├── index.html
    └── assets/UML_LabControl_UNI.svg
```

---

## Compilación y ejecución

Verificado con **GCC / MinGW-w64 (`g++ 15.2.0`)** con banderas estrictas (`0` errores y `0` advertencias):

### Por cabeceras `.h` (`codigo/modular/`)
```bash
cd codigo/modular
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static -Iinclude src/main.cpp -o LabControl.exe
./LabControl.exe
```
En Windows también puede ejecutarse [`codigo/modular/compilar.bat`](codigo/modular/compilar.bat).

### En un solo archivo (`codigo/LabControl.cpp`)
```bash
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static codigo/LabControl.cpp -o LabControl.exe
./LabControl.exe
```

### Presentación interactiva
Puede abrirse en línea en [minilux0.github.io/LabControl-UNI](https://minilux0.github.io/LabControl-UNI/) o localmente abriendo [`docs/index.html`](docs/index.html) en cualquier navegador moderno (funciona completamente sin conexión).

---

## Integrantes

| # | Integrante | Código UNI | Bloque | Responsabilidad |
| :---: | :--- | :---: | :---: | :--- |
| 1 | Jesús Rodolfo Vera Vivanco | `20252703K` | Diap. 1–3 | Planteamiento del problema, objetivos, alcance e integración |
| 2 | Piero Alejandro Sánchez Feril | `20251629A` | Diap. 4–5 | Módulos del menú principal, máquina de estados y validaciones |
| 3 | Gerald Geordano Casañe Ramírez | `20251368C` | Diap. 6–8 | Diseño POO, diagrama UML y persistencia con validación cruzada |
| 4 | Sebastián Enrique Tarazona Chaico | `20251617C` | Diap. 9–11 | Matriz de pruebas, demostración en consola, reportes y conclusiones |
