from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import engine, Base
from backend.routes import auth, predict, dataset, analytics, models, report

# Initialize database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ML-Based EV Battery State of Health Prediction API",
    description="Production-grade AI Analytics Platform for EV Battery Health, RUL, and Degradation Trends.",
    version="1.0.0"
)

# Allow all origins for seamless development and container networking
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router)
app.include_router(predict.router)
app.include_router(dataset.router)
app.include_router(analytics.router)
app.include_router(models.router)
app.include_router(report.router)

@app.get("/", tags=["Health"])
def health_check():
    return {
        "status": "online",
        "service": "ML-Based EV Battery State of Health Prediction API",
        "models_loaded": ["Ridge Regression", "Random Forest", "LSTM Proxy"]
    }
