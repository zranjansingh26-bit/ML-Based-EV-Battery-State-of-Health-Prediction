import os
import pandas as pd
import io
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.domain import User, Dataset
from backend.services.auth import get_current_user_optional

router = APIRouter(prefix="/dataset", tags=["Dataset"])
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")

@router.post("/upload")
async def upload_dataset(
    file: UploadFile = File(...), 
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user_optional)
):
    if not file.filename.endswith(('.csv', '.xlsx', '.xls')):
        raise HTTPException(status_code=400, detail="Only CSV or Excel files are supported")
    
    contents = await file.read()
    filename = f"user_{current_user.id if current_user else 'anon'}_{file.filename}"
    filepath = os.path.join(DATA_DIR, filename)
    
    try:
        if file.filename.endswith('.csv'):
            df = pd.read_csv(io.BytesIO(contents))
        else:
            df = pd.read_excel(io.BytesIO(contents))
            
        # Save locally
        df.to_csv(filepath, index=False)
        
        # Save metadata to DB
        ds = Dataset(
            name=file.filename,
            filename=filename,
            num_rows=len(df),
            user_id=current_user.id if current_user else None
        )
        db.add(ds)
        db.commit()
        db.refresh(ds)
        
        return {
            "success": True, 
            "message": f"Dataset '{file.filename}' uploaded successfully ({len(df)} rows)",
            "dataset_id": ds.id,
            "columns": list(df.columns),
            "preview": df.head(5).to_dict(orient="records")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process dataset: {str(e)}")

@router.get("/sample")
def get_sample_dataset():
    sample_path = os.path.join(DATA_DIR, "nasa_battery_dataset_sample.csv")
    if not os.path.exists(sample_path):
        from backend.ml.dataset_generator import generate_sample_dataset
        generate_sample_dataset()
        
    df = pd.read_csv(sample_path)
    return {
        "success": True,
        "name": "NASA PCoE Battery Dataset (Sample)",
        "num_rows": len(df),
        "columns": list(df.columns),
        "preview": df.head(15).to_dict(orient="records"),
        "full_data": df.to_dict(orient="records")
    }
