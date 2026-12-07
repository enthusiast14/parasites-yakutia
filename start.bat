@echo off
chcp 65001 >nul
echo Первый запуск может занять пару минут...
call npm install
start "" http://localhost:4321/parasites-yakutia/
call npm run dev
pause
