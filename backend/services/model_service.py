import os
import json
import joblib
import pandas as pd
import numpy as np
from backend.services.airfoil_service import airfoil_service

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "model")

class ModelService:
    def __init__(self):
        self.model = None
        self.metadata = None
        self.features = []

    def load_model(self):
        self.model = joblib.load(os.path.join(MODEL_DIR, "rf_model.joblib"))
        with open(os.path.join(MODEL_DIR, "model_metadata.json"), "r") as f:
            self.metadata = json.load(f)
            self.features = self.metadata['features']
            
    def is_loaded(self):
        return self.model is not None

    def predict_top_airfoils(self, mission_type: str, target_cl: float, re: float, alpha: float):
        if not self.is_loaded():
            self.load_model()
            
        categories = airfoil_service.get_categories()
        mission = categories.get(mission_type, categories.get("Custom Parameters", {}))
        sort_metric = mission.get("priority", "L/D")
        
        airfoils = airfoil_service.get_airfoils()
        
        results = []
        for row in airfoils:
            input_dict = {f: 0 for f in self.features}
            input_dict['alpha'] = alpha
            input_dict['CL'] = target_cl
            input_dict['Re'] = re
            input_dict['Camber'] = row['Camber']
            input_dict['Thickness'] = row['Thickness']
            
            if f"Airfoil_{row['Airfoil']}" in input_dict:
                input_dict[f"Airfoil_{row['Airfoil']}"] = 1
            if f"Category_{row['Category']}" in input_dict:
                input_dict[f"Category_{row['Category']}"] = 1
                
            input_df = pd.DataFrame([input_dict])
            input_df = input_df[self.features]
            
            pred_cd = self.model.predict(input_df)[0]
            # Avoid division by zero
            ld_ratio = target_cl / pred_cd if pred_cd != 0 else 0
            
            results.append({
                "name": row['Airfoil'],
                "predicted_cl": target_cl,
                "predicted_cd": pred_cd,
                "efficiency_ld": ld_ratio,
                "category": row['Category']
            })
            
        # Sort
        if sort_metric == "CD":
            results = sorted(results, key=lambda x: x["predicted_cd"])
        else:
            results = sorted(results, key=lambda x: x["efficiency_ld"], reverse=True)
            
        top_5 = results[:5]
        
        final_results = []
        for i, res in enumerate(top_5):
            res["rank"] = i + 1
            final_results.append(res)
            
        return final_results

model_service = ModelService()
