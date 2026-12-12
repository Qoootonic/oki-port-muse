@echo off
chcp 65001 >nul
echo Downloading the rocket icon and making a Desktop shortcut...
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://kimu22734121-byte.github.io/oki-port-muse/icons/launcher.ico' -OutFile '%USERPROFILE%\Desktop\oki-port-muse.ico'"
(
echo [InternetShortcut]
echo URL=https://kimu22734121-byte.github.io/oki-port-muse/
echo IconFile=%USERPROFILE%\Desktop\oki-port-muse.ico
echo IconIndex=0
) > "%USERPROFILE%\Desktop\oki-port-muse.url"
echo Done. The shortcut "oki-port-muse" is on your Desktop with the rocket icon.
echo You can rename it if you like. The icon stays.
pause
