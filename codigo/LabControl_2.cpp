#include <iostream>
#include <string>
#include <vector>
#include <fstream>
using namespace std;

int leerEntero(string mensaje) {
    string texto;
    while (true) {
        cout << mensaje;
        if (!getline(cin, texto)) return 0;
        int numero = 0;
        bool valido = !texto.empty() && texto.size() <= 9;
        for (int i = 0; i < (int)texto.size() && valido; i++) {
            if (texto[i] < '0' || texto[i] > '9') valido = false;
            else numero = numero * 10 + texto[i] - '0';
        }
        if (valido) return numero;
        cout << "Ingrese un numero entero no negativo (maximo 9 digitos).\n";
    }
}

string leerNombre(string mensaje) {
    string nombre;
    while (true) {
        cout << mensaje;
        if (!getline(cin, nombre)) return "";
        if (nombre.find_first_not_of(" \t") != string::npos) return nombre;
        cout << "El texto no puede estar vacio.\n";
    }
}

class Equipo {
private:
    int codigo;
    string nombre;
    int estado;
public:
    Equipo(int c = 0, string n = "", int e = 1) {
        codigo = c;
        nombre = n;
        estado = e;
    }
    int getCodigo() { return codigo; }
    string getNombre() { return nombre; }
    int getEstado() { return estado; }
    void setNombre(string n) { nombre = n; }
    void setEstado(int e) { estado = e; }
    string getEstadoTexto() {
        if (estado == 1) return "Disponible";
        if (estado == 2) return "Prestado";
        if (estado == 3) return "En mantenimiento";
        return "Fuera de servicio";
    }
    void mostrarDatos() {
        cout << codigo << " | " << nombre << " | " << getEstadoTexto() << endl;
    }
};

class Estudiante {
private:
    int codigo;
    string nombre;
public:
    Estudiante(int c = 0, string n = "") {
        codigo = c;
        nombre = n;
    }
    int getCodigo() { return codigo; }
    string getNombre() { return nombre; }
    void mostrarDatos() { cout << codigo << " | " << nombre << endl; }
};

class Prestamo {
private:
    int codigoEquipo;
    int codigoEstudiante;
    bool activo;
    bool devueltoConDanio;
public:
    Prestamo(int e = 0, int a = 0) {
        codigoEquipo = e;
        codigoEstudiante = a;
        activo = e != 0 && a != 0;
        devueltoConDanio = false;
    }
    int getCodigoEquipo() { return codigoEquipo; }
    int getCodigoEstudiante() { return codigoEstudiante; }
    bool getActivo() { return activo; }
    bool getDevueltoConDanio() { return devueltoConDanio; }
    void finalizarPrestamo(bool danio) {
        activo = false;
        devueltoConDanio = danio;
    }
    void mostrarDatos() {
        cout << "Equipo: " << codigoEquipo << " | Estudiante: " << codigoEstudiante << " | ";
        if (activo) cout << "Activo";
        else if (devueltoConDanio) cout << "Devuelto con danio";
        else cout << "Devuelto sin danio";
        cout << endl;
    }
};

class Laboratorio {
private:
    vector<Equipo> equipos;
    vector<Estudiante> estudiantes;
    vector<Prestamo> prestamos;
    int buscarEquipo(int codigo) {
        for (int i = 0; i < (int)equipos.size(); i++)
            if (equipos[i].getCodigo() == codigo) return i;
        return -1;
    }
    int buscarEstudiante(int codigo) {
        for (int i = 0; i < (int)estudiantes.size(); i++)
            if (estudiantes[i].getCodigo() == codigo) return i;
        return -1;
    }
    int buscarPrestamoActivo(int codigo) {
        for (int i = 0; i < (int)prestamos.size(); i++)
            if (prestamos[i].getCodigoEquipo() == codigo && prestamos[i].getActivo()) return i;
        return -1;
    }
public:
    Laboratorio() {}

