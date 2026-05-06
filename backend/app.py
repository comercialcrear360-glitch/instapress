from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app, origins=['http://localhost:5173', 'http://127.0.0.1:5173'])

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CONTENT_FILE = os.path.join(BASE_DIR, 'content.json')

def load_content():
    if os.path.exists(CONTENT_FILE):
        with open(CONTENT_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def save_content(data):
    with open(CONTENT_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

# ── Rutas API ──────────────────────────────────────

@app.route('/api/content', methods=['GET'])
def get_content():
    """Devuelve el contenido editable de la página."""
    return jsonify(load_content())

@app.route('/api/content', methods=['POST'])
def update_content():
    """Actualiza el contenido editable (CMS)."""
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data'}), 400
    save_content(data)
    return jsonify({'ok': True})

@app.route('/api/contact', methods=['POST'])
def contact():
    """Recibe formulario de contacto."""
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data'}), 400

    nombre   = data.get('nombre', '').strip()
    email    = data.get('email', '').strip()
    telefono = data.get('telefono', '').strip()
    mensaje  = data.get('mensaje', '').strip()

    if not nombre or not email or not mensaje:
        return jsonify({'error': 'Campos requeridos faltantes'}), 400

    # Log simple al archivo (en producción se enviaría por email/SMTP)
    log_path = os.path.join(BASE_DIR, 'contactos.log')
    with open(log_path, 'a', encoding='utf-8') as f:
        from datetime import datetime
        f.write(f"\n[{datetime.now().isoformat()}]\n")
        f.write(f"Nombre: {nombre}\nEmail: {email}\nTel: {telefono}\n")
        f.write(f"Mensaje: {mensaje}\n{'─'*50}\n")

    return jsonify({'ok': True, 'message': 'Mensaje recibido correctamente'})

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'proyecto': 'Instapress'})

if __name__ == '__main__':
    print('\n🖨  Instapress Backend — Flask corriendo en http://localhost:5001\n')
    app.run(debug=True, port=5001)
