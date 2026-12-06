@echo off
title K12 License Server Launcher
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo.
  echo [ERROR] Node.js was not found.
  echo Install Node.js, then run this file again.
  pause
  exit /b 1
)

echo Starting K12 License/Task Server...
start "K12 License Server" cmd /k node "%~dp0server.js"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8787/admin"
echo.
echo Admin portal should now open in your browser.
echo Keep the K12 License Server window open.
pause
