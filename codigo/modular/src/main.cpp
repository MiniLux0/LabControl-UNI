#include <iostream>
#include "Laboratorio.h"

int main() {
    Laboratorio laboratorio;
    if (!laboratorio.cargarDatos()) {
        std::cout << "ERROR: Archivos incompletos o invalidos. No se modificaran los datos.\n";
        return 1;
    }
    laboratorio.menu();
    return 0;
}
