@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Code Studio wird installiert - das dauert einige Minuten ===
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js fehlt. Die Download-Seite oeffnet sich jetzt. Installiere die LTS-Version und starte dieses Skript danach erneut.
  start https://nodejs.org
  pause
  exit /b 1
)
call npm install -g @openai/codex
if errorlevel 1 goto fehler
call npm install
if errorlevel 1 goto fehler
call npm run dist -- --publish never
if not errorlevel 1 goto fertig
echo.
echo Erster Versuch fehlgeschlagen. Versuche eine Alternative ohne Symlinks ...
rmdir /s /q "%LOCALAPPDATA%\electron-builder\Cache\winCodeSign" 2>nul
call npm run dist -- --publish never -c.win.signAndEditExecutable=false
if errorlevel 1 goto fehler
:fertig
set "setup="
for /f "delims=" %%f in ('dir /b /o-d "dist\*Setup*.exe"') do if not defined setup set "setup=%%f"
if not defined setup goto fehler
start "" "dist\%setup%"
echo.
echo Fertig. Der Installer startet. Danach findest du Code Studio über die Windows-Suche.
pause
exit /b 0
:fehler
echo.
echo Es ist ein Fehler aufgetreten. Aktiviere in den Windows-Einstellungen den Entwicklermodus und starte dieses Skript erneut.
pause
exit /b 1