    void registrarEquipo() {
        int c = leerEntero("Codigo del equipo: ");
        if (c == 0 || buscarEquipo(c) != -1) { cout << "Codigo invalido o duplicado.\n"; return; }
        string n = leerNombre("Nombre del equipo: ");
        if (n.empty()) return;
        equipos.push_back(Equipo(c, n));
        if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        cout << "Equipo registrado.\n";
    }
    void listarEquipos(bool soloDisponibles) {
        bool encontrado = false;
        for (int i = 0; i < (int)equipos.size(); i++) {
            if (!soloDisponibles || equipos[i].getEstado() == 1) {
                equipos[i].mostrarDatos();
                encontrado = true;
            }
        }
        if (!encontrado) cout << "No hay equipos para mostrar.\n";
    }
    void consultarEquipo() {
        int i = buscarEquipo(leerEntero("Codigo del equipo: "));
        if (i == -1) cout << "Equipo inexistente.\n";
        else equipos[i].mostrarDatos();
    }
    void modificarEquipo() {
        int i = buscarEquipo(leerEntero("Codigo del equipo: "));
        if (i == -1) { cout << "Equipo inexistente.\n"; return; }
        string n = leerNombre("Nuevo nombre: ");
        if (n.empty()) return;
        equipos[i].setNombre(n);
        if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        cout << "Equipo modificado.\n";
    }
    void eliminarEquipo() {
        int c = leerEntero("Codigo del equipo: ");
        int i = buscarEquipo(c);
        if (i == -1) { cout << "Equipo inexistente.\n"; return; }
        for (int j = 0; j < (int)prestamos.size(); j++) {
            if (prestamos[j].getCodigoEquipo() == c) {
                cout << "No se puede eliminar un equipo con historial de prestamos.\n";
                return;
            }
        }
        equipos.erase(equipos.begin() + i);
        if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        cout << "Equipo eliminado.\n";
    }
    void registrarEstudiante() {
        int c = leerEntero("Codigo del estudiante: ");
        if (c == 0 || buscarEstudiante(c) != -1) { cout << "Codigo invalido o duplicado.\n"; return; }
        string n = leerNombre("Nombre del estudiante: ");
        if (n.empty()) return;
        estudiantes.push_back(Estudiante(c, n));
        if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        cout << "Estudiante registrado.\n";
    }
    void listarEstudiantes() {
        if ((int)estudiantes.size() == 0) cout << "No hay estudiantes registrados.\n";
        for (int i = 0; i < (int)estudiantes.size(); i++) estudiantes[i].mostrarDatos();
    }
    void historialEstudiante() {
        int c = leerEntero("Codigo del estudiante: ");
        int i = buscarEstudiante(c);
        if (i == -1) { cout << "Estudiante inexistente.\n"; return; }
        cout << "Historial de " << estudiantes[i].getNombre() << ":\n";
        bool encontrado = false;
        for (int j = 0; j < (int)prestamos.size(); j++) {
            if (prestamos[j].getCodigoEstudiante() == c) {
                prestamos[j].mostrarDatos();
                encontrado = true;
            }
        }
        if (!encontrado) cout << "Sin prestamos registrados.\n";
    }
    void realizarPrestamo() {
        int c = leerEntero("Codigo del equipo: ");
        int i = buscarEquipo(c);
        if (i == -1) { cout << "Equipo inexistente.\n"; return; }
        if (equipos[i].getEstado() != 1) { cout << "Equipo no disponible.\n"; return; }
        int a = leerEntero("Codigo del estudiante: ");
        if (buscarEstudiante(a) == -1) { cout << "Estudiante inexistente.\n"; return; }
        prestamos.push_back(Prestamo(c, a));
        equipos[i].setEstado(2);
        if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        cout << "Prestamo realizado.\n";
    }
    void devolverEquipo() {
        int c = leerEntero("Codigo del equipo: ");
        int i = buscarEquipo(c);
        int p = buscarPrestamoActivo(c);
        if (i == -1 || p == -1) { cout << "No existe un prestamo activo para ese equipo.\n"; return; }
        cout << "1. Sin danio\n2. Con danio\n";
        int opcion = leerEntero("Estado de devolucion: ");
        if (opcion != 1 && opcion != 2) { cout << "Opcion invalida.\n"; return; }
        prestamos[p].finalizarPrestamo(opcion == 2);
        if (opcion == 1) equipos[i].setEstado(1);
        else equipos[i].setEstado(3);
        if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
        cout << "Devolucion registrada.\n";
    }
    void listarPrestamos(bool soloActivos) {
        bool encontrado = false;
        for (int i = 0; i < (int)prestamos.size(); i++) {
            if (!soloActivos || prestamos[i].getActivo()) {
                prestamos[i].mostrarDatos();
                encontrado = true;
            }
        }
        if (!encontrado) cout << "No hay prestamos para mostrar.\n";
    }
    void gestionarMantenimiento() {
        int i = buscarEquipo(leerEntero("Codigo del equipo: "));
        if (i == -1) { cout << "Equipo inexistente.\n"; return; }
        int estado = equipos[i].getEstado();
        if (estado == 2 || estado == 4) { cout << "No se puede cambiar el estado de este equipo.\n"; return; }
        if (estado == 1) {
            equipos[i].setEstado(3);
            if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
            cout << "Equipo enviado a mantenimiento.\n";
        } else {
            cout << "1. Reparado\n2. Irreparable\n";
            int op = leerEntero("Resultado: ");
            if (op == 1) equipos[i].setEstado(1);
            else if (op == 2) equipos[i].setEstado(4);
            else { cout << "Opcion invalida.\n"; return; }
            if (!guardarDatos()) cout << "Cambios en memoria; revise los archivos antes de salir.\n";
            cout << "Estado actualizado.\n";
        }
    }
    void reporte(ostream &salida) {
        int disponibles = 0, prestados = 0, mantenimiento = 0, fuera = 0;
        for (int i = 0; i < (int)equipos.size(); i++) {
            int e = equipos[i].getEstado();
            if (e == 1) disponibles++;
            else if (e == 2) prestados++;
            else if (e == 3) mantenimiento++;
            else if (e == 4) fuera++;
        }
        salida << "\n--- REPORTE GENERAL ---\n";
        salida << "Total de equipos: " << (int)equipos.size() << endl;
        salida << "Disponibles: " << disponibles << endl;
        salida << "Prestados: " << prestados << endl;
        salida << "En mantenimiento: " << mantenimiento << endl;
        salida << "Fuera de servicio: " << fuera << endl;
        salida << "Estudiantes registrados: " << (int)estudiantes.size() << endl;
        salida << "Prestamos realizados: " << (int)prestamos.size() << endl;
        if ((int)equipos.size() > 0) salida << "Disponibilidad: " << 100.0 * disponibles / (int)equipos.size() << "%\n";
        else salida << "Disponibilidad: sin equipos\n";
        int maximo = 0;
        vector<int> cantidad(equipos.size(), 0);
        for (int i = 0; i < (int)equipos.size(); i++) {
            for (int j = 0; j < (int)prestamos.size(); j++)
                if (prestamos[j].getCodigoEquipo() == equipos[i].getCodigo()) cantidad[i]++;
            if (cantidad[i] > maximo) maximo = cantidad[i];
        }
        if (maximo > 0) {
            salida << "Equipos mas solicitados (" << maximo << " prestamos):\n";
            for (int i = 0; i < (int)equipos.size(); i++)
                if (cantidad[i] == maximo) salida << equipos[i].getCodigo() << " | " << equipos[i].getNombre() << endl;
        } else salida << "Sin historial de prestamos.\n";
    }
    void menuEquipos() {
        int op;
        do {
            cout << "\n--- EQUIPOS ---\n1. Registrar\n2. Listar todos\n3. Listar disponibles\n4. Consultar\n5. Modificar nombre\n6. Eliminar\n0. Volver\n";
            op = leerEntero("Opcion: ");
            switch (op) {
                case 1: registrarEquipo(); break;
                case 2: listarEquipos(false); break;
                case 3: listarEquipos(true); break;
                case 4: consultarEquipo(); break;
                case 5: modificarEquipo(); break;
                case 6: eliminarEquipo(); break;
                case 0: break;
                default: cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }
    void menuEstudiantes() {
        int op;
        do {
            cout << "\n--- ESTUDIANTES ---\n1. Registrar\n2. Listar\n3. Historial de prestamos\n0. Volver\n";
            op = leerEntero("Opcion: ");
            switch (op) {
                case 1: registrarEstudiante(); break;
                case 2: listarEstudiantes(); break;
                case 3: historialEstudiante(); break;
                case 0: break;
                default: cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }
    void menuPrestamos() {
        int op;
        do {
            cout << "\n--- PRESTAMOS ---\n1. Realizar prestamo\n2. Devolver equipo\n3. Listar activos\n4. Historial general\n0. Volver\n";
            op = leerEntero("Opcion: ");
            switch (op) {
                case 1: realizarPrestamo(); break;
                case 2: devolverEquipo(); break;
                case 3: listarPrestamos(true); break;
                case 4: listarPrestamos(false); break;
                case 0: break;
                default: cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }

    bool guardarDatos() {
        ofstream ae("equipos.txt"), as("estudiantes.txt"), ap("prestamos.txt");
        if (!ae || !as || !ap) {
            cout << "ERROR: No se pudieron abrir todos los archivos de datos.\n";
            return false;
        }
        ae << equipos.size() << '\n';
        for (int i = 0; i < (int)equipos.size(); i++) {
            ae << equipos[i].getCodigo() << ' ' << equipos[i].getEstado() << '\n';
            ae << equipos[i].getNombre() << '\n';
        }
        as << estudiantes.size() << '\n';
        for (int i = 0; i < (int)estudiantes.size(); i++) {
            as << estudiantes[i].getCodigo() << '\n';
            as << estudiantes[i].getNombre() << '\n';
        }
        ap << prestamos.size() << '\n';
        for (int i = 0; i < (int)prestamos.size(); i++) {
            ap << prestamos[i].getCodigoEquipo() << ' ' << prestamos[i].getCodigoEstudiante()
               << ' ' << prestamos[i].getActivo() << ' ' << prestamos[i].getDevueltoConDanio() << '\n';
        }
        ae.close(); as.close(); ap.close();
        if (!ae || !as || !ap) {
            cout << "ERROR: No se guardaron correctamente todos los datos.\n";
            return false;
        }
        return true;
    }
    bool cargarDatos() {
        ifstream ae("equipos.txt"), as("estudiantes.txt"), ap("prestamos.txt");
        if (!ae && !as && !ap) {
            cout << "No se encontraron archivos de datos. Registro inicial vacio.\n";
            return true;
        }
        if (!ae || !as || !ap) return false;
        int cantidad, c, e, a, activo, danio;
        string n, resto;
        if (!(ae >> cantidad) || cantidad < 0) return false;
        for (int i = 0; i < cantidad; i++) {
            if (!(ae >> c >> e) || c <= 0 || e < 1 || e > 4 || buscarEquipo(c) != -1) return false;
            getline(ae, resto);
            if (resto.find_first_not_of(" \t\r") != string::npos || !getline(ae, n) || n.find_first_not_of(" \t\r") == string::npos) return false;
            equipos.push_back(Equipo(c, n, e));
        }
        if (!(as >> cantidad) || cantidad < 0) return false;
        for (int i = 0; i < cantidad; i++) {
            if (!(as >> c) || c <= 0 || buscarEstudiante(c) != -1) return false;
            getline(as, resto);
            if (resto.find_first_not_of(" \t\r") != string::npos || !getline(as, n) || n.find_first_not_of(" \t\r") == string::npos) return false;
            estudiantes.push_back(Estudiante(c, n));
        }
        if (!(ap >> cantidad) || cantidad < 0) return false;
        for (int i = 0; i < cantidad; i++) {
            if (!(ap >> e >> a >> activo >> danio)) return false;
            if (buscarEquipo(e) == -1 || buscarEstudiante(a) == -1 || activo < 0 || activo > 1 || danio < 0 || danio > 1) return false;
            if (activo && (danio || buscarPrestamoActivo(e) != -1)) return false;
            Prestamo p(e, a);
            if (!activo) p.finalizarPrestamo(danio == 1);
            prestamos.push_back(p);
        }
        if (ae >> resto || as >> resto || ap >> resto) return false;
        for (int i = 0; i < (int)equipos.size(); i++) {
            bool prestado = buscarPrestamoActivo(equipos[i].getCodigo()) != -1;
            if (prestado != (equipos[i].getEstado() == 2)) return false;
        }
        cout << "Datos recuperados correctamente.\n";
        return true;
    }
    void exportarEquipos() {
        ofstream archivo("Reporte_Equipos.txt");
        if (!archivo) { cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI - INVENTARIO\nCodigo | Equipo | Estado | Total de prestamos\n";
        for (int i = 0; i < (int)equipos.size(); i++) {
            int cantidad = 0;
            for (int j = 0; j < (int)prestamos.size(); j++)
                if (prestamos[j].getCodigoEquipo() == equipos[i].getCodigo()) cantidad++;
            archivo << equipos[i].getCodigo() << " | " << equipos[i].getNombre() << " | "
                    << equipos[i].getEstadoTexto() << " | " << cantidad << '\n';
        }
        archivo << "Total de equipos: " << equipos.size() << '\n';
        archivo.close();
        if (archivo) cout << "Generado: Reporte_Equipos.txt\n";
        else cout << "Error al escribir el reporte.\n";
    }
    void exportarPendientes() {
        ofstream archivo("Prestamos_Pendientes.txt");
        if (!archivo) { cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI - PRESTAMOS PENDIENTES\n";
        int cantidad = 0;
        for (int i = 0; i < (int)prestamos.size(); i++) {
            if (prestamos[i].getActivo()) {
                int e = buscarEquipo(prestamos[i].getCodigoEquipo());
                int a = buscarEstudiante(prestamos[i].getCodigoEstudiante());
                cantidad++;
                archivo << "\nEstudiante: " << estudiantes[a].getNombre() << " | Codigo: " << estudiantes[a].getCodigo()
                        << "\nEquipo: " << equipos[e].getNombre() << " | Codigo: " << equipos[e].getCodigo() << '\n';
            }
        }
        archivo << "\nTotal de prestamos pendientes: " << cantidad << '\n';
        archivo.close();
        if (archivo) cout << "Generado: Prestamos_Pendientes.txt\n";
        else cout << "Error al escribir el reporte.\n";
    }
    void exportarMantenimiento() {
        ofstream archivo("Reporte_Mantenimiento.txt");
        if (!archivo) { cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI - MANTENIMIENTO\n";
        int cantidad = 0;
        for (int i = 0; i < (int)equipos.size(); i++) {
            if (equipos[i].getEstado() == 3 || equipos[i].getEstado() == 4) {
                archivo << equipos[i].getCodigo() << " | " << equipos[i].getNombre() << " | " << equipos[i].getEstadoTexto() << '\n';
                cantidad++;
            }
        }
        archivo << "Total de equipos no operativos: " << cantidad << '\n';
        archivo.close();
        if (archivo) cout << "Generado: Reporte_Mantenimiento.txt\n";
        else cout << "Error al escribir el reporte.\n";
    }
    void exportarReporteGeneral() {
        ofstream archivo("Reporte_General.txt");
        if (!archivo) { cout << "No se pudo crear el reporte.\n"; return; }
        archivo << "LABCONTROL UNI\n";
        reporte(archivo);
        archivo.close();
        if (archivo) cout << "Generado: Reporte_General.txt\n";
        else cout << "Error al escribir el reporte.\n";
    }
    void menuReportes() {
        int op;
        do {
            cout << "\n--- REPORTES ---\n1. Estadisticas en pantalla\n2. Exportar inventario\n3. Exportar pendientes\n4. Exportar mantenimiento\n5. Exportar reporte general\n6. Generar todos los reportes\n0. Volver\n";
            op = leerEntero("Opcion: ");
            switch (op) {
                case 1: reporte(cout); break;
                case 2: exportarEquipos(); break;
                case 3: exportarPendientes(); break;
                case 4: exportarMantenimiento(); break;
                case 5: exportarReporteGeneral(); break;
                case 6: exportarEquipos(); exportarPendientes(); exportarMantenimiento(); exportarReporteGeneral(); break;
                case 0: break;
                default: cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }

    void menu() {
        int op;
        do {
            cout << "\n================================\n         LABCONTROL UNI\n================================\n";
            cout << "1. Gestion de equipos\n2. Gestion de estudiantes\n3. Prestamos y devoluciones\n4. Gestion de mantenimiento\n5. Reportes y estadisticas\n6. Guardar datos\n0. Salir\n";
            op = leerEntero("Opcion: ");
            switch (op) {
                case 1: menuEquipos(); break;
                case 2: menuEstudiantes(); break;
                case 3: menuPrestamos(); break;
                case 4: gestionarMantenimiento(); break;
                case 5: menuReportes(); break;
                case 6: if (guardarDatos()) cout << "Datos guardados.\n"; break;
                case 0: cout << "Fin del programa.\n"; break;
                default: cout << "Opcion invalida.\n";
            }
        } while (op != 0);
    }
};

int main() {
    Laboratorio laboratorio;
    if (!laboratorio.cargarDatos()) {
        cout << "ERROR: Archivos incompletos o invalidos. No se modificaran los datos.\n";
        return 1;
    }
    laboratorio.menu();
    return 0;
}
