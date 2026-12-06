@echo off
title Compilar LABCONTROL UNI (Modular)
g++ -std=c++17 -O2 -Wall -Wextra -Wpedantic -static -Iinclude src\main.cpp -o LabControl.exe
if %ERRORLEVEL% EQU 0 (
    echo [OK] Compilacion exitosa: LabControl.exe
) else (
    echo [ERROR] Fallo en compilacion.
)
pause
