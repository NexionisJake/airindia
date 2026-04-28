#!/bin/bash
echo "Starting Airfoil Optimizer Dev Servers..."

# Start backend
cd backend
source venv/bin/activate
export PORT=8000
python main.py &
BACKEND_PID=$!
cd ..

# Start frontend
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

# Handle shutdown
trap "echo 'Shutting down servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM
echo "Servers running!"
echo "- Backend: http://localhost:8000"
echo "- Frontend: http://localhost:5173"
echo "Press Ctrl+C to stop both servers"
wait
