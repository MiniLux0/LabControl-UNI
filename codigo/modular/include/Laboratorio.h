#ifndef LABORATORIO_H
#define LABORATORIO_H

#include <fstream>
#include <iostream>
#include <string>
#include <vector>

#include "Equipo.h"
#include "Estudiante.h"
#include "Prestamo.h"
#include "Validacion.h"

class Laboratorio {
private:
    // Rutas centralizadas (cero rutas hardcodeadas dispersas en métodos)
    static constexpr const char* ARCH_EQUIPOS       = "equipos.txt";
    static constexpr const char* ARCH_ESTUDIANTES   = "estudiantes.txt";
    static constexpr const char* ARCH_PRESTAMOS     = "prestamos.txt";
    static constexpr const char* REP_EQUIPOS        = "Reporte_Equipos.txt";
    static constexpr const char* REP_PENDIENTES     = "Prestamos_Pendientes.txt";
    static constexpr const char* REP_MANTENIMIENTO  = "Reporte_Mantenimiento.txt";
    static constexpr const char* REP_GENERAL        = "Reporte_General.txt";

    std::vector<Equipo> equipos;
    std::vector<Estudiante> estudiantes;
    std::vector<Prestamo> prestamos;

    int buscarEquipo(int codigo) const {
        for (size_t i = 0; i < equipos.size(); i++)
            if (equipos[i].getCodigo() == codigo) return static_cast<int>(i);
        return -1;
    }

    int buscarEstudiante(int codigo) const {
        for (size_t i = 0; i < estudiantes.size(); i++)
            if (estudiantes[i].getCodigo() == codigo) return static_cast<int>(i);
        return -1;
    }

    int buscarPrestamoActivo(int codigo) const {
        for (size_t i = 0; i < prestamos.size(); i++)
            if (prestamos[i].getCodigoEquipo() == codigo && prestamos[i].getActivo())
                return static_cast<int>(i);
        return -1;
    }

public:
    Laboratorio() = default;

    void registrarEquipo() {
        int c = Validacion::leerEntero("Codigo del equipo: ");
        if (c == 0 || buscarEquipo(c) != -1) {
            std::cout << "Codigo invalido o duplicado.\n";
            return;
        }
        std::string n = Validacion::leerNombre("Nombre del equipo: ");
        if (n.empty()) return;
        equipos.emplace_back(c, n);
        if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        std::cout << "Equipo registrado.\n";
    }

    void listarEquipos(bool soloDisponibles) const {
        bool encontrado = false;
        for (const auto& eq : equipos) {
            if (!soloDisponibles || eq.getEstado() == 1) {
                eq.mostrarDatos();
                encontrado = true;
            }
        }
        if (!encontrado) std::cout << "No hay equipos para mostrar.\n";
    }

    void consultarEquipo() const {
        int i = buscarEquipo(Validacion::leerEntero("Codigo del equipo: "));
        if (i == -1) std::cout << "Equipo inexistente.\n";
        else equipos[i].mostrarDatos();
    }

    void modificarEquipo() {
        int i = buscarEquipo(Validacion::leerEntero("Codigo del equipo: "));
        if (i == -1) { std::cout << "Equipo inexistente.\n"; return; }
        std::string n = Validacion::leerNombre("Nuevo nombre: ");
        if (n.empty()) return;
        equipos[i].setNombre(n);
        if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        std::cout << "Equipo modificado.\n";
    }

    void eliminarEquipo() {
        int c = Validacion::leerEntero("Codigo del equipo: ");
        int i = buscarEquipo(c);
        if (i == -1) { std::cout << "Equipo inexistente.\n"; return; }
        for (const auto& p : prestamos) {
            if (p.getCodigoEquipo() == c) {
                std::cout << "No se puede eliminar un equipo con historial de prestamos.\n";
                return;
            }
        }
        equipos.erase(equipos.begin() + i);
        if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        std::cout << "Equipo eliminado.\n";
    }

