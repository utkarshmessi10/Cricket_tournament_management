@echo off
echo Installing Cricket App Dependencies...

echo.
echo Installing Backend Dependencies...
cd /d "%~dp0backend"
call npm install
if errorlevel 1 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo Installing Frontend Dependencies...
cd /d "%~dp0frontend"
call npm install
if errorlevel 1 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo All dependencies installed successfully!
echo.
echo To start the application:
echo 1. Start backend: cd backend ^&^& npm start
echo 2. Start frontend: cd frontend ^&^& npm start
echo.
pause