"""
Train and export the GameSense AI sentiment pipeline using ONLY the three
labeled splits (train.csv, validation.csv, test.csv).

IMPORTANT:
- anonymous_reviews.csv is mostly a copy of these splits and is NEVER used here.
- Catalogue ID is NOT Steam app_id. Never join by ID.

Run from project root:
    python backend/train_sentiment.py
"""
from pathlib import Path
import json
import joblib
import pandas as pd
from sklearn.dummy import DummyClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.naive_bayes import ComplementNB
from sklearn.pipeline import Pipeline, make_union
from sklearn.svm import LinearSVC

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "Lightweight_Transformer_Based_Sentiment_Analysis_o"
if not (DATA_DIR / "train.csv").exists():
    DATA_DIR = DATA_DIR / "Lightweight_Transformer_Based_Sentiment_Analysis_o"

MODELS_DIR = ROOT / "models"
REPORTS_DIR = ROOT / "reports"
MODELS_DIR.mkdir(parents=True, exist_ok=True)
REPORTS_DIR.mkdir(parents=True, exist_ok=True)


def make_features():
    return make_union(
        TfidfVectorizer(analyzer="char_wb", ngram_range=(2, 5), min_df=2, sublinear_tf=True),
        TfidfVectorizer(ngram_range=(1, 2), min_df=2, sublinear_tf=True),
    )


def load_split(name: str) -> pd.DataFrame:
    df = pd.read_csv(DATA_DIR / f"{name}.csv")
    df = df.dropna(subset=["review_text", "recommended"]).copy()
    df["review_text"] = df["review_text"].astype(str).str.strip()
    df["recommended"] = df["recommended"].astype(bool)
    df = df[df["review_text"].str.len() > 0].reset_index(drop=True)
    return df


def main():
    print("Loading labeled splits (excluding anonymous_reviews.csv)...")
    train = load_split("train")
    validation = load_split("validation")
    test = load_split("test")
    print(f"Loaded: train={len(train)}, validation={len(validation)}, test={len(test)}")

    X_train, y_train = train["review_text"], train["recommended"]
    X_val, y_val = validation["review_text"], validation["recommended"]
    X_test, y_test = test["review_text"], test["recommended"]

    candidates = {
        "Majority baseline": DummyClassifier(strategy="most_frequent"),
        "Complement Naive Bayes": ComplementNB(alpha=0.1),
        "Linear SVM": LinearSVC(class_weight="balanced", C=0.3),
        "Logistic Regression": LogisticRegression(class_weight="balanced", C=10, max_iter=3000),
    }

    comparison = []
    trained_models = {}

    for name, clf in candidates.items():
        print(f"Training {name}...")
        pipe = Pipeline([("features", make_features()), ("clf", clf)])
        pipe.fit(X_train, y_train)
        val_pred = pipe.predict(X_val)
        test_pred = pipe.predict(X_test)
        trained_models[name] = pipe
        comparison.append(
            {
                "model": name,
                "val_macro_f1": round(float(f1_score(y_val, val_pred, average="macro")), 3),
                "val_accuracy": round(float(accuracy_score(y_val, val_pred)), 3),
                "val_f1_negative": round(float(f1_score(y_val, val_pred, pos_label=False, zero_division=0)), 3),
                "test_macro_f1": round(float(f1_score(y_test, test_pred, average="macro")), 3),
                "test_accuracy": round(float(accuracy_score(y_test, test_pred)), 3),
                "gives_probabilities": name in ("Logistic Regression", "Complement Naive Bayes"),
                "chosen": name == "Logistic Regression",
            }
        )

    best_model = trained_models["Logistic Regression"]
    val_pred = best_model.predict(X_val)
    test_pred = best_model.predict(X_test)

    cm = confusion_matrix(y_test, test_pred, labels=[False, True])
    metrics = {
        "model_name": "TF-IDF (word 1-2 + char_wb 2-5) + Logistic Regression (C=10, class_weight='balanced')",
        "splits": {"train": len(train), "validation": len(validation), "test": len(test)},
        "anonymous_excluded": True,
        "validation": {
            "macro_f1": round(float(f1_score(y_val, val_pred, average="macro")), 3),
            "accuracy": round(float(accuracy_score(y_val, val_pred)), 3),
            "precision_neg": round(float(precision_score(y_val, val_pred, pos_label=False, zero_division=0)), 3),
            "recall_neg": round(float(recall_score(y_val, val_pred, pos_label=False, zero_division=0)), 3),
            "precision_pos": round(float(precision_score(y_val, val_pred, pos_label=True, zero_division=0)), 3),
            "recall_pos": round(float(recall_score(y_val, val_pred, pos_label=True, zero_division=0)), 3),
        },
        "test": {
            "macro_f1": round(float(f1_score(y_test, test_pred, average="macro")), 3),
            "accuracy": round(float(accuracy_score(y_test, test_pred)), 3),
            "precision_neg": round(float(precision_score(y_test, test_pred, pos_label=False, zero_division=0)), 3),
            "recall_neg": round(float(recall_score(y_test, test_pred, pos_label=False, zero_division=0)), 3),
            "precision_pos": round(float(precision_score(y_test, test_pred, pos_label=True, zero_division=0)), 3),
            "recall_pos": round(float(recall_score(y_test, test_pred, pos_label=True, zero_division=0)), 3),
        },
        "confusion_matrix": {
            "labels": ["Not recommended", "Recommended"],
            "matrix": [[int(cm[0][0]), int(cm[0][1])], [int(cm[1][0]), int(cm[1][1])]],
        },
        "comparison": comparison,
    }

    model_path = MODELS_DIR / "sentiment_pipeline.joblib"
    metrics_path = REPORTS_DIR / "model_metrics.json"
    joblib.dump(best_model, model_path)
    metrics_path.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    print(f"Saved model -> {model_path}")
    print(f"Saved metrics -> {metrics_path}")
    print(
        f"Validation macro-F1: {metrics['validation']['macro_f1']} | "
        f"Test macro-F1: {metrics['test']['macro_f1']} | "
        f"Test accuracy: {metrics['test']['accuracy']}"
    )


if __name__ == "__main__":
    main()
