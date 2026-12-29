@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo [K12] Khong tim thay Node.js.
  echo Cai Node.js 18+ roi chay lai.
  pause
  exit /b 1
)
echo.
echo ========================================
echo      K12 SPEED CONTROLLER SERVER
echo ========================================
echo.
node server.js
pause
