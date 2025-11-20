@echo off
chcp 65001 >nul
color 0A
title Find My Rabbi - Starting Server

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║         🕍 Find My Rabbi - Server Launcher 🕍            ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo 🚀 מתחיל להריץ את השרת...
echo.

cd /d "%~dp0"

echo ✓ נמצא בתיקייה: %CD%
echo.

if not exist "node_modules\" (
    echo ⚠️  node_modules לא נמצא - מתקין תלויות...
    echo.
    call npm install
    echo.
)

echo 📦 פותח דפדפן...
timeout /t 3 /nobreak >nul
start http://localhost:3000

echo.
echo 🌐 מריץ את השרת על http://localhost:3000
echo.
echo ════════════════════════════════════════════════════════════
echo   השרת רץ! הדפדפן ייפתח אוטומטית
echo   לעצירה: לחץ Ctrl+C
echo ════════════════════════════════════════════════════════════
echo.

call npm run dev



