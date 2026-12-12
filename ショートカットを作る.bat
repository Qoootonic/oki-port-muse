@echo off
chcp 65001 >nul
echo Finding your Desktop folder...
powershell -NoProfile -Command "[Environment]::GetFolderPath('Desktop') | Out-File -NoNewline -Encoding ascii '%TEMP%\dt.txt'"
set /p DESKTOP=<"%TEMP%\dt.txt"
echo Desktop is: %DESKTOP%
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://kimu22734121-byte.github.io/oki-port-muse/icons/launcher.ico' -OutFile '%DESKTOP%\oki-port-muse.ico'"
(
echo [InternetShortcut]
echo URL=https://kimu22734121-byte.github.io/oki-port-muse/
echo IconFile=%DESKTOP%\oki-port-muse.ico
echo IconIndex=0
) > "%DESKTOP%\oki-port-muse.url"
del "%TEMP%\dt.txt"
echo.
echo Done. The shortcut "oki-port-muse" is on your Desktop with the rocket icon.
echo You can rename it if you like. The icon stays.
pause
