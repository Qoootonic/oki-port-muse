@echo off
chcp 65001 >nul
cd /d %~dp0
echo Starting oki-port-muse on port 8300.
echo Open http://127.0.0.1:8300/ in your browser.
echo To stop, close this window or press Ctrl+C.
python -m http.server 8300
pause






