import os
import json
import base64

# --- AUTOMATIC PATH LOGIC ---
# This tells the script to look at the folder where it is saved
current_folder = os.path.dirname(os.path.abspath(__file__))
output_json = os.path.join(current_folder, 'airfoil_database.json')

image_data = {}

# Supported image formats
valid_extensions = ('.png', '.jpg', '.jpeg')

print(f"🚀 Compressor started in: {current_folder}")
print("Packing images...")

# Loop through everything in the CURRENT folder
for filename in os.listdir(current_folder):
    if filename.lower().endswith(valid_extensions):
        file_path = os.path.join(current_folder, filename)
        
        try:
            with open(file_path, "rb") as img_file:
                # Convert binary image to base64 string
                b64_string = base64.b64encode(img_file.read()).decode('utf-8')
                
                # Use filename (without extension) as the database key
                name_key = os.path.splitext(filename)[0]
                image_data[name_key] = b64_string
                print(f"✅ Packed: {name_key}")
        except Exception as e:
            print(f"❌ Failed to pack {filename}: {e}")

# Save the final JSON database
if image_data:
    with open(output_json, 'w') as f:
        json.dump(image_data, f)
    print(f"\n✨ Success! '{os.path.basename(output_json)}' created.")
    print(f"Total images packed: {len(image_data)}")
    print("You can now send this JSON file to your friends via Discord.")
else:
    print("\n⚠️ No images found! Make sure your screenshots are in this folder.")