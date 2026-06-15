# ML-Based EV Battery State of Health Prediction

A production-grade AI analytics platform for predicting electric vehicle (EV) battery State of Health (SoH), Remaining Useful Life (RUL), capacity degradation trends, and automated repurposing status recommendations.

## Platform Features

1. **State of Health (SoH %)** & **Remaining Useful Life (RUL)** high-precision predictions.
2. **Multi-Model ML Architecture**: Simultaneous evaluation of Ridge Regression, Random Forest Regressors, and LSTM sequence networks.
3. **Automated Repurposing Recommendations**: Classifies battery packs into actionable lifecycle tiers:
   - *Continue EV Usage* ($\ge 80\%$ SoH)
   - *Downgrade to Stationary Storage* ($60\% - 80\%$ SoH)
   - *Retire Battery* ($< 60\%$ SoH)
4. **OCR Computer Vision Ingestion**: Upload battery reading screenshots or multimeter charts to extract telemetry parameters automatically.
5. **Streamlit-Like Interactive Analytics**: Sliders, cycle filters, and animated Recharts curves (capacity fade, voltage sag, feature importance).
6. **Downloadable PDF & CSV Reports**: Professional diagnostic reports generated on the fly.
7. **Interactive AI Chatbot Assistant**: Answers complex battery electrochemistry inquiries instantly.

---

## Tech Stack Overview

### Frontend
- React 18 (Vite)
- Tailwind CSS v3.4 (Dark Futuristic Neon Glassmorphism)
- Recharts (Interactive Animated Curves & Radar Charts)
- Lucide React (Premium Icons)
- Axios & React Router

### Backend & Machine Learning
- Python FastAPI & Uvicorn
- Scikit-Learn & TensorFlow/Keras
- Pandas & NumPy for Data Ingestion
- FPDF2 for PDF Generation
- SQLAlchemy & SQLite (Zero-Config Persistence)
- PyJWT & Passlib (Secure Authentication)
- Pillow / PyTesseract (Computer Vision OCR)

---

## Local Setup & Deployment Instructions

### 1. Standalone Execution (Development Mode)

#### Start FastAPI Backend Server
```bash
# Navigate to project root
cd "c:\Users\RANJAN\Desktop\ML-Based EV Battery State of Health Prediction\ML_Based_EV_Battery_SoH_Prediction"

# Install Python dependencies
pip install -r requirements.txt

# Run Uvicorn server on port 8000
uvicorn backend.main:app --reload --port 8000
```

#### Start React Vite Frontend
Open a new terminal window:
```bash
cd "c:\Users\RANJAN\Desktop\ML-Based EV Battery State of Health Prediction\ML_Based_EV_Battery_SoH_Prediction\frontend"

# Install Node modules
npm install

# Start Vite dev server on port 5173
npm run dev
```

---

### 2. Multi-Container Docker Deployment

The platform is fully containerized with `docker-compose`.

```bash
# Build and run containers in detached mode
docker-compose up --build -d

# Check running containers
docker-compose ps
```

- **Backend API**: `http://localhost:8000`
- **Frontend App**: `http://localhost:5173`

---

## Project Folder Structure

```text
ML_Based_EV_Battery_SoH_Prediction/
├── backend/                  # FastAPI & ML Engine
│   ├── data/                 # NASA PCoE sample telemetry
│   ├── ml/                   # Model training & prediction logic
│   ├── models/               # SQLAlchemy models & Pydantic schemas
│   ├── routes/               # API endpoints (Auth, Predict, Analytics)
│   ├── services/             # JWT, OCR extraction, PDF generator
│   └── main.py               # Main FastAPI server entry point
├── frontend/                 # React 18 Vite App
│   ├── src/
│   │   ├── components/       # Navbar, Footer, 3D Battery, Chatbot
│   │   ├── pages/            # Dashboard, Analytics, Research, Metrics
│   │   ├── services/         # Axios API Client
│   │   ├── index.css         # Tailwind directives & glassmorphism
│   │   └── App.jsx           # App routing & layout
│   ├── index.html            # HTML entry
│   └── tailwind.config.js    # Neon gradient theme
├── docker-compose.yml        # Docker composition setup
├── Dockerfile.backend        # Backend container definition
├── Dockerfile.frontend       # Frontend container definition
└── README.md                 # Project documentation
```

---

## License & Attribution
Designed for the electric vehicle and clean energy sector. NASA Prognostics Center of Excellence (PCoE) battery dataset baseline parameters utilized for diagnostic benchmarking.