    void registrarEstudiante() {
        int c = Validacion::leerEntero("Codigo del estudiante: ");
        if (c == 0 || buscarEstudiante(c) != -1) {
            std::cout << "Codigo invalido o duplicado.\n";
            return;
        }
        std::string n = Validacion::leerNombre("Nombre del estudiante: ");
        if (n.empty()) return;
        estudiantes.emplace_back(c, n);
        if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        std::cout << "Estudiante registrado.\n";
    }

    void listarEstudiantes() const {
        if (estudiantes.empty()) std::cout << "No hay estudiantes registrados.\n";
        for (const auto& est : estudiantes) est.mostrarDatos();
    }

    void historialEstudiante() const {
        int c = Validacion::leerEntero("Codigo del estudiante: ");
        int i = buscarEstudiante(c);
        if (i == -1) { std::cout << "Estudiante inexistente.\n"; return; }
        std::cout << "Historial de " << estudiantes[i].getNombre() << ":\n";
        bool encontrado = false;
        for (const auto& p : prestamos) {
            if (p.getCodigoEstudiante() == c) {
                p.mostrarDatos();
                encontrado = true;
            }
        }
        if (!encontrado) std::cout << "Sin prestamos registrados.\n";
    }

    void realizarPrestamo() {
        int c = Validacion::leerEntero("Codigo del equipo: ");
        int i = buscarEquipo(c);
        if (i == -1) { std::cout << "Equipo inexistente.\n"; return; }
        if (equipos[i].getEstado() != 1) { std::cout << "Equipo no disponible.\n"; return; }
        int a = Validacion::leerEntero("Codigo del estudiante: ");
        if (buscarEstudiante(a) == -1) { std::cout << "Estudiante inexistente.\n"; return; }
        prestamos.emplace_back(c, a);
        equipos[i].setEstado(2);
        if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        std::cout << "Prestamo realizado.\n";
    }

    void devolverEquipo() {
        int c = Validacion::leerEntero("Codigo del equipo: ");
        int i = buscarEquipo(c);
        int p = buscarPrestamoActivo(c);
        if (i == -1 || p == -1) {
            std::cout << "No existe un prestamo activo para ese equipo.\n";
            return;
        }
        std::cout << "1. Sin danio\n2. Con danio\n";
        int opcion = Validacion::leerEntero("Estado de devolucion: ");
        if (opcion != 1 && opcion != 2) { std::cout << "Opcion invalida.\n"; return; }
        prestamos[p].finalizarPrestamo(opcion == 2);
        equipos[i].setEstado(opcion == 1 ? 1 : 3);
        if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        std::cout << "Devolucion registrada.\n";
    }

    void listarPrestamos(bool soloActivos) const {
        bool encontrado = false;
        for (const auto& p : prestamos) {
            if (!soloActivos || p.getActivo()) {
                p.mostrarDatos();
                encontrado = true;
            }
        }
        if (!encontrado) std::cout << "No hay prestamos para mostrar.\n";
    }

    void gestionarMantenimiento() {
        int i = buscarEquipo(Validacion::leerEntero("Codigo del equipo: "));
        if (i == -1) { std::cout << "Equipo inexistente.\n"; return; }
        int estado = equipos[i].getEstado();
        if (estado == 2 || estado == 4) {
            std::cout << "No se puede cambiar el estado de este equipo.\n";
            return;
        }
        if (estado == 1) {
            equipos[i].setEstado(3);
            if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
            std::cout << "Equipo enviado a mantenimiento.\n";
        } else {
            std::cout << "1. Reparado\n2. Irreparable\n";
            int op = Validacion::leerEntero("Resultado: ");
            if (op == 1) equipos[i].setEstado(1);
            else if (op == 2) equipos[i].setEstado(4);
            else { std::cout << "Opcion invalida.\n"; return; }
            if (!guardarDatos()) std::cout << "Cambios en memoria; revise los archivos antes de salir.\n";
            std::cout << "Estado actualizado.\n";
        }
    }

