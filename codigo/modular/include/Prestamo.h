#ifndef PRESTAMO_H
#define PRESTAMO_H

#include <iostream>

class Prestamo {
private:
    int codigoEquipo;
    int codigoEstudiante;
    bool activo;
    bool devueltoConDanio;

public:
    Prestamo(int e = 0, int a = 0)
        : codigoEquipo(e),
          codigoEstudiante(a),
          activo(e != 0 && a != 0),
          devueltoConDanio(false) {}

    int getCodigoEquipo() const { return codigoEquipo; }
    int getCodigoEstudiante() const { return codigoEstudiante; }
    bool getActivo() const { return activo; }
    bool getDevueltoConDanio() const { return devueltoConDanio; }

    void finalizarPrestamo(bool danio) {
        activo = false;
        devueltoConDanio = danio;
    }

    void mostrarDatos() const {
        std::cout << "Equipo: " << codigoEquipo
                  << " | Estudiante: " << codigoEstudiante << " | ";
        if (activo) std::cout << "Activo";
        else if (devueltoConDanio) std::cout << "Devuelto con danio";
        else std::cout << "Devuelto sin danio";
        std::cout << '\n';
    }
};

#endif
