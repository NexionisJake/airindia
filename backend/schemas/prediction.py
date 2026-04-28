from pydantic import BaseModel
from typing import List, Optional

class PredictionRequest(BaseModel):
    mission_type: str
    target_cl: float
    reynolds_number: float
    angle_of_attack: float

class AirfoilResult(BaseModel):
    rank: int
    name: str
    predicted_cl: float
    predicted_cd: float
    efficiency_ld: float
    category: str

class PredictionResponse(BaseModel):
    top_airfoils: List[AirfoilResult]
    input_summary: dict