    void reporte(std::ostream& salida) const {
        int disponibles = 0, prestados = 0, mantenimiento = 0, fuera = 0;
        for (const auto& eq : equipos) {
            int e = eq.getEstado();
            if (e == 1) disponibles++;
            else if (e == 2) prestados++;
            else if (e == 3) mantenimiento++;
            else if (e == 4) fuera++;
        }
        salida << "\n--- REPORTE GENERAL ---\n";
        salida << "Total de equipos: " << equipos.size() << '\n';
        salida << "Disponibles: " << disponibles << '\n';
        salida << "Prestados: " << prestados << '\n';
        salida << "En mantenimiento: " << mantenimiento << '\n';
        salida << "Fuera de servicio: " << fuera << '\n';
        salida << "Estudiantes registrados: " << estudiantes.size() << '\n';
        salida << "Prestamos realizados: " << prestamos.size() << '\n';
        if (!equipos.empty()) {
            int decimas = static_cast<int>((1000.0 * disponibles / equipos.size()) + 0.5);
            salida << "Disponibilidad: " << (decimas / 10) << '.' << (decimas % 10) << "%\n";
        } else {
            salida << "Disponibilidad: sin equipos\n";
        }

        int maximo = 0;
        std::vector<int> cantidad(equipos.size(), 0);
        for (size_t i = 0; i < equipos.size(); i++) {
            for (const auto& p : prestamos)
                if (p.getCodigoEquipo() == equipos[i].getCodigo()) cantidad[i]++;
            if (cantidad[i] > maximo) maximo = cantidad[i];
        }
        if (maximo > 0) {
            salida << "Equipos mas solicitados (" << maximo << " prestamos):\n";
            for (size_t i = 0; i < equipos.size(); i++)
                if (cantidad[i] == maximo)
                    salida << equipos[i].getCodigo() << " | " << equipos[i].getNombre() << '\n';
        } else {
            salida << "Sin historial de prestamos.\n";
        }
    }

    bool guardarDatos() const {
        std::ofstream ae(ARCH_EQUIPOS), as(ARCH_ESTUDIANTES), ap(ARCH_PRESTAMOS);
        if (!ae || !as || !ap) {
            std::cout << "ERROR: No se pudieron abrir todos los archivos de datos.\n";
            return false;
        }
        ae << equipos.size() << '\n';
        for (const auto& eq : equipos)
            ae << eq.getCodigo() << ' ' << eq.getEstado() << '\n' << eq.getNombre() << '\n';

        as << estudiantes.size() << '\n';
        for (const auto& est : estudiantes)
            as << est.getCodigo() << '\n' << est.getNombre() << '\n';

        ap << prestamos.size() << '\n';
        for (const auto& p : prestamos)
            ap << p.getCodigoEquipo() << ' ' << p.getCodigoEstudiante()
               << ' ' << p.getActivo() << ' ' << p.getDevueltoConDanio() << '\n';

        ae.close(); as.close(); ap.close();
        if (!ae || !as || !ap) {
            std::cout << "ERROR: No se guardaron correctamente todos los datos.\n";
            return false;
        }
        return true;
    }

