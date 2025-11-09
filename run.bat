@echo off
echo ============================================
echo  Cricket Tournament Management System
echo  Quick Setup and Run Script
echo ============================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed!
    echo.
    echo Please follow these steps:
    echo 1. Go to https://nodejs.org/
    echo 2. Download and install Node.js LTS version
    echo 3. Make sure to check "Add to PATH" during installation
    echo 4. Restart your computer
    echo 5. Run this script again
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js is installed!
node --version

echo.
echo Checking if MySQL is running...
echo (You should have already created the 'cricket' database)
echo.

echo Installing dependencies...
echo.

echo 📦 Installing backend dependencies...
cd /d "%~dp0backend"
if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install backend dependencies
        pause
        exit /b 1
    )
) else (
    echo ✅ Backend dependencies already installed
)

echo.
echo 📦 Installing frontend dependencies...
cd /d "%~dp0frontend"
if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install frontend dependencies
        pause
        exit /b 1
    )
) else (
    echo ✅ Frontend dependencies already installed
)

echo.
echo ✅ All dependencies installed successfully!
echo.
echo 🚀 Starting the applications...
echo.

echo Starting backend server...
cd /d "%~dp0backend"
start "Cricket Backend - DO NOT CLOSE" cmd /k "echo Backend Server Starting... && npm start"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo Starting frontend application...
cd /d "%~dp0frontend"
start "Cricket Frontend - DO NOT CLOSE" cmd /k "echo Frontend App Starting... && npm start"

echo.
echo ============================================
echo  🎉 Cricket App is starting!
echo ============================================
echo.
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:5000
echo.
echo ⚠️  IMPORTANT: Keep both terminal windows open
echo    Closing them will stop the application
echo.
echo 📋 What you can do:
echo   • Manage teams and players
echo   • Schedule matches
echo   • Track bookings
echo   • View reports and analytics
echo.
echo Press any key to exit this setup window...
pause >nul