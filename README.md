# LabControl UNI

Programa de consola en **C++17** para controlar los equipos de un laboratorio universitario: inventario, préstamos, devoluciones, mantenimiento y reportes. Es el proyecto del curso **Fundamentos de Programación (POO en C++)** de la **Universidad Nacional de Ingeniería (UNI)**.

- **Presentación interactiva:** https://minilux0.github.io/LabControl-UNI/
- **Descargar todo:** botón verde **Code → Download ZIP**.

---

## ¿Qué hace el programa?

El encargado del laboratorio lo usa desde un menú de consola con números:

| Opción | Módulo | Para qué sirve |
| :---: | :--- | :--- |
| 1 | Gestión de equipos | Registrar, listar, consultar, cambiar el nombre y eliminar equipos. |
| 2 | Gestión de estudiantes | Registrar alumnos y ver el historial de préstamos de cada uno. |
| 3 | Préstamos y devoluciones | Prestar un equipo y registrar su devolución (con o sin daño). |
| 4 | Gestión de mantenimiento | Mandar un equipo a revisión y marcarlo como reparado o irreparable. |
| 5 | Reportes y estadísticas | Ver estadísticas en pantalla y exportar los 4 reportes a archivos `.txt`. |
| 6 | Guardar datos | Guardar manualmente (también se guarda solo tras cada cambio). |
| 0 | Salir | Cerrar el programa. |

### Los 4 estados de un equipo

```text
Disponible ──prestar──▶ Prestado ──devolver sin daño──▶ Disponible
                           │
                  devolver con daño
                           ▼
Disponible ◀─reparado── En mantenimiento ──irreparable──▶ Fuera de servicio
```

- Solo se puede prestar un equipo que está **Disponible**.
- Un equipo **Prestado** no se puede mandar a mantenimiento ni eliminar.
- **Fuera de servicio** es un estado final: ya no se presta, pero se conserva su historial.

### Reglas que el programa cuida

- Los códigos de equipos y estudiantes son **números mayores que 0** y no se pueden repetir.
- Si se escriben letras donde va un número, el programa lo rechaza y vuelve a preguntar.
- No se puede eliminar un equipo que ya tiene préstamos en el historial.
- Los datos se guardan en `equipos.txt`, `estudiantes.txt` y `prestamos.txt` y se recuperan al abrir el programa.
- Si falta un archivo o los datos no cuadran, el programa se detiene y **no sobrescribe nada**.

> No incluye fechas de vencimiento, multas ni contraseñas. «Préstamos pendientes» significa préstamos que siguen activos.

---

## Estructura del repositorio

```text
LabControl-UNI/
├── docs/                       Presentación interactiva (funciona sin internet)
│   └── index.html              Abrir en Chrome o Edge
├── guion/
│   ├── Guion_Exposicion.pdf    Guion por integrante (para imprimir o ver en el celular)
│   └── Guion_Exposicion.html   Versión editable del guion
├── demo/
│   ├── LabControl.exe          Programa compilado para Windows (para la demo)
│   └── RESET_DEMO.bat          Borra los .txt de pruebas anteriores
├── codigo/
│   ├── LabControl.cpp          Código completo en un solo archivo (509 líneas)
│   └── modular/                La misma lógica separada en archivos .h (include/, src/)
├── diagramas/
│   ├── UML_LabControl_UNI.svg  Diagrama de clases (vectorial)
│   └── UML_LabControl_UNI.png  Diagrama de clases (imagen)
└── ejemplos_reportes/          Ejemplos de los .txt generados por el programa
```

---

## Cómo ver la presentación

1. Descarga el repositorio y abre [`docs/index.html`](docs/index.html) en Chrome o Edge. No necesita internet.
2. Atajos de teclado:

| Tecla | Acción |
| :---: | :--- |
| `→` / `←` o `Espacio` | Diapositiva siguiente / anterior |
| `F` | Pantalla completa |
| `G` | Mapa para saltar a cualquier diapositiva |
| `T` | Cambiar entre modo Papel (claro) y Chasis (oscuro) |
| `Esc` | Cerrar una vista ampliada |
| `Alt + Tab` | Pasar a la consola `LabControl.exe` durante la diapositiva 10 |

---

## Cómo preparar la demo en vivo (diapositiva 10)

1. Entra a `demo/` y ejecuta **`RESET_DEMO.bat`** para empezar sin datos previos.
2. Abre **`LabControl.exe`** y déjalo detrás del navegador.
3. Usa solo códigos numéricos:
   - Equipos: `101`, `102`, `103`
   - Estudiantes: `202501` (Ana Torres) y `202502` (Luis Paredes)

**Secuencia sugerida:**

| Paso | Qué hacer | Teclas |
| :---: | :--- | :--- |
| 1 | Escribir `abc` como código (lo rechaza), luego registrar 3 equipos y 2 alumnos | `1→1` y `2→1` |
| 2 | Prestar el `101` a `202501` y el `102` a `202502` | `3→1` |
| 3 | Intentar prestar el `101` otra vez (responde «Equipo no disponible») | `3→1` |
| 4 | Devolver el `102` con daño (pasa solo a mantenimiento) | `3→2`, opción `2` |
| 5 | Generar los 4 reportes de una vez | `5→6` |
| 6 | Salir con `0`, reabrir y comprobar que los datos siguen ahí | `0`, luego `1→2` |
| 7 | Abrir `Prestamos_Pendientes.txt` y `Reporte_Mantenimiento.txt` | Bloc de notas |

---

## Cómo compilar

Solo usa la biblioteca estándar de C++17, sin instalar nada más. Necesitas `g++`.

**Versión de un solo archivo** (desde la raíz del repositorio):

```bash
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static codigo/LabControl.cpp -o LabControl.exe
```

**Versión modular:**

```bash
cd codigo/modular
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static -Iinclude src/main.cpp -o LabControl.exe
```

En Windows también puedes ejecutar `codigo/modular/compilar.bat`.

---

## Diseño del programa (POO)

Cuatro clases, sin herencia porque ninguna es un tipo de otra:

| Clase | Rol |
| :--- | :--- |
| `Equipo` | Datos de un equipo: código, nombre y estado. |
| `Estudiante` | Datos de un alumno: código y nombre. |
| `Prestamo` | Un préstamo: código del equipo, código del estudiante, si sigue activo y si se devolvió con daño. |
| `Laboratorio` | Coordina todo: guarda las listas (`vector`) de equipos, estudiantes y préstamos, y contiene los menús, el guardado y los reportes. |

- `Laboratorio` **contiene** las tres listas (composición).
- `Prestamo` se conecta con el equipo y el alumno mediante su **código**, no con punteros.

---

## Integrantes y exposición

| Orden | Integrante | Código | Diapositivas | Tema | Tiempo |
| :---: | :--- | :---: | :---: | :--- | :---: |
| 1 | Jesús Rodolfo Vera Vivanco | `20252703K` | 1 – 3 | Portada, problema, objetivo y alcance | 1 min 15 s |
| 2 | Piero Alejandro Sánchez Feril | `20251629A` | 4 – 5 | Menú, módulos y estados del equipo | 1 min 15 s |
| 3 | Gerald Geordano Casañe Ramírez | `20251368C` | 6 – 8 | Diseño POO, UML y persistencia | 1 min 35 s |
| 4 | Sebastián Enrique Tarazona Chaico | `20251617C` | 9 – 11 | Pruebas, demo en vivo y conclusiones | 2 min 10 s |

El guion completo con las acciones en pantalla y las respuestas a posibles preguntas está en [`guion/Guion_Exposicion.pdf`](guion/Guion_Exposicion.pdf).
