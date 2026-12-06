#ifndef ESTUDIANTE_H
#define ESTUDIANTE_H

#include <iostream>
#include <string>

class Estudiante {
private:
    int codigo;
    std::string nombre;

public:
    Estudiante(int c = 0, const std::string& n = "")
        : codigo(c), nombre(n) {}

    int getCodigo() const { return codigo; }
    const std::string& getNombre() const { return nombre; }

    void mostrarDatos() const {
        std::cout << codigo << " | " << nombre << '\n';
    }
};

#endif
