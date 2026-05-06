#!/bin/bash
# Instapress — Iniciar frontend + backend
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "🖨  INSTAPRESS — Iniciando..."
echo ""

# Backend Flask
echo "▶ Iniciando backend Flask (puerto 5001)..."
cd "$SCRIPT_DIR/backend"
source venv/bin/activate
python3 app.py &
FLASK_PID=$!

sleep 1

# Frontend Vite
echo "▶ Iniciando frontend Vite (puerto 5173)..."
cd "$SCRIPT_DIR/frontend"
npx vite --port 5173 &
VITE_PID=$!

echo ""
echo "✅ Instapress corriendo:"
echo "   Frontend → http://localhost:5173"
echo "   Backend  → http://localhost:5001"
echo ""
echo "   Ctrl+C para detener ambos"

trap "kill $FLASK_PID $VITE_PID 2>/dev/null; echo 'Detenido.'" INT
wait
