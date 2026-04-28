from fastapi import APIRouter, HTTPException
from backend.schemas.prediction import PredictionRequest, PredictionResponse
from backend.services.model_service import model_service

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
async def predict(req: PredictionRequest):
    try:
        top_airfoils = model_service.predict_top_airfoils(
            req.mission_type,
            req.target_cl,
            req.reynolds_number,
            req.angle_of_attack
        )
        return PredictionResponse(
            top_airfoils=top_airfoils,
            input_summary=req.model_dump()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