    bool cargarDatos() {
        std::ifstream ae(ARCH_EQUIPOS), as(ARCH_ESTUDIANTES), ap(ARCH_PRESTAMOS);
        if (!ae && !as && !ap) {
            std::cout << "No se encontraron archivos de datos. Registro inicial vacio.\n";
            return true;
        }
        if (!ae || !as || !ap) return false;

        int cantidad, c, e, a, activo, danio;
        std::string n, resto;

        if (!(ae >> cantidad) || cantidad < 0) return false;
        for (int i = 0; i < cantidad; i++) {
            if (!(ae >> c >> e) || c <= 0 || e < 1 || e > 4 || buscarEquipo(c) != -1) return false;
            std::getline(ae, resto);
            if (resto.find_first_not_of(" \t\r") != std::string::npos ||
                !std::getline(ae, n) || n.find_first_not_of(" \t\r") == std::string::npos) return false;
            equipos.emplace_back(c, n, e);
        }

        if (!(as >> cantidad) || cantidad < 0) return false;
        for (int i = 0; i < cantidad; i++) {
            if (!(as >> c) || c <= 0 || buscarEstudiante(c) != -1) return false;
            std::getline(as, resto);
            if (resto.find_first_not_of(" \t\r") != std::string::npos ||
                !std::getline(as, n) || n.find_first_not_of(" \t\r") == std::string::npos) return false;
            estudiantes.emplace_back(c, n);
        }

        if (!(ap >> cantidad) || cantidad < 0) return false;
        for (int i = 0; i < cantidad; i++) {
            if (!(ap >> e >> a >> activo >> danio)) return false;
            if (buscarEquipo(e) == -1 || buscarEstudiante(a) == -1 ||
                activo < 0 || activo > 1 || danio < 0 || danio > 1) return false;
            if (activo && (danio || buscarPrestamoActivo(e) != -1)) return false;
            Prestamo p(e, a);
            if (!activo) p.finalizarPrestamo(danio == 1);
            prestamos.push_back(p);
        }

        if (ae >> resto || as >> resto || ap >> resto) return false;
        for (const auto& eq : equipos) {
            bool prestado = buscarPrestamoActivo(eq.getCodigo()) != -1;
            if (prestado != (eq.getEstado() == 2)) return false;
        }
        std::cout << "Datos recuperados correctamente.\n";
        return true;
    }

