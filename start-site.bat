@echo off
setlocal EnableExtensions
cd /d "%~dp0"

rem Optional first argument: port number. Default 8080.
if "%~1"=="" (
    set "PORT=8080"
) else (
    set "PORT=%~1"
)
title Armytek Showcase - Local Server

where powershell >nul 2>nul
if errorlevel 1 (
    echo.
    echo  [ERROR] PowerShell was not found. It is built into Windows,
    echo  so this launcher normally works out of the box.
    echo.
    pause
    exit /b 1
)

echo.
echo   Armytek Flashlights ^& Headlamps - showcase
echo
echo   URL:  http://127.0.0.1:%PORT%
echo
echo   The site is served from the "dist" folder in this directory.
echo   Keep this window open. Press Ctrl+C (or close it) to stop the server.
echo   To use a different port, run:  start-site.bat 9000
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port %PORT%

echo.
pause
