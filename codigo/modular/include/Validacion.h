#ifndef VALIDACION_H
#define VALIDACION_H

#include <iostream>
#include <string>

namespace Validacion {

inline int leerEntero(const std::string& mensaje) {
    std::string texto;
    while (true) {
        std::cout << mensaje;
        if (!std::getline(std::cin, texto)) return 0;
        int numero = 0;
        bool valido = !texto.empty() && texto.size() <= 9;
        for (size_t i = 0; i < texto.size() && valido; i++) {
            if (texto[i] < '0' || texto[i] > '9') valido = false;
            else numero = numero * 10 + (texto[i] - '0');
        }
        if (valido) return numero;
        std::cout << "Ingrese un numero entero no negativo (maximo 9 digitos).\n";
    }
}

inline std::string leerNombre(const std::string& mensaje) {
    std::string nombre;
    while (true) {
        std::cout << mensaje;
        if (!std::getline(std::cin, nombre)) return "";
        if (nombre.find_first_not_of(" \t\r") != std::string::npos) return nombre;
        std::cout << "El texto no puede estar vacio.\n";
    }
}

} // namespace Validacion

#endif
