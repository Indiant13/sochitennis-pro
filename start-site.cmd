@echo off
title SochiTennis.pro - local site
cd /d "%~dp0"
call npm run dev -- -p 3100
pause
