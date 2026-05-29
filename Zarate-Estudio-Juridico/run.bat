@echo off
title ESTUDIO JURIDICO MARCO ZARATE - SERVIDOR LOCAL
color 0B
echo =================================================================
echo   💎 INICIANDO SERVIDOR LOCAL Y PANEL DE ADMINISTRACION...
echo =================================================================
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
echo.
echo =================================================================
echo   ⚠️ El servidor se ha detenido.
echo =================================================================
pause
