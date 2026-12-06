@echo off
title Compilar LABCONTROL UNI (Modular)
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static -Iinclude src\main.cpp -o LabControl_UNI.exe
if %ERRORLEVEL% EQU 0 (
    echo [OK] Compilacion exitosa: LabControl_UNI.exe
) else (
    echo [ERROR] Fallo en compilacion.
)
pause
