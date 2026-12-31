from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from ml_engine import ml_engine


app = FastAPI(title="Edusphere Academic ML API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionRequest(BaseModel):
    attendance_pct: float = Field(ge=0, le=100)
    assignment_pct: float = Field(ge=0, le=100)
    sessional_pct: float = Field(ge=0, le=100)
    practical_pct: float = Field(default=80, ge=0, le=100)
    co_mastery_pct: float = Field(default=75, ge=0, le=100)


class WhatIfRequest(BaseModel):
    attendance_pct: float = Field(ge=0, le=100)
    assignment_pct: float = Field(ge=0, le=100)
    sessional_pct: float = Field(ge=0, le=100)
    practical_pct: float = Field(default=80, ge=0, le=100)
    co_mastery_pct: float = Field(default=75, ge=0, le=100)
    hypothetical_sessional_pct: float | None = Field(default=None, ge=0, le=100)
    hypothetical_assignment_pct: float | None = Field(default=None, ge=0, le=100)
    hypothetical_attendance_boost: float | None = Field(default=None, ge=0, le=100)


@app.get("/api/health")
def health():
    return {"status": "ok", "model": "Random Forest + K-Means"}


@app.get("/api/ml/metrics")
def metrics():
    return ml_engine.model_metrics


@app.post("/api/predict/internal")
def predict_internal(request: PredictionRequest):
    return ml_engine.predict_internal(
        request.attendance_pct,
        request.assignment_pct,
        request.sessional_pct,
        request.practical_pct,
        request.co_mastery_pct,
    )


@app.post("/api/predict/what-if")
def predict_what_if(request: WhatIfRequest):
    return ml_engine.what_if_analysis(
        request.attendance_pct,
        request.assignment_pct,
        request.sessional_pct,
        request.hypothetical_sessional_pct,
        request.hypothetical_assignment_pct,
        request.hypothetical_attendance_boost,
    )
