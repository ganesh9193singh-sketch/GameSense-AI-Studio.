"""Train and export the GameSense AI sentiment pipeline.

Uses only the labelled train, validation and test splits. The anonymous review
corpus is deliberately excluded. Run from the repository root:

    python backend/train_sentiment.py

If the CSVs are stored elsewhere:

    python backend/train_sentiment.py --data-dir /path/to/source_csv_folder
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.dummy import DummyClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score, confusion_matrix, f1_score, precision_score, recall_score
)
from sklearn.naive_bayes import ComplementNB
from sklearn.pipeline import Pipeline, make_union
from sklearn.svm import LinearSVC

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DATA_DIR = ROOT / "data" / "processed"
MODELS_DIR = ROOT / "models"
REPORTS_DIR = ROOT / "reports"


def parse_recommended(value: object) -> bool:
    """Parse CSV booleans safely; bool('False') would incorrectly be True."""
    if isinstance(value, bool):
        return value
    if pd.isna(value):
        raise ValueError("recommended contains a missing value")
    normalized = str(value).strip().lower()
    if normalized in {"true", "1", "yes", "y"}:
        return True
    if normalized in {"false", "0", "no", "n"}:
        return False
    raise ValueError(f"Unrecognized recommended value: {value!r}")


def make_features():
    return make_union(
        TfidfVectorizer(
            analyzer="char_wb", ngram_range=(2, 5), min_df=2, sublinear_tf=True
        ),
        TfidfVectorizer(ngram_range=(1, 2), min_df=2, sublinear_tf=True),
    )


def load_split(data_dir: Path, name: str, combined: pd.DataFrame | None = None) -> pd.DataFrame:
    path = data_dir / f"{name}.csv"
    if path.is_file():
        df = pd.read_csv(path)
    elif combined is not None:
        if "source_dataset" not in combined.columns:
            raise ValueError("Combined CSV must contain a source_dataset column.")
        df = combined.loc[combined["source_dataset"].eq(name)].copy()
    else:
        raise FileNotFoundError(
            f"Missing {path}. Provide the split CSV files or GameSense_AI_Combined.csv "
            "in this folder, or pass the folder with --data-dir."
        )
    required = {"review_text", "recommended"}
    missing = required.difference(df.columns)
    if missing:
        raise ValueError(f"{name}.csv is missing required columns: {sorted(missing)}")
    df = df.dropna(subset=["review_text", "recommended"]).copy()
    df["review_text"] = df["review_text"].astype(str).str.strip()
    df = df[df["review_text"].ne("")].copy()
    try:
        df["recommended"] = df["recommended"].map(parse_recommended)
    except ValueError as exc:
        raise ValueError(f"Invalid label in {name}: {exc}") from exc
    if df["recommended"].nunique() != 2:
        raise ValueError(f"{name} must contain both True and False labels.")
    return df.reset_index(drop=True)


def evaluate(y_true, y_pred):
    return {
        "macro_f1": round(float(f1_score(y_true, y_pred, average="macro")), 3),
        "accuracy": round(float(accuracy_score(y_true, y_pred)), 3),
        "precision_neg": round(float(precision_score(y_true, y_pred, pos_label=False, zero_division=0)), 3),
        "recall_neg": round(float(recall_score(y_true, y_pred, pos_label=False, zero_division=0)), 3),
        "precision_pos": round(float(precision_score(y_true, y_pred, pos_label=True, zero_division=0)), 3),
        "recall_pos": round(float(recall_score(y_true, y_pred, pos_label=True, zero_division=0)), 3),
    }


def main():
    parser = argparse.ArgumentParser(description="Train the GameSense AI sentiment model.")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA_DIR)
    args = parser.parse_args()
    data_dir = args.data_dir.expanduser().resolve()

    print(f"Loading labelled splits from: {data_dir}")
    combined_path = data_dir / "GameSense_AI_Combined.csv"
    if not combined_path.is_file():
        combined_path = ROOT / "data" / "processed" / "GameSense_AI_Combined.csv"
    combined = pd.read_csv(combined_path, dtype=str) if combined_path.is_file() else None
    train = load_split(data_dir, "train", combined)
    validation = load_split(data_dir, "validation", combined)
    test = load_split(data_dir, "test", combined)
    print(f"Rows: train={len(train)}, validation={len(validation)}, test={len(test)}")
    print("The anonymous_reviews.csv corpus is not used.")

    candidates = {
        "Majority baseline": DummyClassifier(strategy="most_frequent"),
        "Complement Naive Bayes": ComplementNB(alpha=0.1),
        "Linear SVM": LinearSVC(class_weight="balanced", C=0.3),
        "Logistic Regression": LogisticRegression(
            class_weight="balanced", C=10, max_iter=3000
        ),
    }

    comparison = []
    trained_models = {}
    for name, classifier in candidates.items():
        print(f"Training {name}...")
        pipeline = Pipeline([("features", make_features()), ("clf", classifier)])
        pipeline.fit(train["review_text"], train["recommended"])
        validation_predictions = pipeline.predict(validation["review_text"])
        comparison.append({
            "model": name,
            "validation": evaluate(validation["recommended"], validation_predictions),
            "selected": name == "Logistic Regression",
        })
        trained_models[name] = pipeline

    # Logistic Regression remains the selected probability-capable project model.
    selected_model = trained_models["Logistic Regression"]
    validation_predictions = selected_model.predict(validation["review_text"])
    test_predictions = selected_model.predict(test["review_text"])
    matrix = confusion_matrix(test["recommended"], test_predictions, labels=[False, True])

    metrics = {
        "model_name": "Word TF-IDF (1-2) + char_wb TF-IDF (2-5) + Logistic Regression (C=10, balanced)",
        "splits": {"train": len(train), "validation": len(validation), "test": len(test)},
        "anonymous_excluded": True,
        "validation": evaluate(validation["recommended"], validation_predictions),
        "test": evaluate(test["recommended"], test_predictions),
        "confusion_matrix": {
            "labels": ["Not recommended", "Recommended"],
            "matrix": matrix.astype(int).tolist(),
        },
        "comparison": comparison,
    }

    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    model_path = MODELS_DIR / "sentiment_pipeline.joblib"
    metrics_path = REPORTS_DIR / "model_metrics.json"
    joblib.dump(selected_model, model_path)
    metrics_path.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    print(f"Saved model: {model_path}")
    print(f"Saved metrics: {metrics_path}")
    print(
        f"Validation macro-F1={metrics['validation']['macro_f1']} | "
        f"Test macro-F1={metrics['test']['macro_f1']} | "
        f"Test accuracy={metrics['test']['accuracy']}"
    )


if __name__ == "__main__":
    main()
