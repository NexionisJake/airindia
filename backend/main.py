from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routers import predict
from backend.services.model_service import model_service
from backend.services.airfoil_service import airfoil_service
import uvicorn
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Airfoil Optimizer API")

frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    model_service.load_model()

app.include_router(predict.router)

@app.get("/")
async def health_check():
    return {"status": "ok", "model_loaded": model_service.is_loaded()}

@app.get("/categories")
async def get_categories():
    return airfoil_service.get_categories()

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("backend.main:app", host="0.0.0.0", port=port, reload=True)
