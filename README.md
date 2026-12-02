# E-Commerce Review Sentiment Analysis (Sentinet AI)

An end-to-end NLP sentiment analysis and review fraud detection platform for Amazon-style e-commerce reviews, powered by a Python machine learning backend and the **Sentinet AI** web frontend (`sentinet-ai/`).

## Architecture

- **Frontend (`sentinet-ai/`)**: React 19, Vite, Tailwind CSS, and Lucide icons featuring:
  - **Diagnostics**: Confusion matrix telemetry, model benchmarks, and AI diagnostic reports.
  - **Live Playground**: Real-time sentiment classification (`CLEAN`, `FLAGGED`, `SUSPICIOUS`, `FRAUD`), aspect-based sentiment breakdown, confidence scores, and word-level attributions.
  - **Explorer & Data Hub**: Review inspection, search filtering, and dataset overview.
- **API & ML Bridge (`sentinet-ai/server.ts` & `src/predict_api.py`)**: Express server on port `3000` serving the Sentinet AI app and invoking the Python `.venv` inference pipeline (plus optional Gemini diagnostics via `GEMINI_API_KEY`).
- **ML Pipeline (`src/`, `main.py`)**:
  - Text preprocessing (`src/preprocessing.py`) and TF-IDF vectorization (`src/feature_extraction.py`).
  - Sentiment classifiers (`LogisticRegression`, `LinearSVC`, `MultinomialNB`, `RandomForestClassifier`) with negation resolution (`src/predict.py`).
  - Unsupervised anomaly/fake-review detection using `IsolationForest` (`src/fake_detection.py`).
  - Aspect-based sentiment analysis (`src/aspect_analysis.py`) and explainability (`src/explainability.py`).

## Project Structure

- `sentinet-ai/`: Sentinet AI React frontend and Express backend server (`server.ts`).
- `src/`: Python preprocessing, feature extraction, training, inference, fraud detection, aspect analysis, and `predict_api.py` bridge.
- `data/Raw/`: Original review datasets (`train.ft.csv`, `test.ft.csv`).
- `data/processed/`: Cleaned train/test CSVs, TF-IDF features, and `aspect_summary.csv`.
- `models/`: Trained sentiment models (`best_model.pkl`, `svm.pkl`, `naive_bayes.pkl`, `random_forest.pkl`), `tfidf_vectorizer.pkl`, and `fake_detector_unsupervised.pkl`.
- `reports/`: Evaluation metrics (`metrics.json`) and feedback logs.
- `dashboard/`: Optional standalone Streamlit dashboard (`dashboard/app.py`).

## Setup

### 1. Python ML Backend

1. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # macOS/Linux:
   source .venv/bin/activate
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. (Optional) Train models and generate metrics if `models/` is not already populated:
   ```bash
   python main.py
   ```

### 2. Sentinet AI Frontend & Server

1. Navigate to the frontend directory and install Node.js dependencies:
   ```bash
   cd sentinet-ai
   npm install
   ```
2. (Optional) Set `GEMINI_API_KEY` in `sentinet-ai/.env` for Gemini-powered AI diagnostic reports (the app works with built-in local fallbacks if omitted).
3. Run in **development mode** (Vite HMR + Express API):
   ```bash
   npm run dev
   ```
4. Or build and run in **production mode**:
   ```bash
   npm run build
   node dist/server.cjs
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `GET /api/health` — Server health check.
- `POST /api/playground/evaluate` — Runs sentiment, fraud risk, aspect analysis, and word attribution via `src/predict_api.py`.
- `POST /api/diagnostics/analyze` — Generates diagnostic telemetry summaries.

## Alternative: Streamlit Dashboard

If you also want to run the legacy Python-only Streamlit dashboard:

```bash
streamlit run dashboard/app.py
```

## Notes

- Add or update `data/processed/aspect_summary.csv` to control which product aspects are detected.
- If you encounter `scikit-learn` version warnings when loading `.pkl` models, re-run `python main.py` in your active environment to re-save them.
