#ifndef EQUIPO_H
#define EQUIPO_H

#include <iostream>
#include <string>

class Equipo {
private:
    int codigo;
    std::string nombre;
    int estado; // 1: Disponible, 2: Prestado, 3: En mantenimiento, 4: Fuera de servicio

public:
    Equipo(int c = 0, const std::string& n = "", int e = 1)
        : codigo(c), nombre(n), estado(e) {}

    int getCodigo() const { return codigo; }
    const std::string& getNombre() const { return nombre; }
    int getEstado() const { return estado; }

    void setNombre(const std::string& n) { nombre = n; }
    void setEstado(int e) { estado = e; }

    std::string getEstadoTexto() const {
        if (estado == 1) return "Disponible";
        if (estado == 2) return "Prestado";
        if (estado == 3) return "En mantenimiento";
        return "Fuera de servicio";
    }

    void mostrarDatos() const {
        std::cout << codigo << " | " << nombre << " | " << getEstadoTexto() << '\n';
    }
};

#endif
