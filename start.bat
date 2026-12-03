@echo off
title Jejak Nusantara - Petualangan Menembus Waktu
cls
echo ========================================================
echo   Jejak Nusantara: Petualangan Menembus Waktu
echo ========================================================
echo.

if not exist node_modules (
    echo [1/2] Menyiapkan modul aplikasi (pertama kali saja)...
    call npm.cmd install
    if errorlevel 1 (
        echo Mencoba instalasi dengan opsi kompatibilitas...
        call npm.cmd install --legacy-peer-deps
    )
) else (
    echo [1/2] Modul aplikasi siap.
)

echo.
echo [2/2] Membuka server game di http://localhost:3000 ...
echo Silakan buka browser Anda di: http://localhost:3000
echo Tekan Ctrl+C di jendela ini jika ingin menutup game.
echo.

call npm.cmd run dev
pause
