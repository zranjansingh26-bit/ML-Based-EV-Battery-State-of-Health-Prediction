from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class PredictionInput(BaseModel):
    cycle: int
    voltage: float
    current: float
    temperature: float
    internal_resistance: float
    model_type: Optional[str] = "Random Forest"

    model_config = ConfigDict(protected_namespaces=())

class PredictionOutput(BaseModel):
    soh_percentage: float
    rul_cycles: int
    capacity_degradation: float
    internal_resistance_trend: float
    recommendation_status: str
    ai_explanation: str
    maintenance_suggestions: List[str]
    risk_analysis: str

class ModelMetricResponse(BaseModel):
    model_name: str
    rmse: float
    mae: float
    r2_score: float
    training_time_sec: float
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True, protected_namespaces=())
