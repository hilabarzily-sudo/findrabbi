@echo off
chcp 65001 >nul
color 0B
title Find My Rabbi - Initial Setup

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║         ⚙️  Find My Rabbi - Setup Wizard ⚙️             ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo 🔧 מתחיל התקנה ראשונית...
echo.

cd /d "%~dp0"

echo ════════════════════════════════════════════════════════════
echo   שלב 1/3: התקנת תלויות
echo ════════════════════════════════════════════════════════════
echo.

if exist "node_modules\" (
    echo ℹ️  node_modules כבר קיים
    echo.
    set /p reinstall="האם תרצה להתקין מחדש? (y/n): "
    if /i "%reinstall%"=="y" (
        echo.
        echo 🗑️  מוחק node_modules ישן...
        rd /s /q node_modules
        echo.
        echo 📦 מתקין תלויות...
        call npm install
    )
) else (
    echo 📦 מתקין תלויות...
    call npm install
)

echo.
echo ════════════════════════════════════════════════════════════
echo   שלב 2/3: בדיקת קבצי תצורה
echo ════════════════════════════════════════════════════════════
echo.

if exist ".env.local" (
    echo ✓ קובץ .env.local קיים
) else (
    echo ⚠️  קובץ .env.local לא נמצא!
    echo    אנא ודא שיש לך את פרטי Supabase
)

echo.
echo ════════════════════════════════════════════════════════════
echo   שלב 3/3: הוראות לסיום ההתקנה
echo ════════════════════════════════════════════════════════════
echo.
echo 📋 כדי להשלים את ההתקנה:
echo.
echo 1️⃣  פתח את Supabase Dashboard
echo    https://supabase.com/dashboard
echo.
echo 2️⃣  לך ל-SQL Editor
echo.
echo 3️⃣  העתק והרץ את הקובץ: supabase\schema.sql
echo.
echo 4️⃣  אחרי שהטבלאות נוצרו, הרץ את START.bat
echo.
echo ════════════════════════════════════════════════════════════
echo.
echo ✅ ההתקנה הושלמה!
echo.
echo 🚀 להרצת השרת: הפעל את START.bat
echo.

pause



