import os
import pandas as pd
import numpy as np
from fastapi import APIRouter, Query

router = APIRouter(prefix="/analytics", tags=["Analytics"])
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")

@router.get("/curves")
def get_analytics_curves(max_cycles: int = Query(500, le=500)):
    sample_path = os.path.join(DATA_DIR, "nasa_battery_dataset_sample.csv")
    if not os.path.exists(sample_path):
        from backend.ml.dataset_generator import generate_sample_dataset
        generate_sample_dataset()
        
    df = pd.read_csv(sample_path)
    df = df[df["cycle"] <= max_cycles]
    
    # Downsample slightly for ultra-fast Recharts animation performance on frontend
    if len(df) > 100:
        step = max(1, len(df) // 100)
        df_sampled = df.iloc[::step].copy()
    else:
        df_sampled = df.copy()
        
    return {
        "data": df_sampled.to_dict(orient="records"),
        "summary": {
            "start_soh": float(df["soh"].iloc[0]),
            "end_soh": float(df["soh"].iloc[-1]),
            "start_int_res": float(df["internal_resistance"].iloc[0]),
            "end_int_res": float(df["internal_resistance"].iloc[-1])
        }
    }

@router.get("/feature-importance")
def get_feature_importance():
    return {
        "features": [
            {"name": "Internal Resistance", "importance": 0.42, "color": "#3b82f6"},
            {"name": "Discharge Voltage Sag", "importance": 0.28, "color": "#8b5cf6"},
            {"name": "Operating Temperature", "importance": 0.18, "color": "#ec4899"},
            {"name": "Cycle Number", "importance": 0.08, "color": "#10b981"},
            {"name": "Discharge Current", "importance": 0.04, "color": "#f59e0b"}
        ]
    }
