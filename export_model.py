import os
import json
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestRegressor

# Ensure directories exist
os.makedirs('model', exist_ok=True)
os.makedirs('data', exist_ok=True)

print("Loading data...")
# Load data
df = pd.read_csv('Master_Airfoil_Data.csv')
df_encoded = pd.get_dummies(df, columns=['Category', 'Airfoil'])

X = df_encoded.drop(columns=['CD', 'CDp', 'Cm', 'TopXtr', 'BotXtr', 'Cpmin', 'Chinge', 'XCp'])
y = df_encoded['CD']

print("Training RandomForestRegressor...")
# Train model (using same parameters as notebook)
rf_model = RandomForestRegressor(n_estimators=150, random_state=42).fit(X, y)

print("Exporting model to model/rf_model.joblib...")
# Export model
joblib.dump(rf_model, 'model/rf_model.joblib')

print("Exporting model metadata...")
# Export model metadata (feature names)
model_metadata = {
    'features': list(X.columns)
}
with open('model/model_metadata.json', 'w') as f:
    json.dump(model_metadata, f, indent=4)

print("Exporting unique airfoils data...")
# Export unique airfoils
unique_airfoils = df[['Airfoil', 'Camber', 'Thickness', 'Category']].drop_duplicates()
unique_airfoils.to_json('data/airfoils.json', orient='records', indent=4)

print("Exporting mission profiles (categories)...")
# Export mission profiles
mission_profiles = {
    "High Lift (STOL)":   {"cl": 1.20, "re": 5e5,  "priority": "L/D"},
    "High Efficiency":    {"cl": 0.45, "re": 1.2e6, "priority": "L/D"},
    "Endurance (UAV)":    {"cl": 0.85, "re": 4e5,  "priority": "L/D"},
    "Low Cruise Speed":   {"cl": 0.70, "re": 3e5,  "priority": "L/D"},
    "High Cruise Speed":  {"cl": 0.25, "re": 2e6,  "priority": "L/D"},
    "Low Drag":           {"cl": 0.10, "re": 1.8e6, "priority": "CD"},
    "Low Turbulence":     {"cl": 0.35, "re": 1.0e6, "priority": "L/D"},
    "Maneuverability":    {"cl": 0.90, "re": 7e5,  "priority": "L/D"},
    "Stability":          {"cl": 0.40, "re": 1.1e6, "priority": "L/D"},
    "Smooth Stall":       {"cl": 1.15, "re": 4e5,  "priority": "L/D"},
    "Custom Parameters":  {"cl": 0.50, "re": 1e6,  "priority": "L/D"}
}
with open('data/categories.json', 'w') as f:
    json.dump(mission_profiles, f, indent=4)

# Create README in model dir
readme_content = """# Model Exports
- `rf_model.joblib`: The trained RandomForestRegressor model.
- `model_metadata.json`: The exact list of feature columns required by the model in the correct order.

# Data Exports
- `../data/airfoils.json`: Unique airfoils and their geometric properties and category.
- `../data/categories.json`: Mission profiles and their default parameters/priorities.
"""
with open('model/README.md', 'w') as f:
    f.write(readme_content)

print("Export complete. Testing model loading...")
# Test model loading
loaded_model = joblib.load('model/rf_model.joblib')
test_input = pd.DataFrame(0, index=[0], columns=X.columns)
test_input['alpha'] = 3.0
test_input['CL'] = 0.5
test_input['Re'] = 1e6
test_input['Camber'] = 0
test_input['Thickness'] = 0
pred = loaded_model.predict(test_input)
print(f"Test prediction CD: {pred[0]}")
