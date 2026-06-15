import os
import joblib
import numpy as np

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")

def get_recommendation(soh: float):
    if soh >= 80.0:
        return "Continue EV Usage"
    elif soh >= 60.0:
        return "Downgrade to Stationary Storage"
    else:
        return "Retire Battery"

def generate_ai_insights(soh: float, rul: int, internal_res: float):
    if soh >= 85.0:
        summary = f"Excellent battery health ({round(soh, 1)}% SoH). The internal structure exhibits minimal lithium plating and solid electrolyte interphase (SEI) stability."
        risk = "Low Risk. Operating perfectly within optimal thermal and electrochemical limits."
        suggestions = [
            "Maintain charging habits between 20% and 80% SOC.",
            "Perform balancing charge once a month.",
            "Keep battery temperatures below 35°C during rapid charging."
        ]
    elif soh >= 70.0:
        summary = f"Moderate degradation detected ({round(soh, 1)}% SoH). Internal resistance ({round(internal_res, 4)} Ω) is rising, indicating SEI layer growth."
        risk = "Medium Risk. The battery will approach its automotive end-of-life threshold (70% SoH) in the near future."
        suggestions = [
            "Avoid DC Fast Charging unless absolutely necessary.",
            "Limit high-rate discharges and aggressive acceleration.",
            "Schedule a diagnostic cell imbalance inspection."
        ]
    else:
        summary = f"Severe capacity loss ({round(soh, 1)}% SoH). The battery has exceeded standard automotive lifecycle benchmarks and is recommended for repurposing."
        risk = "High Risk for EV operation. Substantial voltage sag under heavy load expected."
        suggestions = [
            "Transition pack to second-life stationary solar/energy storage.",
            "Limit maximum charge voltage to 4.05V per cell to prevent thermal runaway.",
            "Prepare for complete decommissioning and recycling."
        ]
    return summary, risk, suggestions

def run_prediction(cycle: int, voltage: float, current: float, temp: float, int_res: float, model_type: str = "Random Forest"):
    model_filename = "rf_model.pkl" if model_type == "Random Forest" else "ridge_model.pkl"
    model_path = os.path.join(MODEL_DIR, model_filename)
    
    if not os.path.exists(model_path):
        # Fallback heuristic calculation if model not found
        cap = 2.0 - 0.0014 * cycle
        soh = max(10.0, min(100.0, (cap / 2.0) * 100.0))
        rul = max(0, int(428 - cycle))
    else:
        models = joblib.load(model_path)
        X = pd.DataFrame([[cycle, voltage, current, temp, int_res]], 
                         columns=["cycle", "voltage", "current", "temperature", "internal_resistance"]) if 'pd' in globals() else np.array([[cycle, voltage, current, temp, int_res]])
        try:
            import pandas as pd
            X = pd.DataFrame([[cycle, voltage, current, temp, int_res]], columns=["cycle", "voltage", "current", "temperature", "internal_resistance"])
        except Exception:
            pass
        soh = float(models["soh"].predict(X)[0])
        rul = int(round(models["rul"].predict(X)[0]))
        soh = max(10.0, min(100.0, soh))
        rul = max(0, rul)
        
    rec = get_recommendation(soh)
    summary, risk, suggestions = generate_ai_insights(soh, rul, int_res)
    
    # Capacity degradation from baseline 2.0 Ah
    cap_degrad = round((100.0 - soh), 2)
    int_res_trend = round((int_res - 0.02) / 0.02 * 100.0, 2)
    
    return {
        "soh_percentage": round(soh, 2),
        "rul_cycles": rul,
        "capacity_degradation": cap_degrad,
        "internal_resistance_trend": int_res_trend,
        "recommendation_status": rec,
        "ai_explanation": summary,
        "maintenance_suggestions": suggestions,
        "risk_analysis": risk
    }
