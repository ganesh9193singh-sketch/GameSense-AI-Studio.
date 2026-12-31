# GameSense AI Studio — technology and architecture

This inventory is based on the uploaded project source files and dependency manifest.

## Frontend dependencies

- React 19 and React DOM — UI rendering.
- Vite — local development and production bundling.
- React Router DOM — route navigation.
- Three.js, React Three Fiber and Drei — 3D scenes and helpers.
- Framer Motion — transitions and animation.
- Recharts — charts.
- Lucide React — icons.
- qrcode.react — QR-code rendering.
- CSS — visual design and responsive layout.

## Python / ML dependencies

- Python, Pandas and NumPy — data preparation and numerical processing.
- Scikit-learn — TF-IDF feature extraction, model pipelines, candidate classifiers and evaluation.
- Joblib — model persistence.
- FastAPI, Uvicorn and Pydantic — API implementation and validation.

## Model workflow present in source

The training script creates a combined word and character TF-IDF feature representation and compares DummyClassifier, ComplementNB, LinearSVC and LogisticRegression. The selected pipeline in the script is Logistic Regression with class balancing. The API expects a local model artifact at `models/sentiment_pipeline.joblib`.

## Integration status

The current frontend Review Analyzer imports `frontend/src/utils/sentimentDemo.js` and labels its output as demonstration mode. The FastAPI backend is present as a separate implementation, but the frontend review page does not currently call the API. The trained model file is not present in the uploaded project archive. Therefore, do not describe the live frontend review analyser as connected to the trained model.

## Frontend routes

The React application defines Home, Explore Games, Recommendations, Similar Games, Review Analyzer, Gaming Insights, Judge Hub and About pages.
