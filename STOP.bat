@echo off
chcp 65001 >nul
color 0C
title Find My Rabbi - Stopping Server

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║         🛑 Find My Rabbi - Server Stopper 🛑            ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo 🛑 עוצר את כל תהליכי Node.js...
echo.

taskkill /F /IM node.exe >nul 2>&1

if %errorlevel% equ 0 (
    echo ✓ השרת נעצר בהצלחה!
) else (
    echo ℹ️  לא נמצאו תהליכי Node.js פעילים
)

echo.
timeout /t 3



