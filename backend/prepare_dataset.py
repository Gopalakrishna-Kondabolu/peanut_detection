import os
import shutil
import random

def setup_dataset_structure():
    base_path = '../data/peanut_dataset'
    subdirs = ['images/train', 'images/val', 'labels/train', 'labels/labels'] # Fixed labels/val typo in plan
    
    # Correcting structure
    subdirs = ['images/train', 'images/val', 'labels/train', 'labels/val']
    
    for subdir in subdirs:
        path = os.path.join(base_path, subdir)
        os.makedirs(path, exist_ok=True)
        print(f"Created: {path}")

    print("\nNext Steps:")
    print("1. Place peanut crop images in 'data/peanut_dataset/images/train' and 'images/val'")
    print("2. Place YOLO format label files (.txt) in 'data/peanut_dataset/labels/train' and 'labels/val'")
    print("3. Ensure class IDs match those in 'data/data.yaml'")
    print("\nYou can use tools like LabelImg or Roboflow to annotate your images.")

if __name__ == "__main__":
    setup_dataset_structure()
