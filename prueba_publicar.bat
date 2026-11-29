@echo off
chcp 65001 >nul
title QR Studio - Publicar cambios
cd /d "%~dp0"

echo.
echo  Trayendo la ultima version de GitHub...
git pull --rebase --autostash || goto error

git add -A
git diff --cached --quiet && (
  echo.
  echo  No hay cambios nuevos: tu PC y la web ya estan al dia.
  goto fin
)

set "msg="
set /p "msg= Describe tu cambio (Enter = Actualizacion): "
if "%msg%"=="" set "msg=Actualizacion"
git commit -q -m "%msg%" || goto error

echo  Subiendo a GitHub...
git push -q || goto error
echo.
echo  Listo. La web se actualiza en 1 o 2 minutos:
echo  https://jaiderfzuniga.github.io/qr-studio/
goto fin

:error
echo.
echo  Algo fallo. Revisa el mensaje de arriba.

:fin
echo.
pause
