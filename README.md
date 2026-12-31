# GameSense AI Studio

> An intelligent gaming discovery and review-analysis project combining a React-based gaming experience with a Python machine-learning research pipeline.

**Live website:** https://frontend-mocha-three-96.vercel.app/

## Project overview

GameSense AI Studio is a portfolio and learning project built around PC game discovery, catalogue exploration, recommendation-style discovery, similarity exploration, gaming insights, and player-review sentiment research.

The project has two related parts:

- **Web experience:** a multi-page React application with interactive game discovery, visualisations, 3D scenes and a clearly labelled demonstration review analyser.
- **Data science workflow:** a Jupyter Notebook and Python scripts for dataset inspection, cleaning, exploratory analysis, feature engineering, model comparison and sentiment-model training.

## Main features

- Home page with an animated, space-inspired gaming experience.
- Explore Games catalogue with search and filtering.
- Recommendation and similar-game discovery pages.
- Gaming insights and visual summaries.
- Judge / project hub and project information pages.
- Responsive interface, motion effects and 3D visual components.
- Review Analyzer currently runs in **demonstration mode** in the frontend. Its displayed results are not produced by the trained Python model.
- FastAPI backend source is included as a separate API implementation; the trained model artifact is not included in this repository.

## Technology stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite | Development server and production build |
| JavaScript (ES modules) | Application logic |
| React Router | Client-side page navigation |
| Three.js | 3D rendering |
| React Three Fiber | Three.js integration with React |
| Drei | Helpers for React Three Fiber |
| Framer Motion | UI animation and transitions |
| Recharts | Charts and data visualisation |
| Lucide React | Interface icons |
| qrcode.react | QR-code component |
| CSS | Layout, styling and responsive presentation |

### Data science and machine learning

| Technology | Purpose |
|---|---|
| Python | Data processing and modelling |
| Pandas | Dataset loading and manipulation |
| NumPy | Numerical operations |
| Scikit-learn | Preprocessing, pipelines, model training and evaluation |
| TF-IDF | Word and character n-gram text features |
| Logistic Regression | Selected probability-capable sentiment model in the training script |
| Complement Naive Bayes | Candidate model comparison |
| Linear SVM | Candidate model comparison |
| Dummy Classifier | Baseline comparison |
| Joblib | Saving and loading a trained pipeline |
| Jupyter Notebook | Reproducible analysis and experiments |

### Backend

- FastAPI for HTTP endpoints.
- Uvicorn as the ASGI server.
- Pydantic for request validation.
- CORS middleware for frontend-origin configuration.
- Joblib for loading the trained sentiment pipeline.

## Data and machine-learning workflow

The project uses five source CSV datasets:

| Dataset | Rows |
|---|---:|
| Training reviews | 7,980 |
| Validation reviews | 1,710 |
| Test reviews | 1,710 |
| Anonymous reviews | 15,000 |
| PC game catalogue | 68,796 |
| **Combined dataset** | **95,196** |

The combined file is generated with a `source_dataset` column to identify the origin of each row. The source datasets are kept separate for the modelling workflow. The training script uses the labelled train, validation and test splits and explicitly excludes the anonymous review corpus.

The text pipeline uses character-level `char_wb` TF-IDF n-grams (2–5) and word TF-IDF n-grams (1–2). The training script compares a majority baseline, Complement Naive Bayes, Linear SVM and Logistic Regression. It exports a Logistic Regression pipeline and evaluation metrics when run successfully.

**Important:** the frontend's current Review Analyzer imports a local demonstration function. It is not currently wired to the FastAPI sentiment endpoint. The backend also needs the trained model artifact generated before its prediction endpoint can return model results.

## Repository structure

```text
GameSense-AI-Studio/
├── frontend/                 # React + Vite web application
├── backend/                  # FastAPI API and model-training script
├── notebooks/                # Jupyter analysis notebook
├── data/
│   └── README.md             # Dataset inventory and handling notes
├── docs/
│   └── TECH_STACK.md         # Technology and architecture notes
├── .gitignore
└── README.md
```

## Run the frontend

Requirements: Node.js (a current LTS release is recommended) and npm.

```bash
cd frontend
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Run the backend

Create and activate a Python virtual environment, then install dependencies:

```bash
cd backend
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Start the API from the repository root:

```bash
uvicorn backend.app:app --reload
```

API endpoints:

- `GET /api/health`
- `GET /api/model/metrics`
- `POST /api/sentiment/analyze`

To enable predictions, first place the labelled source CSV files in the location expected by the training script, run the training workflow, and ensure the resulting `models/sentiment_pipeline.joblib` file is available to the backend. Do not commit model binaries or raw datasets unless their size and redistribution permissions have been checked.

## Dataset policy

Large raw and combined CSV files are intentionally not stored in this Git repository. This keeps the source repository lightweight and avoids accidental redistribution of third-party data. See [data/README.md](data/README.md) for the inventory and expected local layout.

## Current limitations

- The frontend Review Analyzer is explicitly a demonstration, not a live model-backed feature.
- The FastAPI service is separate from the current frontend review-analysis flow.
- The trained model binary and generated metric report are not included.
- Recommendations and similarity features should be understood as catalogue-based discovery features unless a specific trained recommendation model is added and documented.
- Dataset provenance, licences and redistribution rights should be checked before publishing raw data.

## Author

**Ganesh Singh**

Project: **GameSense AI – Intelligent Gaming Assistant Using Machine Learning**

Created as a data-science learning and portfolio project.

---

If you use or review this project, please distinguish between the implemented frontend experience, the separate backend API, and the offline machine-learning workflow described above.
