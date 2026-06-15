from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.domain import User, PredictionLog
from backend.models.schemas import PredictionInput, PredictionOutput
from backend.services.auth import get_current_user_optional
from backend.ml.predictor import run_prediction
from backend.services.ocr import extract_battery_data_from_image

router = APIRouter(prefix="/predict", tags=["Prediction"])

@router.post("/", response_model=PredictionOutput)
def make_prediction(
    input_data: PredictionInput, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user_optional)
):
    result = run_prediction(
        cycle=input_data.cycle,
        voltage=input_data.voltage,
        current=input_data.current,
        temp=input_data.temperature,
        int_res=input_data.internal_resistance,
        model_type=input_data.model_type
    )
    
    # Log prediction to DB if user is logged in
    if current_user:
        log = PredictionLog(
            user_id=current_user.id,
            model_used=input_data.model_type,
            input_cycles=input_data.cycle,
            voltage=input_data.voltage,
            current=input_data.current,
            temperature=input_data.temperature,
            internal_resistance=input_data.internal_resistance,
            predicted_soh=result["soh_percentage"],
            predicted_rul=result["rul_cycles"],
            recommendation_status=result["recommendation_status"]
        )
        db.add(log)
        db.commit()
        
    return result

@router.post("/ocr-extract")
async def ocr_extract_data(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(('.png', '.jpg', '.jpeg', '.bmp', '.pdf')):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload a PNG, JPG, or PDF screenshot.")
    
    contents = await file.read()
    extraction_res = extract_battery_data_from_image(contents)
    
    if not extraction_res["success"]:
        raise HTTPException(status_code=500, detail="Failed to process image data.")
        
    return extraction_res
