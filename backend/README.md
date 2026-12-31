# GameSense AI API

FastAPI backend for the GameSense AI sentiment model.

## Setup

From the repository root:

```bash
python -m venv .venv
```

Activate the environment, then install dependencies:

```bash
pip install -r backend/requirements.txt
uvicorn backend.app:app --reload
```

## Train the model

The training script can read either the combined project CSV or the three labelled source split files.

With the combined CSV in `data/processed/GameSense_AI_Combined.csv`:

```bash
python backend/train_sentiment.py
```

With separate train, validation and test files:

```bash
python backend/train_sentiment.py --data-dir path/to/source_csv_folder
```

The script excludes the anonymous review partition, writes `models/sentiment_pipeline.joblib`, and saves evaluation results to `reports/model_metrics.json`.

## Endpoints

- `GET /api/health`
- `GET /api/model/metrics`
- `POST /api/sentiment/analyze`

The frontend Review Analyzer currently uses a client-side demonstration function and is not yet connected to this API.
