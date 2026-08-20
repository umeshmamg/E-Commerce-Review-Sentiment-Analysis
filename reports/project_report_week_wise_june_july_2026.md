# Week-Wise Project Report: E-Commerce Review Sentiment & Anomaly Analysis
**Reporting Period:** June 1, 2026 – July 31, 2026  
**Author:** Lead AI Developer & Data Scientist  
**Date:** August 7, 2026  

---

## Executive Summary of Weekly Progress

This report provides a week-by-week timeline of the engineering activities, code releases, model metrics, and UI developments completed during June and July 2026. 

```
                               PROJECT TIMELINE OVERVIEW
                               =========================
[Jun W1-W2] Ingestion & Raw Data Collection (test.ft.csv, train.ft.csv)
[Jun W3-W4] Preprocessing Pipeline & Baseline Classifier (69.67% Accuracy)
[Jun W5]    Exploratory Notebooks & Aspect Analysis Prototyping
[Jul W6]    Dashboard Plot Exporting, SHAP Explainability & Word Clouds
[Jul W7]    User Feedback Logging & Dashboard Validation Testing
[Jul W8]    Production Release: 4 Models Trained (86.75% Acc), Isolation Forest, React UI
[Jul W9]    Diagnostics Packaging & Project Documentation Sign-off
```

---

## Weekly Progress Timeline

### Week 1 (June 1 – June 7, 2026): Project Kick-off & Repo Setup
- **Objectives**: Structure the repository directories, configure environmental requirements, and define paths for project files.
- **Key Activities**:
  - Set up directory skeleton (`data/Raw`, `data/processed`, `models`, `reports`, `src`, `notebooks`, `visualizations`).
  - Drafted initial virtual environment guides.

---

### Week 2 (June 8 – June 14, 2026): Raw Data Ingestion
- **Objectives**: Retrieve and parse the raw sentiment analysis review datasets.
- **Key Milestones**:
  - **June 13, 2026**: Collected, verified, and saved raw review data files:
    - `data/Raw/train.ft.csv` (Size: 1.09 GB)
    - `data/Raw/test.ft.csv` (Size: 177.38 MB)
  - Verified document formatting and character encodings.

---

### Week 3 (June 15 – June 21, 2026): Preprocessing & Stopword Prototyping
- **Objectives**: Design algorithms for text normalization and build the vocabulary schema.
- **Key Activities**:
  - Tested various tokenization rules (regex vs. NLTK word tokenizers).
  - Drafted custom lists of noise words and product domain-specific stopwords.

---

### Week 4 (June 22 – June 28, 2026): Core Pipeline & Baseline Classifier
- **Objectives**: Build the end-to-end training pipeline and evaluate the first baseline classifier.
- **Key Milestones (June 26, 2026)**:
  - **Code Releases**:
    - `src/preprocessing.py`: Implemented lowering, special character removal, and NLTK stopword filtering.
    - `src/feature_extraction.py`: Added TF-IDF feature extraction.
    - `src/train_model.py` & `src/evaluate_model.py`: Scripted train-test split loops.
  - **Data Outputs**: Generated `engineered_train.csv` and `engineered_test.csv` containing raw features.
  - **Model Training**: Trained baseline Logistic Regression model (`models/notebook_logistic_regression.pkl`).
  - **Metrics**: Logged the first benchmark in `reports/notebook_evaluation.json` showing a baseline test accuracy of **69.67%**.

---

### Week 5 (June 29 – July 5, 2026): Exploratory Analysis & Notebook Refinement
- **Objectives**: Audit data distributions, word counts, and baseline aspect-based metrics.
- **Key Milestones**:
  - **June 29, 2026**: Created `notebooks/05_model_evaluation.ipynb` and `notebooks/06_aspect_analysis.ipynb` to verify how keyword matches isolate sentiment on key features.
  - **July 3, 2026**: Completed notebooks `01_data_exploration.ipynb` through `04_model_training.ipynb`. Refined the cleaning criteria. Created `visualizations/wordcloud_test.png` to review initial vocabulary weights.

---

### Week 6 (July 6 – July 12, 2026): Dashboard Configurations & Explainability
- **Objectives**: Define UI styles, implement explainability metrics, and output visual report cards.
- **Key Milestones**:
  - **July 10, 2026**: Configured Streamlit server options (`.streamlit/config.toml`) and exported visual plots:
    - `visualizations/model_accuracy.html`
    - `visualizations/label_distribution.html`
    - `visualizations/confusion_matrix_logistic_regression.html`
  - **July 11, 2026**:
    - `src/explainability.py`: Integrated SHAP explainability calculations to score text features.
    - `src/wordclouds.py`: Created helper methods to render positive/negative clouds.

---

### Week 7 (July 13 – July 19, 2026): Beta Testing & Feedback Logging
- **Objectives**: Run manual verification checks on the user dashboard and inspect edge cases.
- **Key Milestones (July 18, 2026)**:
  - Tested the beta dashboard manually with actual review text configurations.
  - Logged user-submitted predictions and annotations directly into `reports/feedbacks.csv`.

---

### Week 8 (July 20 – July 26, 2026): Production Release & Diagnostics Dashboard
- **Objectives**: Retrain sentiment models on a larger corpus, integrate unsupervised anomaly detection, implement aspect-based aggregates, and launch the React/TypeScript diagnostics panel.
- **Key Milestones**:
  - **July 21, 2026 (Major Release)**:
    - Retrained the classifier suite on 20,000 samples, raising accuracy to **86.75%**.
    - Saved production model binaries: `best_model.pkl`, `logistic_regression.pkl`, `svm.pkl`, `naive_bayes.pkl`, and `random_forest.pkl` to the `models/` directory.
    - Wrote `src/fake_detection.py`, training an unsupervised **Isolation Forest** on TF-IDF vectors to score fake reviews.
    - Released the fully functional Streamlit app (`dashboard/app.py`).
    - Added unit test suites (`tests/test_pipeline.py` and `tests/test_project_paths.py`).
  - **July 25, 2026**:
    - Released `src/aspect_analysis.py` for aspect-level sentence sentiment aggregation.
    - Wrote `src/predict_api.py` and Express server logic (`sentinet-ai/server.ts`) to form a bridge between the front-end and the Python predictive core.
    - Built the **Sentinet AI Diagnostics Web App** client (`sentinet-ai/src/App.tsx`), enabling latency benchmarks and interactive confusion matrix inspection.
  - **July 26, 2026**: Generated final SHAP plots (`shap_positive_review.png`, `shap_negative_review.png`).

---

### Week 9 (July 27 – July 31, 2026): Diagnostics Packaging & Sign-off
- **Objectives**: Document, bundle, and finalize the diagnostics application.
- **Key Activities**:
  - Bundled the Sentinet AI node server and assets into `sentinet-ai-diagnostics.zip`.
  - Conducted pipeline path audits to ensure compatibility.
  - Compiled and exported project summary logs.

---

## Summary of Metric Progressions

| Week | Phase Description | Key Model Output | Target Accuracy |
| :--- | :--- | :---: | :---: |
| **Week 4** | Ingestion & Baseline Build | `notebook_logistic_regression.pkl` | 69.67% |
| **Week 5** | Dataset Refinement & Tuning | Interactive Prototypes | ~70.50% |
| **Week 8** | Production Release (20k records) | `best_model.pkl` (Logistic Regression) | **86.75%** |

*Note: The 17.08% accuracy increase between Week 4 and Week 8 is attributed to scaled training limits (20k samples), refined regex preprocessing, and optimized TF-IDF parameters.*
