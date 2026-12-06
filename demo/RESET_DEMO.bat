@echo off
title Reiniciar carpeta de Demo - LABCONTROL UNI 2.0
echo Limpiando archivos .txt de ensayos anteriores...
del /q "%~dp0equipos.txt" 2>nul
del /q "%~dp0estudiantes.txt" 2>nul
del /q "%~dp0prestamos.txt" 2>nul
del /q "%~dp0Reporte_Equipos.txt" 2>nul
del /q "%~dp0Prestamos_Pendientes.txt" 2>nul
del /q "%~dp0Reporte_Mantenimiento.txt" 2>nul
del /q "%~dp0Reporte_General.txt" 2>nul
echo.
echo [LISTO] Carpeta limpia. Ya puedes ejecutar LabControl_2.exe para la demo en vivo.
pause
