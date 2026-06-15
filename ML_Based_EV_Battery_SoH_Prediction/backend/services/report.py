import os
import io
import pandas as pd
from datetime import datetime
from fpdf import FPDF

def create_pdf_report(prediction_data: dict, user_info: dict = None):
    pdf = FPDF()
    pdf.add_page()
    
    # Colors & Theme (Dark Futuristic inspired header)
    pdf.set_fill_color(15, 23, 42) # Slate 900
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("helvetica", "B", 18)
    pdf.cell(0, 20, " EV Battery AI Diagnostics Report ", align="C", fill=True)
    pdf.ln(25)
    
    # Metadata
    pdf.set_text_color(50, 50, 50)
    pdf.set_font("helvetica", "", 10)
    pdf.cell(0, 6, f"Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", align="R")
    pdf.ln(12)
    
    # Section: Executive Summary
    pdf.set_font("helvetica", "B", 14)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 10, "1. Executive Prediction Summary", border="B")
    pdf.ln(12)
    
    pdf.set_font("helvetica", "", 11)
    soh = prediction_data.get("soh_percentage", 0)
    rul = prediction_data.get("rul_cycles", 0)
    rec = prediction_data.get("recommendation_status", "N/A")
    
    pdf.cell(80, 8, f"State of Health (SoH): {soh}%")
    pdf.cell(80, 8, f"Remaining Useful Life (RUL): {rul} cycles")
    pdf.ln(8)
    pdf.cell(80, 8, f"Capacity Fade: {prediction_data.get('capacity_degradation', 0)}%")
    pdf.cell(80, 8, f"Resistance Trend: +{prediction_data.get('internal_resistance_trend', 0)}%")
    pdf.ln(12)
    
    # Recommendation Box
    pdf.set_font("helvetica", "B", 12)
    if rec == "Continue EV Usage":
        pdf.set_fill_color(220, 252, 231)
        pdf.set_text_color(21, 128, 61)
    elif rec == "Downgrade to Stationary Storage":
        pdf.set_fill_color(254, 249, 195)
        pdf.set_text_color(161, 98, 7)
    else:
        pdf.set_fill_color(254, 226, 226)
        pdf.set_text_color(185, 28, 28)
        
    pdf.cell(0, 12, f" AI Recommendation Status: {rec} ", align="C", fill=True)
    pdf.ln(18)
    
    # Section: AI Insights & Risk Analysis
    pdf.set_font("helvetica", "B", 14)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 10, "2. AI Health & Risk Analysis", border="B")
    pdf.ln(12)
    
    pdf.set_font("helvetica", "", 11)
    pdf.multi_cell(0, 7, f"Diagnostics Summary:\n{prediction_data.get('ai_explanation', '')}")
    pdf.ln(6)
    pdf.multi_cell(0, 7, f"Risk Evaluation:\n{prediction_data.get('risk_analysis', '')}")
    pdf.ln(12)
    
    # Section: Maintenance Suggestions
    pdf.set_font("helvetica", "B", 14)
    pdf.cell(0, 10, "3. Actionable Maintenance Suggestions", border="B")
    pdf.ln(12)
    
    pdf.set_font("helvetica", "", 11)
    for sug in prediction_data.get("maintenance_suggestions", []):
        pdf.cell(7, 7, "-")
        pdf.multi_cell(0, 7, sug)
        
    pdf.ln(15)
    pdf.set_font("helvetica", "I", 9)
    pdf.set_text_color(120, 120, 120)
    pdf.cell(0, 10, "CONFIDENTIAL - ML-Based EV Battery State of Health Prediction Platform", align="C")
    
    output = io.BytesIO()
    pdf.output(output)
    output.seek(0)
    return output.getvalue()

def create_csv_report(prediction_data: dict):
    df = pd.DataFrame([{
        "Timestamp": datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        "SoH_Percentage": prediction_data.get("soh_percentage"),
        "RUL_Cycles": prediction_data.get("rul_cycles"),
        "Capacity_Degradation_Percent": prediction_data.get("capacity_degradation"),
        "Resistance_Trend_Percent": prediction_data.get("internal_resistance_trend"),
        "Recommendation_Status": prediction_data.get("recommendation_status"),
        "Risk_Analysis": prediction_data.get("risk_analysis")
    }])
    output = io.StringIO()
    df.to_csv(output, index=False)
    return output.getvalue()
