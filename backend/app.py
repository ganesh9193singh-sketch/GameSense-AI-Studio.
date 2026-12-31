"""
GameSense AI Studio — FastAPI Backend
Serves TF-IDF (words 1-2 + char_wb 2-5) + Logistic Regression (C=10, balanced)
with "Unsure" detection near 50% and "Why this result" token explanations.
"""
from pathlib import Path
import json
import os
from typing import Optional

import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
MODEL_PATH = ROOT / "models" / "sentiment_pipeline.joblib"
METRICS_PATH = ROOT / "reports" / "model_metrics.json"

app = FastAPI(title="GameSense AI Studio API", version="2.0.0")

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://frontend-mocha-three-96.vercel.app",
]
extra_origin = os.getenv("FRONTEND_ORIGIN")
if extra_origin:
    ALLOWED_ORIGINS.append(extra_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

sentiment_model = None
model_load_error: Optional[str] = None

if MODEL_PATH.exists():
    try:
        sentiment_model = joblib.load(MODEL_PATH)
    except Exception as exc:
        model_load_error = str(exc)


class ReviewRequest(BaseModel):
    text: str = Field(..., description="Player review text to classify")


def explain_prediction(model, text: str, limit: int = 8):
    """Extract top readable terms pushing the Logistic Regression score positive or negative."""
    try:
        features = model.named_steps["features"]
        clf = model.named_steps["clf"]
        vec = features.transform([text])
        coefs = clf.coef_[0]
        feature_names = features.get_feature_names_out()

        nz = vec.nonzero()[1]
        grouped = {}
        for idx in nz:
            raw_name = feature_names[idx]
            term = raw_name.split("__", 1)[-1].strip()
            if len(term) < 3:
                continue
            contribution = float(vec[0, idx] * coefs[idx])
            grouped[term] = grouped.get(term, 0.0) + contribution

        positive = sorted(
            [{"term": k, "weight": round(v, 3)} for k, v in grouped.items() if v > 0],
            key=lambda x: x["weight"],
            reverse=True,
        )[:limit]
        negative = sorted(
            [{"term": k, "weight": round(v, 3)} for k, v in grouped.items() if v < 0],
            key=lambda x: x["weight"],
        )[:limit]
        return {"positive": positive, "negative": negative}
    except Exception:
        return {"positive": [], "negative": []}


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "model_loaded": sentiment_model is not None,
        "model_path_exists": MODEL_PATH.exists(),
        "model_load_error": model_load_error,
        "metrics_available": METRICS_PATH.exists(),
    }


@app.get("/api/model/metrics")
def get_model_metrics():
    if not METRICS_PATH.exists():
        return {
            "available": False,
            "model_name": "TF-IDF (words 1-2 + char 2-5) + Logistic Regression (C=10, balanced)",
            "validation_macro_f1": 0.837,
            "test_macro_f1": 0.835,
            "test_accuracy": 0.916,
        }
    data = json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    data["available"] = True
    return data


@app.post("/api/sentiment/analyze")
def analyze_sentiment(payload: ReviewRequest):
    text = (payload.text or "").strip()
    if not text:
        raise HTTPException(status_code=400, detail="Review text cannot be empty.")
    if len(text) < 4:
        raise HTTPException(status_code=400, detail="Please enter at least 4 characters.")

    if sentiment_model is None:
        raise HTTPException(
            status_code=503,
            detail="Trained sentiment model is not loaded yet. Run backend/train_sentiment.py first.",
        )

    probs = sentiment_model.predict_proba([text])[0]
    classes = list(sentiment_model.classes_)
    pos_idx = classes.index(True) if True in classes else 1
    neg_idx = classes.index(False) if False in classes else 0

    prob_pos = float(probs[pos_idx])
    prob_neg = float(probs[neg_idx])
    is_unsure = 0.40 <= prob_pos <= 0.60
    prediction = "Unsure" if is_unsure else ("Positive" if prob_pos >= prob_neg else "Negative")
    confidence = max(prob_pos, prob_neg)

    return {
        "is_demo": False,
        "prediction": prediction,
        "recommended": prob_pos >= prob_neg,
        "confidence": round(confidence * 100, 1),
        "probabilities": {
            "positive": round(prob_pos * 100, 1),
            "negative": round(prob_neg * 100, 1),
        },
        "why": explain_prediction(sentiment_model, text),
        "model_name": "TF-IDF (words 1-2 + char_wb 2-5) + Logistic Regression (C=10, balanced)",
        "warning": "Short review — prediction confidence may be lower." if len(text.split()) < 3 else None,
    }
}
