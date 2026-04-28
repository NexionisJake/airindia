import json
import os

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")

class AirfoilService:
    def __init__(self):
        with open(os.path.join(DATA_DIR, "airfoils.json"), "r") as f:
            self.airfoils = json.load(f)
            
        with open(os.path.join(DATA_DIR, "categories.json"), "r") as f:
            self.categories = json.load(f)

    def get_categories(self):
        return self.categories
        
    def get_airfoils(self):
        return self.airfoils

airfoil_service = AirfoilService()
