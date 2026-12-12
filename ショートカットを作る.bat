@echo off
chcp 65001 >nul
echo Downloading the rocket icon and making a Desktop shortcut...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=[Environment]::GetFolderPath('Desktop'); $ico=Join-Path $d 'oki-port-muse.ico'; $url=Join-Path $d 'oki-port-muse.url'; Invoke-WebRequest -Uri 'https://kimu22734121-byte.github.io/oki-port-muse/icons/launcher.ico' -OutFile $ico; @('[InternetShortcut]','URL=https://kimu22734121-byte.github.io/oki-port-muse/','IconFile='+$ico,'IconIndex=0') | Out-File -Encoding ascii $url; Write-Host 'Done. The shortcut is on your Desktop.'"
echo.
echo Done. The shortcut "oki-port-muse" is on your Desktop with the rocket icon.
echo You can rename it if you like. The icon stays.
pause
