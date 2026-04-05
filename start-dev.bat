@echo off
title NanuIce Dev Server
set PATH=C:\Program Files\nodejs;%PATH%
cd /d "%~dp0frontend"
echo Starting NanuIce dev server...
npm run dev
pause
