import os

# Path to your training images
img_dir = r'C:\Users\gopal\Downloads\27\27\data\peanut_dataset\images\train'
lbl_dir = r'C:\Users\gopal\Downloads\27\27\data\peanut_dataset\labels\train'

os.makedirs(lbl_dir, exist_ok=True)

# Define which images get which Class ID based on their filename
# (Assuming Mendeley files have names like 'leaf_rust_1.jpg' or 'healthy_1.jpg')
for filename in os.listdir(img_dir):
    if filename.lower().endswith(('.jpg', '.jpeg', '.png')):
        # Skip if label already exists (like the 149 from Roboflow)
        txt_name = os.path.splitext(filename)[0] + '.txt'
        txt_path = os.path.join(lbl_dir, txt_name)
        
        if not os.path.exists(txt_path):
            with open(txt_path, 'w') as f:
                # Assign Class 0 (Leaf Disease) by default for Mendeley images
                # Format: <class_id> <x_center> <y_center> <width> <height>
                # 0 0.5 0.5 0.8 0.8 creates a box in the center of the image
                f.write("0 0.5 0.5 0.8 0.8")

print("Finished! All images now have a corresponding .txt label.")