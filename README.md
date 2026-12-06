# LabControl UNI

Sistema de consola en **C++17** para el control de inventario, préstamos, devoluciones, mantenimiento y reportes de equipos de un laboratorio universitario.

Proyecto del curso **Fundamentos de Programación (POO en C++)** — Universidad Nacional de Ingeniería (UNI).

- **Ver la presentación en línea:** https://minilux0.github.io/LabControl-UNI/
- **Descargar todo (ZIP):** clic en el botón verde **Code → Download ZIP** arriba a la derecha.

---

## Integrantes y reparto de la exposición

| Bloque | Integrante | Código | Diapositivas | Tema | Tiempo aprox. |
| :---: | :--- | :---: | :---: | :--- | :---: |
| 1 | Jesús Rodolfo Vera Vivanco | `20252703K` | 1 – 3 | Portada, problema, objetivo y alcance | 2 min 30 s |
| 2 | Piero Alejandro Sánchez Feril | `20251629A` | 4 – 5 | Menú principal, 5 módulos y estados de equipo | 2 min 30 s |
| 3 | Gerald Geordano Casañe Ramírez | `20251368C` | 6 – 8 | Diseño POO (4 clases), UML y persistencia | 3 min |
| 4 | Sebastián Enrique Tarazona Chaico | `20251617C` | 9 – 11 | Pruebas, reportes, demo en vivo y conclusiones | 3 min |

---

## Estructura del repositorio

```text
LabControl-UNI/
├── docs/                   # Presentación interactiva (funciona sin internet)
│   └── index.html          # Abrir en cualquier navegador (Edge, Chrome, Firefox)
├── guion/
│   ├── Guion_Exposicion.pdf    # Guion completo por integrante (listo para imprimir/celular)
│   └── Guion_Exposicion.html   # Versión editable del guion
├── demo/
│   ├── LabControl_2.exe    # Ejecutable compilado para Windows (listo para la demo)
│   └── RESET_DEMO.bat      # Limpia los .txt antes de empezar la demostración
├── codigo/
│   ├── LabControl_2.cpp    # Código fuente completo en un solo archivo (509 líneas)
│   └── modular/            # Versión separada en headers (include/, src/, compilar.bat)
├── diagramas/
│   ├── UML_LabControl_UNI_Mejorado.png
│   └── UML_LabControl_UNI_Mejorado.svg
└── ejemplos_reportes/      # Archivos TXT de respaldo generados tras la demo
```

---

## Cómo usar la presentación

1. Descarga el repositorio (**Code → Download ZIP**) y descomprime la carpeta (o ábrela directo desde el enlace de GitHub Pages).
2. Abre [`docs/index.html`](docs/index.html) en Chrome o Edge. Todas las fuentes e imágenes están en local, así que **no necesita internet** en el salón.
3. Atajos de teclado útiles durante la exposición:
   - **`F`** — Pantalla completa
   - **`→` / `←`** (o `Espacio`) — Siguiente / anterior diapositiva
   - **`G`** — Abrir mapa para saltar directo a cualquier diapositiva
   - **`Esc`** — Cerrar cualquier vista ampliada (UML, código o reportes)
   - **`Alt + Tab`** — Cambiar a la ventana de consola `LabControl_2.exe` en la diapositiva 10

---

## Preparación para la demo en vivo (Diapositiva 10)

Antes de exponer:
1. Entra a la carpeta `demo/` y ejecuta **`RESET_DEMO.bat`** para borrar cualquier `.txt` de pruebas anteriores.
2. Abre **`LabControl_2.exe`** y déjalo listo detrás del navegador.
3. **Importante:** los códigos de equipo y estudiante son enteros positivos (`leerEntero()` solo acepta dígitos). Usa los datos de la guía y **no** códigos UNI con letra al final:
   - Equipos: `101`, `102`, `103`
   - Estudiantes: `202501` (Ana Torres), `202502` (Luis Paredes)

### Secuencia rápida de los 7 pasos
1. **Registrar inventario y alumnos:** probar `'abc'` (error controlado), luego registrar `101–103` (`1 → 1`) y `202501`, `202502` (`2 → 1`).
2. **Realizar 2 préstamos (`3 → 1`):** `101` a `202501` y `102` a `202502`.
3. **Validar rechazo (`3 → 1`):** intentar prestar `101` otra vez → `"Equipo no disponible"`.
4. **Devolver con daño (`3 → 2`):** devolver `102` con Opción `2` (Con daño) → pasa a *En mantenimiento*.
5. **Exportar reportes (`5 → 6`):** genera los 4 archivos TXT de una vez.
6. **Probar persistencia:** salir con `0`, reabrir `LabControl_2.exe` y listar equipos (`1 → 2`).
7. **Mostrar reportes:** abrir `Prestamos_Pendientes.txt` y `Reporte_Mantenimiento.txt` en el Bloc de Notas.

---

## Compilación desde el código fuente

El proyecto usa solo bibliotecas estándar de C++17 (`iostream`, `string`, `vector`, `fstream`), sin dependencias externas.

**Versión de un archivo:**
```bash
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static codigo/LabControl_2.cpp -o LabControl_2.exe
```

**Versión modular:**
```bash
cd codigo/modular
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static -Iinclude src/main.cpp -o LabControl_UNI.exe
```
(En Windows también puedes ejecutar `codigo/modular/compilar.bat`).

---

## Guion para el equipo

Cada integrante tiene su bloque, acciones en pantalla y respuestas a posibles preguntas del profesor en [`guion/Guion_Exposicion.pdf`](guion/Guion_Exposicion.pdf).
