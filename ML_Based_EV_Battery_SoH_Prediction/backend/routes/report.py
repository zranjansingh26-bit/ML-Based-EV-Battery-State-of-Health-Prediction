from fastapi import APIRouter, Response
from backend.models.schemas import PredictionOutput
from backend.services.report import create_pdf_report, create_csv_report

router = APIRouter(prefix="/generate-report", tags=["Reports"])

@router.post("/pdf")
def get_pdf_report(prediction_data: PredictionOutput):
    pdf_bytes = create_pdf_report(prediction_data.model_dump())
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=battery_health_report.pdf"}
    )

@router.post("/csv")
def get_csv_report(prediction_data: PredictionOutput):
    csv_str = create_csv_report(prediction_data.model_dump())
    return Response(
        content=csv_str,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=battery_health_result.csv"}
    )
