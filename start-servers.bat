@echo off
echo Starting Backend Server...
cd /d "c:\Users\BIOS GETS TECHNOLOGY\natio\backend"
start "Backend" cmd /k "npm run dev"

echo Starting Frontend Server...
cd /d "c:\Users\BIOS GETS TECHNOLOGY\natio\frontend"
start "Frontend" cmd /k "npm run dev"

echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
pause