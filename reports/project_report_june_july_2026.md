# Project Report: E-Commerce Review Sentiment & Anomaly Analysis
**Reporting Period:** June 1, 2026 – July 31, 2026  
**Author:** Lead AI Developer & Data Scientist  
**Date:** August 7, 2026  

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Project Context & Objectives](#2-project-context--objectives)
3. [System Architecture & Data Pipeline](#3-system-architecture--data-pipeline)
4. [Chronology of Activities & Milestones](#4-chronology-of-activities--milestones)
   - [June 2026: Foundation & Baseline Prototyping](#june-2026-foundation--baseline-prototyping)
   - [July 2026: Pipeline Productionization & Interactive Interfaces](#july-2026-pipeline-productionization--interactive-interfaces)
5. [Model Performance & Evaluation](#5-model-performance--evaluation)
   - [Baseline vs. Productionized Model Comparison](#baseline-vs-productionized-model-comparison)
   - [Production Classifiers Performance](#production-classifiers-performance)
   - [Explainability (SHAP Analysis)](#explainability-shap-analysis)
6. [Interactive Dashboards & Security Diagnostic Interfaces](#6-interactive-dashboards--security-diagnostic-interfaces)
   - [Streamlit Dashboard (Internal App)](#streamlit-dashboard-internal-app)
   - [Sentinet AI Diagnostics Dashboard (React/Vite Production Suite)](#sentinet-ai-diagnostics-dashboard-reactvite-production-suite)
7. [Conclusions & Recommendations](#7-conclusions--recommendations)

---

## 1. Executive Summary

This report chronicles the end-to-end design, training, optimization, and deployment of the **E-Commerce Review Sentiment Analysis & Diagnostics System** between June and July 2026. 

Over these two months, the project progressed from disconnected Jupyter Notebooks and baseline classifiers (reaching **69.67%** accuracy) to a highly organized, robust production pipeline. The final model suite achieves **86.75%** sentiment classification accuracy using an optimized TF-IDF and Logistic Regression configuration, running alongside an unsupervised **Isolation Forest** fake-review anomaly detector. 

To make these models actionable, two distinct interfaces were developed:
1. A **Streamlit Dashboard** for real-time review sentiment inference, word cloud generation, and aspect-based sentiment aggregation.
2. A premium **Vite React/TypeScript Diagnostics Dashboard (Sentinet AI)** simulating a high-throughput transaction and security review layer, featuring latency tracking, a interactive confusion matrix inspector, and model telemetry benchmarking.

---

## 2. Project Context & Objectives

E-commerce marketplaces thrive on genuine reviews, but they are increasingly target to two problems:
- **Low-Resolution Feedback Analysis**: Aggregated star ratings fail to pinpoint specific issues (e.g., poor delivery service vs. defective product quality).
- **Review Manipulation & Fraud**: Competitors and automated bots submit fake positive or negative reviews to skew products' ratings.

**Project Objectives:**
- Build an automated data pipeline to clean, engineer, and extract TF-IDF features from Amazon-style raw product reviews.
- Evaluate multiple classification models (Logistic Regression, SVM, Naive Bayes, Random Forest) to find the best model for sentiment tracking.
- Apply aspect-based sentiment extraction to isolate specific issues like product quality, price, support, and delivery.
- Train an anomaly detection model to assign a fake review score to suspicious feedback submissions.
- Create user-friendly diagnostic interfaces to interact with and evaluate these models.

---

## 3. System Architecture & Data Pipeline

The architecture is built using modular Python scripts for data processing, features engineering, modeling, and interpretation, backed by web technologies for frontend dashboards.

```mermaid
graph TD
    %% Data Flow
    RawData[Raw Amazon Reviews: data/Raw/train.ft.csv] --> Preprocessing[Text Preprocessing: src/preprocessing.py]
    Preprocessing --> TrainCleaned[cleaned_train.csv]
    Preprocessing --> TestCleaned[cleaned_test.csv]
    
    %% Feature Engineering
    TrainCleaned --> FeatEng[TF-IDF Vectorizer: src/feature_extraction.py]
    TestCleaned --> FeatEng
    FeatEng --> TFIDF_Pickle[tfidf_features.pkl / tfidf_vectorizer.pkl]
    
    %% Training Sentiments
    TFIDF_Pickle --> SentModels[Sentiment Classifiers: src/train_model.py]
    SentModels --> LR_Pkl[logistic_regression.pkl]
    SentModels --> SVM_Pkl[svm.pkl]
    SentModels --> NB_Pkl[naive_bayes.pkl]
    SentModels --> RF_Pkl[random_forest.pkl]
    
    %% Training Fake Detector
    TrainCleaned --> FakeDetect[Unsupervised Isolation Forest: src/fake_detection.py]
    FakeDetect --> Fake_Pkl[fake_detector_unsupervised.pkl]
    
    %% Output Metrics
    LR_Pkl & SVM_Pkl & NB_Pkl & RF_Pkl --> Evaluator[Model Evaluator: src/evaluate_model.py]
    Evaluator --> MetricsJSON[reports/metrics.json]
    
    %% Serving Interfaces
    MetricsJSON & TFIDF_Pickle & LR_Pkl & Fake_Pkl --> Streamlit[Streamlit App: dashboard/app.py]
    MetricsJSON & TFIDF_Pickle & LR_Pkl & Fake_Pkl --> PyBridge[Python Predict API Bridge: src/predict_api.py]
    
    PyBridge --> ExpressServer[Express Server Node API: sentinet-ai/server.ts]
    ExpressServer --> ViteReact[Vite React Client Diagnostics Dashboard]
```

### Key Mathematical Formulations

#### 1. Feature Representation (TF-IDF)
For a review document \(d\) and term \(t\) within corpus \(D\), the TF-IDF representation is:
\[\text{tf-idf}(t, d, D) = \text{tf}(t, d) \times \text{idf}(t, D)\]
Where:
- \(\text{tf}(t, d)\) is the term frequency (normalized raw frequency in document).
- \(\text{idf}(t, D) = \log \left( \frac{1 + |D|}{1 + |\{d \in D : t \in d\}|} \right) + 1\) (smoothed inverse document frequency).

#### 2. Classification Objective (Logistic Regression)
The model minimizes the negative log-likelihood with \(L_2\) regularization:
\[\min_{w, c} \frac{1}{2} w^T w + C \sum_{i=1}^{n} \log \left( \exp(-y_i (x_i^T w + c)) + 1 \right)\]
Where \(y_i \in \{-1, 1\}\) representing the sentiment labels.

#### 3. Anomaly Scoring (Isolation Forest)
The anomaly score \(s(x, n)\) for a review vector \(x\) is defined as:
\[s(x, n) = 2^{-\frac{E(h(x))}{c(n)}}\]
Where:
- \(h(x)\) is the path length of vector \(x\) in a set of isolation trees.
- \(E(h(x))\) is the average path length across all trees.
- \(c(n)\) is the average path length of an unsuccessful search in a Binary Search Tree with \(n\) nodes.
- If \(s \to 1\), the sample is highly anomalous (flagged as a potential fake review).

---

## 4. Chronology of Activities & Milestones

### June 2026: Foundation & Baseline Prototyping
In June, work focused on building the baseline pipelines, understanding dataset dimensions, and conducting raw feature prototyping in interactive environments.

- **June 13, 2026**: Ingested and registered raw Amazon-style review files (`test.ft.csv`, `train.ft.csv`). These large files (>1.2 GB total) served as the evaluation benchmark.
- **June 26, 2026**:
  - Developed initial modules for text cleaning, stopword removal, and vocabulary building (`src/preprocessing.py`, `src/feature_extraction.py`).
  - Set up standard training scripts (`src/train_model.py` and `src/evaluate_model.py`).
  - Saved the baseline Logistic Regression model (`models/notebook_logistic_regression.pkl`) and created the first notebook evaluation report (`reports/notebook_evaluation.json`).
  - Baseline model achieved an initial test accuracy of **69.67%**.
- **June 29, 2026**: Explored early evaluation metrics and aspect extraction in Jupyter Notebooks (`05_model_evaluation.ipynb`, `06_aspect_analysis.ipynb`), confirming that simple keyword matching on sentence tokenizations could successfully group customer sentiment by features (delivery, product quality, etc.).

### July 2026: Pipeline Productionization & Interactive Interfaces
In July, we focused on improving classification accuracy, integrating anomaly detection, adding model interpretability, and launching user-facing dashboard interfaces.

- **July 3, 2026**: Created data exploration and feature engineering notebooks (`01_data_exploration.ipynb` through `04_model_training.ipynb`) to audit word counts, clean reviews, and fine-tune TF-IDF hyper-parameters.
- **July 10, 2026**: Configured Streamlit options (`.streamlit/config.toml`) and drafted code to export data visualization elements (`confusion_matrix_logistic_regression.html`, `label_distribution.html`, `model_accuracy.html`).
- **July 11, 2026**:
  - Implemented model interpretability via SHAP (Shapley Additive exPlanations) in `src/explainability.py`. Generated attribution visualizations (`shap_positive_review.png` and `shap_negative_review.png`) to explain model decisions.
  - Drafted custom word cloud functions (`src/wordclouds.py`) to extract top positive and negative vocabulary dynamically.
- **July 18, 2026**: Tested the Streamlit dashboard internally, writing real user input submissions and logging predictions directly to `reports/feedbacks.csv`.
- **July 21, 2026**:
  - Structured the final training script. Added **Isolation Forest** unsupervised anomaly training inside `src/fake_detection.py` to identify fake review signatures.
  - Re-trained the classifiers on a larger subset of 20,000 samples, raising Logistic Regression performance to **86.75%** accuracy. Saved all productionized models (`best_model.pkl`, `logistic_regression.pkl`, `svm.pkl`, `naive_bayes.pkl`, `random_forest.pkl`).
  - Wrote comprehensive pipeline integration tests (`tests/test_pipeline.py` and `tests/test_project_paths.py`).
  - Completed the Streamlit interactive dashboard (`dashboard/app.py`).
- **July 25, 2026**:
  - Developed aspect aggregation logic in `src/aspect_analysis.py` leveraging NLTK sentence tokenization and confidence-weighted voting.
  - Constructed the Python Predict API Bridge (`src/predict_api.py`) to connect scikit-learn models with external clients.
  - Launched **Sentinet AI Diagnostics**, a React-Vite dashboard (`sentinet-ai/`) driven by an Express API server (`server.ts`), to track inference latency, divergence metrics, and serve a live model playground.

---

## 5. Model Performance & Evaluation

### Baseline vs. Productionized Model Comparison

Between June and July, structural changes in text preprocessing (such as handling punctuation, scaling training records to 20,000, and optimizing vocabulary tokens to 5,000 features) significantly improved performance:

| Metric | June 2026 (Baseline Notebook) | July 2026 (Productionized LR) | Absolute Improvement |
| :--- | :---: | :---: | :---: |
| **Accuracy** | 69.67% | **86.75%** | **+17.08%** |
| **Class 0 (Negative) Precision** | 67.65% | **87.43%** | **+19.78%** |
| **Class 0 (Negative) Recall** | 72.85% | **85.15%** | **+12.30%** |
| **Class 1 (Positive) Precision** | 71.92% | **86.12%** | **+14.20%** |
| **Class 1 (Positive) Recall** | 66.62% | **88.27%** | **+21.65%** |

---

### Production Classifiers Performance
The July evaluations tested 4 ML architectures using identical TF-IDF feature matrices:

```
                      Model Accuracy Comparison
                      =========================
Logistic Regression  [###################################] 86.75%
Linear SVM           [#################################  ] 85.79%
Naive Bayes          [################################   ] 84.33%
Random Forest        [################################   ] 84.25%
```

#### Detailed Metrics Summary (20,000 Test Records)

| Model Name | Accuracy | Precision (Avg) | Recall (Avg) | F1-Score (Avg) |
| :--- | :---: | :---: | :---: | :---: |
| **Logistic Regression** | **86.75%** | **86.78%** | **86.71%** | **86.73%** |
| **Linear SVM** | 85.79% | 85.80% | 85.76% | 85.77% |
| **Naive Bayes** | 84.33% | 84.40% | 84.27% | 84.30% |
| **Random Forest** | 84.25% | 84.31% | 84.20% | 84.24% |

#### Confusion Matrix: Logistic Regression
- **True Negatives (Correct Negative Sentiment)**: 8,333 reviews
- **False Positives (Negative reviews classified as positive)**: 1,453 reviews
- **False Negatives (Positive reviews classified as negative)**: 1,198 reviews
- **True Positives (Correct Positive Sentiment)**: 9,016 reviews

---

### Explainability (SHAP Analysis)

To prevent models from behaving as "black boxes," we implemented SHAP explainability. This computes Shapley values to identify how specific words drive sentiment predictions:

- **Positive Attributions**: Salient terms like *"great"*, *"perfect"*, *"love"*, *"excellent"*, and *"fast"* drag prediction probabilities toward positive scores.
- **Negative Attributions**: Words such as *"waste"*, *"cheap"*, *"poor"*, *"disappointed"*, and *"broken"* pull prediction scores toward negative outcomes.
- **Visual Artifacts**: SHAP force plots (`shap_positive_review.png` and `shap_negative_review.png`) show the exact boundary pushes for individual sample texts, aiding transparency.

---

## 6. Interactive Dashboards & Security Diagnostic Interfaces

### Streamlit Dashboard (Internal App)
Launched in mid-July (`dashboard/app.py`), the Streamlit application exposes the core Python pipeline directly to users:

- **Review Classifier Box**: Classifies any entered review, showing the prediction confidence progress bar and checking it against the **Isolation Forest** anomaly detector to flag potential review generation farm activity.
- **Aspect Sentiment Breakdown**: Tokenizes and identifies specific mentions of aspects (e.g. *delivery*, *quality*, *service*), showing independent scores.
- **Model comparisons**: A live table matching model accuracies stored in `reports/metrics.json`.
- **Word Clouds**: Displays visual representations of high-importance terms.

### Sentinet AI Diagnostics Dashboard (React/Vite Production Suite)
To simulate an enterprise-scale security layer, we designed a dashboard in the `sentinet-ai` folder:

- **Home Telemetry View**: Showcases p99 latency tracks, epoch divergence factors, and model status (Stable vs. Beta).
- **Interactive Confusion Matrix**: Clicking on individual quadrants (e.g. False Positives, False Negatives) lets developers inspect the exact counts and review samples that triggered classification errors.
- **Playground Benchmarks**: Evaluates a prompt against multiple active architectures (e.g. Titan-XL, Sentinel-Lite) in parallel, printing latency and word-attribution graphs.
- **Node-Python API Bridge**: `server.ts` routes text payloads into Python subprocesses executing `src/predict_api.py` and returns structured confidence scores in milliseconds.

---

## 7. Conclusions & Recommendations

### Key Takeaways
1. **Feature Engineering was Pivotal**: Transitioning to an optimized TF-IDF matrix using n-grams and strict vocab counts increased baseline accuracy by **17.08%**.
2. **Logistic Regression Wins on Balance**: Although SVM is highly competitive (85.79% accuracy), Logistic Regression achieved the highest score (86.75%) and natively outputs calibrated probabilities, making it the best fit for our confidence metrics.
3. **Anomalies Can Be Tracked**: Using an Isolation Forest trained on normal review distributions allowed us to establish an anomaly score. This identifies reviews containing atypical vocabulary patterns, helping flag fake review campaigns.

### Next Steps & Recommendations (Q3 2026)
- **Transition to Deep Learning**: The classical ML pipeline performs well but faces limitations with complex linguistic negation (e.g. *"not bad, but could be better"*). Implementing a transformer model (like the `bert_model` scaffold in `models/`) is recommended for the next phase.
- **Expand Aspect Lexicons**: The aspect categorizer relies on word matches. Upgrading this to semantic search embedding matches will prevent missing synonyms (e.g. mapping "courier" directly to "shipping").
- **Live Anomaly Retraining**: Establish a feedback loop where reviews flagged by the Isolation Forest are sent to manual moderators, and verified results are fed back into a supervised fake-review classifier.
