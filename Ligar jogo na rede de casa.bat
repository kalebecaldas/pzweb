@echo off
title Project Zombie na rede de casa - feche para desligar
cd /d "%~dp0"
python ferramentas\servidor_rede.py 8080
echo.
pause
