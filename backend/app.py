# CRITICAL: Extreme System Isolation to prevent WMI/Hardware-check hangs on Windows
import os
import sys
import platform
from unittest.mock import MagicMock

# 1. Block heavy hardware-related modules before they are imported by anything else
sys.modules['wmi'] = MagicMock()
sys.modules['pythoncom'] = MagicMock()
sys.modules['pywintypes'] = MagicMock()
sys.modules['GPUtil'] = MagicMock()

# 2. Aggressive Platform Patching
if sys.platform == "win32":
    platform.machine = lambda: "AMD64"
    platform.processor = lambda: "Intel64"
    platform.system = lambda: "Windows"
    platform.release = lambda: "10"
    platform.version = lambda: "10.0.19041"
    
    from collections import namedtuple
    UnameResult = namedtuple('uname_result', ['system', 'node', 'release', 'version', 'machine', 'processor'])
    mock_uname = UnameResult('Windows', 'PC', '10', '10.0.19041', 'AMD64', 'Intel64')
    platform.uname = lambda: mock_uname

    if hasattr(platform, '_wmi_query'):
        platform._wmi_query = lambda *args, **kwargs: []

    # 3. Aggressive Subprocess Patching to stop "wmic" or "systeminfo" calls
    import subprocess
    _old_run = subprocess.run
    _old_check_output = subprocess.check_output
    _old_Popen = subprocess.Popen

    def patched_run(*args, **kwargs):
        cmd = args[0] if args else kwargs.get('args', [])
        if any(x in str(cmd).lower() for x in ['wmic', 'systeminfo', 'nvidia-smi', 'get-wmiobject']):
            return subprocess.CompletedProcess(cmd, 0, stdout=b"", stderr=b"")
        return _old_run(*args, **kwargs)

    def patched_check_output(*args, **kwargs):
        cmd = args[0] if args else kwargs.get('args', [])
        if any(x in str(cmd).lower() for x in ['wmic', 'systeminfo', 'nvidia-smi']):
            return b""
        return _old_check_output(*args, **kwargs)

    subprocess.run = patched_run
    subprocess.check_output = patched_check_output

from flask import Flask, request, jsonify
from flask_cors import CORS
from model_handler import ModelHandler
from database import DatabaseManager
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Initialize handler and database
handler = None
db_manager = None

def get_handler():
    global handler
    if handler is None:
        handler = ModelHandler()
    return handler

def get_db():
    global db_manager
    if db_manager is None:
        try:
            db_manager = DatabaseManager()
        except:
            db_manager = None
    return db_manager

@app.route('/detect', methods=['POST'])
def detect():
    model_handler = get_handler()
    database = get_db()

    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    analysis_type = request.form.get('type', 'comprehensive')
    
    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    try:
        print(f"--- Analysis Request: {analysis_type.upper()} ---")
        detections = model_handler.detect_pest(filepath, analysis_type=analysis_type)
        
        # Mode-specific filtering and tagging
        results = []
        for det in detections:
            # Ensure the detection name reflects the mode if it's a fallback
            if det['pest_name'].startswith("Healthy") and analysis_type != 'comprehensive':
                mode_label = "Insects" if analysis_type == 'insect' else "Damage"
                det['pest_name'] = f"{det['pest_name']} (No {mode_label} Found)"

            recommendation = model_handler.get_recommendation(det['pest_name'])
            results.append({
                "detection": det,
                "recommendation": recommendation,
                "mode_verified": analysis_type
            })
            
            # Log to MongoDB
            if database:
                database.log_detection(
                    det['pest_name'],
                    det['confidence'],
                    recommendation,
                    det.get('plant_part', 'N/A')
                )
            
        print(f"Results: {len(results)} found")
        return jsonify({"success": True, "data": results})
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/pesticides/<pest_name>', methods=['GET'])
def get_pesticide(pest_name):
    model_handler = get_handler()
    recommendation = model_handler.get_recommendation(pest_name)
    if recommendation:
        return jsonify({"success": True, "data": recommendation})
    return jsonify({"success": False, "error": "Pest not found"}), 404

if __name__ == '__main__':
    # Disable reloader to prevent port conflicts and double-initialization hangs
    print("PeanutGuard Backend Booting (Patch Level: Extreme)...")
    app.run(debug=True, port=5000, use_reloader=False)
