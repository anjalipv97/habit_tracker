@echo off
setlocal
cd /d "%~dp0"
if not exist package.json (
  echo Copy these two files into the Habitt project folder, beside package.json.
  pause
  exit /b 1
)
where node >nul 2>&1 || (echo Node.js is required. & pause & exit /b 1)
call npm install --no-save --package-lock=false playwright
if errorlevel 1 goto failed
call npx playwright install chromium
if errorlevel 1 goto failed
node capture-habitt.mjs
if errorlevel 1 goto failed
echo Finished. Review the new ZIP in the evidence folder.
pause
exit /b 0
:failed
echo A step needs review. Check the errors above and the evidence folder if created.
pause
exit /b 1
