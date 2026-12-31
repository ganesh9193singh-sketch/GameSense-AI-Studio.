# GameSense AI API

FastAPI backend source for the GameSense AI sentiment-analysis workflow.

## Setup

From the repository root, create a Python virtual environment and install dependencies:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\\Scripts\\Activate.ps1
pip install -r backend/requirements.txt
uvicorn backend.app:app --reload
```

## Endpoints

- `GET /api/health`
- `GET /api/model/metrics`
- `POST /api/sentiment/analyze`

The API loads `models/sentiment_pipeline.joblib` when available. The trained model artifact is not included in this repository. Run the training script after placing the labelled review CSV files in its expected local dataset directory.

The current frontend Review Analyzer uses a separate local demo function and is not yet connected to this API.
