@echo off
chcp 65001 >nul
echo Finding your Desktop folder...
powershell -NoProfile -Command "[Environment]::GetFolderPath('Desktop') | Out-File -NoNewline -Encoding ascii '%TEMP%\dt.txt'"
set /p DESKTOP=<"%TEMP%\dt.txt"
echo Desktop is: %DESKTOP%
powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://kimu22734121-byte.github.io/oki-port-muse/icons/launcher.ico' -OutFile '%DESKTOP%\oki-port-muse.ico'"
del "%DESKTOP%\oki-port-muse.url" 2>nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$chrome='C:\Program Files\Google\Chrome\Application\chrome.exe'; if (-not (Test-Path $chrome)) { $chrome='C:\Program Files (x86)\Google\Chrome\Application\chrome.exe' }; $d=[Environment]::GetFolderPath('Desktop'); $w=New-Object -ComObject WScript.Shell; $s=$w.CreateShortcut((Join-Path $d 'oki-port-muse.lnk')); $s.TargetPath=$chrome; $s.Arguments='https://kimu22734121-byte.github.io/oki-port-muse/'; $s.IconLocation=(Join-Path $d 'oki-port-muse.ico'); $s.Save(); Write-Host 'Done. The Chrome shortcut is on your Desktop.'"
del "%TEMP%\dt.txt"
echo.
echo Done. The shortcut "oki-port-muse" is on your Desktop. It opens in Chrome with the rocket icon.
pause
