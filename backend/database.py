import os
from pymongo import MongoClient
from datetime import datetime

class DatabaseManager:
    def __init__(self):
        # Default to local if no URI provided
        # For MongoDB Cloud, user should set MONGO_URI env var
        self.uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
        try:
            self.client = MongoClient(self.uri, serverSelectionTimeoutMS=5000)
            self.db = self.client.peanut_farming
            self.logs = self.db.detection_logs
            # Check connection
            self.client.server_info()
            print("Connected to MongoDB successfully.")
        except Exception as e:
            print(f"Warning: MongoDB connection failed. Logs will not be saved. Error: {e}")
            self.logs = None

    def log_detection(self, pest_name, confidence, pesticide_info, plant_part="N/A"):
        if self.logs is not None:
            log_entry = {
                "pest_name": pest_name,
                "confidence": confidence,
                "plant_part": plant_part,
                "timestamp": datetime.now(),
                "pesticide": pesticide_info.get("pesticide_name", "N/A") if pesticide_info else "N/A",
                "dosage": pesticide_info.get("dosage", "N/A") if pesticide_info else "N/A"
            }
            try:
                self.logs.insert_one(log_entry)
            except Exception as e:
                print(f"Failed to log detection: {e}")

    def get_logs(self, limit=10):
        if self.logs is not None:
            return list(self.logs.find().sort("timestamp", -1).limit(limit))
        return []
