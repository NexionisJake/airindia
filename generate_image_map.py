import json
import os
import re

with open('data/airfoils.json', 'r') as f:
    airfoils = json.load(f)

# list all images in fwd
images = [img for img in os.listdir('fwd') if img.endswith('.png')]

mapping = {}

def normalize_name(name):
    # remove special characters, make lowercase
    return re.sub(r'[^a-z0-9]', '', str(name).lower())

for item in airfoils:
    name = item['Airfoil']
    norm_name = normalize_name(name)
    
    # Get base name before space or parenthesis, e.g. "E205  (10.48%)" -> "E205"
    base_name = re.sub(r'[\(\[].*?[\)\]]', '', str(name)).split()[0].lower() if str(name).split() else ""
    norm_base = normalize_name(base_name)
    
    matched_images = []
    for img in images:
        norm_img = normalize_name(img.replace('.png', ''))
        
        # Exact match or base match
        if norm_name in norm_img or (norm_base and norm_base in norm_img):
            matched_images.append(f"/images/{img}")
            
    # Keep unique and sort
    matched_images = list(set(matched_images))
    matched_images.sort()
    
    if matched_images:
        mapping[name] = matched_images

with open('frontend/src/assets/imageMap.json', 'w') as f:
    json.dump(mapping, f, indent=2)

print(f"Generated map for {len(mapping)} airfoils.")
