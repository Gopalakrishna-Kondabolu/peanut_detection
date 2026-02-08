import os

# Paths - Adjusted for your Windows structure
image_dir = r'C:\Users\gopal\Downloads\27\27\data\peanut_dataset\images\train'
label_dir = r'C:\Users\gopal\Downloads\27\27\data\peanut_dataset\labels\train'

os.makedirs(label_dir, exist_ok=True)

if not os.path.exists(image_dir):
    print(f"Error: Could not find images at {image_dir}")
else:
    count = 0
    for filename in os.listdir(image_dir):
        if filename.lower().endswith(('.jpg', '.jpeg', '.png')):
            # Create a matching .txt file
            txt_name = os.path.splitext(filename)[0] + '.txt'
            with open(os.path.join(label_dir, txt_name), 'w') as f:
                # This puts a box around the center of the image
                f.write("0 0.5 0.5 0.8 0.8")
            count += 1
    print(f"Success! Created {count} label files in {label_dir}")