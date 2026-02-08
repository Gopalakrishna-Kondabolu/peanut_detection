import os
import json
import cv2
import numpy as np

class ModelHandler:
    def __init__(self):
        self._pest_model = None
        # Load pesticide data
        json_path = os.path.join(os.path.dirname(__file__), 'pesticide_data.json')
        try:
            with open(json_path, 'r') as f: self.pesticide_db = json.load(f)
        except: self.pesticide_db = []

    @property
    def pest_model(self):
        if self._pest_model is None:
            from ultralytics import YOLO
            path = os.path.join(os.path.dirname(__file__), 'best.pt')
            if os.path.exists(path): self._pest_model = YOLO(path)
            else: print("STILL MISSING best.pt in backend folder!")
        return self._pest_model

    def detect_pest(self, image_path, analysis_type='comprehensive'):
        model = self.pest_model
        if not model: return [{"pest_name": "Model weights (best.pt) missing", "confidence": 0}]
        
        results = model(image_path, conf=0.20)
        detections = []
        img = cv2.imread(image_path)
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        
        # Determine part
        m_green = cv2.inRange(hsv, np.array([30, 20, 20]), np.array([90, 255, 255]))
        is_leaf = (np.sum(m_green > 0) / (img.shape[0] * img.shape[1])) > 0.05

        for r in results:
            for box in r.boxes:
                cls_id = int(box.cls[0])
                detections.append({
                    "pest_name": model.names[cls_id],
                    "confidence": float(box.conf[0]),
                    "bbox": [float(x) for x in box.xyxy[0]],
                    "plant_part": "Leaf" if is_leaf else "Plant"
                })

        # If AI found nothing, use manual "Healthy" tag
        if not detections:
            detections.append({"pest_name": "Healthy Peanut Plant", "confidence": 0.9, "bbox": [0,0,640,640], "plant_part": "Leaf" if is_leaf else "Plant"})
        return detections

    def get_recommendation(self, name):
        for item in self.pesticide_db:
            if item['pest_name'].lower() in name.lower(): return item
        return self.pesticide_db[0] if self.pesticide_db else None