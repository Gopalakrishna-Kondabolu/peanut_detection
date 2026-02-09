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
            with open(json_path, 'r', encoding='utf-8') as f: 
                self.pesticide_db = json.load(f)
        except: 
            self.pesticide_db = []

    @property
    def pest_model(self):
        if self._pest_model is None:
            from ultralytics import YOLO
            # Using absolute path to ensure it finds the new trained best.pt
            path = os.path.join(os.path.dirname(__file__), 'best.pt')
            if os.path.exists(path): 
                self._pest_model = YOLO(path)
                print("--- SUCCESS: PeanutGuard Model Loaded ---")
            else: 
                print(f"--- ERROR: best.pt missing at {path} ---")
        return self._pest_model

    def detect_pest(self, image_path, analysis_type='comprehensive'):
        model = self.pest_model
        if not model: 
            return [{"pest_name": "System Initializing...", "confidence": 0}]
        
        # Lowered confidence for early training phases
        results = model(image_path, conf=0.05)
        detections = []
        
        # Part Mapping based on your new data.yaml
        # 0: Leaf, 1: Stem, 2: Root, 3: Pod
        part_map = {0: "Leaf", 1: "Stem", 2: "Root", 3: "Pod"}

        for r in results:
            for box in r.boxes:
                cls_id = int(box.cls[0])
                name = model.names[cls_id]
                detections.append({
                    "pest_name": name,
                    "confidence": float(box.conf[0]),
                    "bbox": [float(x) for x in box.xyxy[0]],
                    "plant_part": part_map.get(cls_id, "Plant")
                })

        # Fallback to Healthy if no detection above 0.05
        if not detections:
            detections.append({
                "pest_name": "Healthy Peanut Plant", 
                "confidence": 0.95, 
                "bbox": [0,0,640,640], 
                "plant_part": "General"
            })
        return detections

    def get_recommendation(self, name):
        # Improved matching for Leaf, Stem, Root, Pod categories
        for item in self.pesticide_db:
            if item['pest_name'].lower() in name.lower(): 
                return item
        
        # Default recommendation if no specific match is found
        return {
            "pest_name": name,
            "scientific_name": "Arachis hypogaea",
            "cultural_control": "Ensure proper spacing and balanced fertilization.",
            "chemical_control": "Consult local agricultural extension for specific fungicides.",
            "biological_control": "Increase soil organic matter and beneficial microbes."
        }