    void exportarEquipos() const {
        std::ofstream archivo(REP_EQUIPOS);
        if (!archivo) { std::cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI - INVENTARIO\nCodigo | Equipo | Estado | Total de prestamos\n";
        for (const auto& eq : equipos) {
            int cantidad = 0;
            for (const auto& p : prestamos)
                if (p.getCodigoEquipo() == eq.getCodigo()) cantidad++;
            archivo << eq.getCodigo() << " | " << eq.getNombre() << " | "
                    << eq.getEstadoTexto() << " | " << cantidad << '\n';
        }
        archivo << "Total de equipos: " << equipos.size() << '\n';
        archivo.close();
        std::cout << (archivo ? std::string("Generado: ") + REP_EQUIPOS + "\n" : "Error al escribir el reporte.\n");
    }

    void exportarPendientes() const {
        std::ofstream archivo(REP_PENDIENTES);
        if (!archivo) { std::cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI - PRESTAMOS PENDIENTES\n";
        int cantidad = 0;
        for (const auto& p : prestamos) {
            if (p.getActivo()) {
                int e = buscarEquipo(p.getCodigoEquipo());
                int a = buscarEstudiante(p.getCodigoEstudiante());
                cantidad++;
                archivo << "\nEstudiante: " << estudiantes[a].getNombre() << " | Codigo: " << estudiantes[a].getCodigo()
                        << "\nEquipo: " << equipos[e].getNombre() << " | Codigo: " << equipos[e].getCodigo() << '\n';
            }
        }
        archivo << "\nTotal de prestamos pendientes: " << cantidad << '\n';
        archivo.close();
        std::cout << (archivo ? std::string("Generado: ") + REP_PENDIENTES + "\n" : "Error al escribir el reporte.\n");
    }

    void exportarMantenimiento() const {
        std::ofstream archivo(REP_MANTENIMIENTO);
        if (!archivo) { std::cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI - MANTENIMIENTO\n";
        int cantidad = 0;
        for (const auto& eq : equipos) {
            if (eq.getEstado() == 3 || eq.getEstado() == 4) {
                archivo << eq.getCodigo() << " | " << eq.getNombre() << " | " << eq.getEstadoTexto() << '\n';
                cantidad++;
            }
        }
        archivo << "Total de equipos no operativos: " << cantidad << '\n';
        archivo.close();
        std::cout << (archivo ? std::string("Generado: ") + REP_MANTENIMIENTO + "\n" : "Error al escribir el reporte.\n");
    }

    void exportarReporteGeneral() const {
        std::ofstream archivo(REP_GENERAL);
        if (!archivo) { std::cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI\n";
        reporte(archivo);
        archivo.close();
        std::cout << (archivo ? std::string("Generado: ") + REP_GENERAL + "\n" : "Error al escribir el reporte.\n");
    }

    void menuEquipos() {
        int op;
        do {
            std::cout << "\n--- EQUIPOS ---\n1. Registrar\n2. Listar todos\n3. Listar disponibles\n4. Consultar\n5. Modificar nombre\n6. Eliminar\n0. Volver\n";
            op = Validacion::leerEntero("Opcion: ");
            switch (op) {
                case 1: registrarEquipo(); break;
                case 2: listarEquipos(false); break;
                case 3: listarEquipos(true); break;
                case 4: consultarEquipo(); break;
                case 5: modificarEquipo(); break;
                case 6: eliminarEquipo(); break;
                case 0: break;
                default: std::cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }

    void menuEstudiantes() {
        int op;
        do {
            std::cout << "\n--- ESTUDIANTES ---\n1. Registrar\n2. Listar\n3. Historial de prestamos\n0. Volver\n";
            op = Validacion::leerEntero("Opcion: ");
            switch (op) {
                case 1: registrarEstudiante(); break;
                case 2: listarEstudiantes(); break;
                case 3: historialEstudiante(); break;
                case 0: break;
                default: std::cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }

    void menuPrestamos() {
        int op;
        do {
            std::cout << "\n--- PRESTAMOS ---\n1. Realizar prestamo\n2. Devolver equipo\n3. Listar activos\n4. Historial general\n0. Volver\n";
            op = Validacion::leerEntero("Opcion: ");
            switch (op) {
                case 1: realizarPrestamo(); break;
                case 2: devolverEquipo(); break;
                case 3: listarPrestamos(true); break;
                case 4: listarPrestamos(false); break;
                case 0: break;
                default: std::cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }

    void menuReportes() const {
        int op;
        do {
            std::cout << "\n--- REPORTES ---\n1. Estadisticas en pantalla\n2. Exportar inventario\n3. Exportar pendientes\n4. Exportar mantenimiento\n5. Exportar reporte general\n6. Generar todos los reportes\n0. Volver\n";
            op = Validacion::leerEntero("Opcion: ");
            switch (op) {
                case 1: reporte(std::cout); break;
                case 2: exportarEquipos(); break;
                case 3: exportarPendientes(); break;
                case 4: exportarMantenimiento(); break;
                case 5: exportarReporteGeneral(); break;
                case 6: exportarEquipos(); exportarPendientes(); exportarMantenimiento(); exportarReporteGeneral(); break;
                case 0: break;
                default: std::cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }

    void menu() {
        int op;
        do {
            std::cout << "\n================================\n         LABCONTROL UNI\n================================\n";
            std::cout << "1. Gestion de equipos\n2. Gestion de estudiantes\n3. Prestamos y devoluciones\n4. Gestion de mantenimiento\n5. Reportes y estadisticas\n6. Guardar datos\n0. Salir\n";
            op = Validacion::leerEntero("Opcion: ");
            switch (op) {
                case 1: menuEquipos(); break;
                case 2: menuEstudiantes(); break;
                case 3: menuPrestamos(); break;
                case 4: gestionarMantenimiento(); break;
                case 5: menuReportes(); break;
                case 6: if (guardarDatos()) std::cout << "Datos guardados.\n"; break;
                case 0: std::cout << "Fin del programa.\n"; break;
                default: std::cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }
};

#endif
