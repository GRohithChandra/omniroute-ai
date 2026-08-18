@echo off
echo ===================================================
echo   Starting OmniRoute AI (Backend + Frontend)
echo ===================================================

echo [1/2] Launching Python Flask Backend on port 5000...
start cmd /k "cd backend && python app.py"

echo [2/2] Launching Vite Frontend on port 5173...
start cmd /k "cd frontend && npm run dev"

echo.
echo Both servers started!
echo Open your browser at http://localhost:5173
echo ===================================================
