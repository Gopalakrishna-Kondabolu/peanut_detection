import os
from ultralytics import YOLO

# 1. Verification
data_yaml = r'C:\Users\gopal\Downloads\27\27\data\data.yaml'
img_dir = r'C:\Users\gopal\Downloads\27\27\data\peanut_dataset\images\train'

print(f"Checking data.yaml: {os.path.exists(data_yaml)}")
print(f"Checking images: {len(os.listdir(img_dir)) if os.path.exists(img_dir) else 'Folder not found'}")

# 2. Force Training
try:
    model = YOLO('yolov8n.pt')
    model.train(
        data=data_yaml,
        epochs=1,
        imgsz=640,
        batch=2, # Small batch for CPU
        name='final_fix_test'
    )
except Exception as e:
    print(f"\n--- TRAINING CRASHED WITH ERROR ---\n{e}")