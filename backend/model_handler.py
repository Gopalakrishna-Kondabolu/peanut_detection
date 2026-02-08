import os
import json
import cv2
import numpy as np

class ModelHandler:
    def __init__(self):
        self._pest_model = None
        self._rf_model = None
        
        # Load pesticide data with absolute path
        try:
            json_path = os.path.join(os.path.dirname(__file__), 'pesticide_data.json')
            with open(json_path, 'r') as f:
                self.pesticide_db = json.load(f)
        except Exception as e:
            print(f"Warning: Could not load pesticide data: {e}")
            self.pesticide_db = []

    @property
    def pest_model(self):
        if self._pest_model is None:
            from ultralytics import YOLO
            # Absolute path ensures Windows finds it every time
            model_path = os.path.join(os.path.dirname(__file__), 'best.pt') 
            
            if os.path.exists(model_path):
                self._pest_model = YOLO(model_path)
                print(f"--- SUCCESS: Loaded Peanut Weights from {model_path} ---")
            else:
                print(f"--- ERROR: best.pt NOT FOUND at {model_path} ---")
                return None
        return self._pest_model

    def detect_pest(self, image_path, analysis_type='comprehensive'):
        model = self.pest_model
        # Guard against NoneType object is not callable error
        if model is None:
            return [{"pest_name": "System Error: Model Weights Missing", "confidence": 0.0}]
            
        # Perform detection with fixed confidence threshold
        results = model(image_path, conf=0.05) 
        detections = []
        
        # Image processing for plant part heuristics
        img = cv2.imread(image_path)
        if img is None:
            return [{"pest_name": "Error: Could not read image", "confidence": 0.0}]
            
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        
        # Heuristics for leaf, pod, and stem detection
        m_green = cv2.inRange(hsv, np.array([30, 20, 20]), np.array([90, 255, 255]))
        is_leaf = (np.sum(m_green > 0) / (img.shape[0] * img.shape[1])) > 0.05
        
        m_tan = cv2.inRange(hsv, np.array([10, 20, 20]), np.array([30, 200, 255]))
        is_pod = (np.sum(m_tan > 0) / (img.shape[0] * img.shape[1])) > 0.05

        # Process YOLO results
        for r in results:
            for box in r.boxes:
                cls_id = int(box.cls[0])
                conf = float(box.conf[0])
                pest_name = model.names[cls_id]

                # Filtering logic based on analysis mode
                if analysis_type == 'insect' and cls_id > 4: continue
                if analysis_type == 'damage' and cls_id < 5: continue

                detections.append({
                    "pest_name": pest_name,
                    "confidence": conf,
                    "bbox": [float(x) for x in box.xyxy[0]],
                    "plant_part": "Pod" if is_pod else ("Leaf" if is_leaf else "Stem")
                })

        # Fallback for manual visual pattern detection if AI misses spots
        if not detections:
            m_dark = cv2.inRange(hsv, np.array([0, 0, 0]), np.array([180, 255, 50]))
            if (np.sum(m_dark > 0) / (img.shape[0] * img.shape[1])) > 0.02:
                detections.append({
                    "pest_name": "Early Leaf Spot" if is_leaf else "Stem Rot",
                    "confidence": 0.55,
                    "bbox": [100, 100, 400, 400],
                    "plant_part": "Leaf" if is_leaf else "Stem"
                })

        # Ultimate fallback for healthy status
        if not detections:
            detections.append({
                "pest_name": "Healthy Peanut Plant",
                "confidence": 0.90,
                "bbox": [0, 0, 640, 640],
                "plant_part": "Leaf" if is_leaf else "Plant"
            })

        return detections

    def get_recommendation(self, pest_name):
        for item in self.pesticide_db:
            if item['pest_name'].lower() in pest_name.lower():
                return item
        return self.pesticide_db[0] if self.pesticide_db else None