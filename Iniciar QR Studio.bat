@echo off
title QR Studio
cd /d "%~dp0"
start "" http://localhost:5190
node server.js
pause
