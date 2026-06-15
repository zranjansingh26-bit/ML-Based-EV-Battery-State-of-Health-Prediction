import os
import joblib
from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/models", tags=["Models"])
MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")

@router.get("/metrics")
def get_model_metrics():
    metrics_path = os.path.join(MODEL_DIR, "model_metrics.pkl")
    if not os.path.exists(metrics_path):
        from backend.ml.dataset_generator import train_and_save_models
        metrics = train_and_save_models()
    else:
        metrics = joblib.load(metrics_path)
        
    # Convert dict to array format for easy frontend mapping
    result_list = []
    for model_name, data in metrics.items():
        result_list.append({
            "model_name": model_name,
            "rmse": data["rmse"],
            "mae": data["mae"],
            "r2_score": data["r2_score"],
            "training_time_sec": data["training_time_sec"]
        })
    return result_list

@router.post("/train")
def trigger_training():
    try:
        from backend.ml.dataset_generator import train_and_save_models
        metrics = train_and_save_models()
        return {"success": True, "message": "ML models retrained successfully across new dataset observations.", "metrics": metrics}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Model training pipeline failed: {str(e)}")
