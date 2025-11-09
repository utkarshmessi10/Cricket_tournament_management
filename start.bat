@echo off
echo Starting Cricket Tournament Management System...

echo.
echo Starting Backend Server...
start "Cricket Backend" cmd /k "cd /d "%~dp0backend" && npm start"

echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting Frontend Application...
start "Cricket Frontend" cmd /k "cd /d "%~dp0frontend" && npm start"

echo.
echo Both applications are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause >nul