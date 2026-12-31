"""
GameSense AI Studio — FastAPI backend.

Loads the locally trained TF-IDF + Logistic Regression pipeline created by
backend/train_sentiment.py. The frontend is currently in demo mode and is not
yet connected to these endpoints.
"""
from pathlib import Path
import json
import os
from typing import Optional

import joblib
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
MODEL_PATH = ROOT / "models" / "sentiment_pipeline.joblib"
METRICS_PATH = ROOT / "reports" / "model_metrics.json"

app = FastAPI(title="GameSense AI Studio API", version="2.1.0")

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
if MODEL_PATH.is_file():
    try:
        sentiment_model = joblib.load(MODEL_PATH)
    except Exception as exc:
        model_load_error = str(exc)


class ReviewRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=20000)


def explain_prediction(model, text: str, limit: int = 8):
    """Return the strongest positive and negative weighted review terms."""
    try:
        features = model.named_steps["features"]
        classifier = model.named_steps["clf"]
        vector = features.transform([text])
        coefficients = classifier.coef_[0]
        feature_names = features.get_feature_names_out()

        contributions = {}
        for index in vector.nonzero()[1]:
            name = feature_names[index]
            # Skip character n-grams so explanations show readable word features only.
            if not name.startswith("tfidfvectorizer-2__"):
                continue
            term = name.split("__", 1)[-1].strip()
            if len(term) < 3:
                continue
            weight = float(vector[0, index] * coefficients[index])
            contributions[term] = contributions.get(term, 0.0) + weight

        positive = sorted(
            ({"term": term, "weight": round(weight, 3)}
             for term, weight in contributions.items() if weight > 0),
            key=lambda item: item["weight"],
            reverse=True,
        )[:limit]
        negative = sorted(
            ({"term": term, "weight": round(weight, 3)}
             for term, weight in contributions.items() if weight < 0),
            key=lambda item: item["weight"],
        )[:limit]
        return {"positive": positive, "negative": negative}
    except Exception:
        return {"positive": [], "negative": []}


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "model_loaded": sentiment_model is not None,
        "model_path_exists": MODEL_PATH.is_file(),
        "model_load_error": model_load_error,
        "metrics_available": METRICS_PATH.is_file(),
    }


@app.get("/api/model/metrics")
def get_model_metrics():
    if not METRICS_PATH.is_file():
        return {
            "available": False,
            "message": "Metrics are unavailable. Run backend/train_sentiment.py first.",
        }
    try:
        metrics = json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise HTTPException(status_code=500, detail="Could not read model metrics.") from exc
    metrics["available"] = True
    return metrics


@app.post("/api/sentiment/analyze")
def analyze_sentiment(payload: ReviewRequest):
    review = payload.text.strip()
    if len(review) < 4:
        raise HTTPException(status_code=400, detail="Please enter at least 4 characters.")

    if sentiment_model is None:
        raise HTTPException(
            status_code=503,
            detail="Trained model is not loaded. Run backend/train_sentiment.py first.",
        )

    probabilities = sentiment_model.predict_proba([review])[0]
    classes = list(sentiment_model.classes_)
    try:
        positive_index = classes.index(True)
        negative_index = classes.index(False)
    except ValueError as exc:
        raise HTTPException(status_code=500, detail="Model labels are not Boolean.") from exc

    positive_probability = float(probabilities[positive_index])
    negative_probability = float(probabilities[negative_index])
    prediction = (
        "Unsure"
        if 0.40 <= positive_probability <= 0.60
        else ("Positive" if positive_probability > negative_probability else "Negative")
    )

    return {
        "is_demo": False,
        "prediction": prediction,
        "recommended": positive_probability > negative_probability,
        "confidence": round(max(positive_probability, negative_probability) * 100, 1),
        "probabilities": {
            "positive": round(positive_probability * 100, 1),
            "negative": round(negative_probability * 100, 1),
        },
        "why": explain_prediction(sentiment_model, review),
        "model_name": "Word TF-IDF (1-2) + char_wb TF-IDF (2-5) + Logistic Regression",
        "warning": (
            "Short review — prediction confidence may be lower."
            if len(review.split()) < 3 else None
        ),
    }
}
