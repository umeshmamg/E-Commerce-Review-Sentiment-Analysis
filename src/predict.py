from __future__ import annotations

import pickle
from pathlib import Path

import numpy as np
import pandas as pd


PROJECT_ROOT = Path(__file__).resolve().parents[1]
MODELS_DIR = PROJECT_ROOT / "models"


def resolve_model_path(model_path: str | Path | None = None) -> Path:
    if model_path is None:
        model_path = MODELS_DIR / "best_model.pkl"
    else:
        model_path = Path(model_path)

    candidates = []
    if model_path.is_absolute():
        candidates.append(model_path)
    else:
        candidates.extend([PROJECT_ROOT / model_path, Path(model_path), MODELS_DIR / model_path.name])

    if model_path.name in {"logistic_regression_model.pkl", "logistic_regression.pkl", "best_model.pkl"}:
        candidates.extend([
            MODELS_DIR / "best_model.pkl",
            MODELS_DIR / "logistic_regression.pkl",
            MODELS_DIR / "logistic_regression_model.pkl",
        ])

    for candidate in candidates:
        if candidate.exists():
            return candidate

    raise FileNotFoundError(f"Could not find a model file for: {model_path}")


def resolve_vectorizer_path(vectorizer_path: str | Path | None = None) -> Path:
    if vectorizer_path is None:
        vectorizer_path = MODELS_DIR / "tfidf_vectorizer.pkl"
    else:
        vectorizer_path = Path(vectorizer_path)

    if vectorizer_path.is_absolute():
        if vectorizer_path.exists():
            return vectorizer_path
    else:
        for candidate in [PROJECT_ROOT / vectorizer_path, Path(vectorizer_path), MODELS_DIR / vectorizer_path.name]:
            if candidate.exists():
                return candidate

    raise FileNotFoundError(f"Could not find a vectorizer file for: {vectorizer_path}")


def load_model(model_path: str | Path | None = None):
    model_path = resolve_model_path(model_path)
    with model_path.open("rb") as handle:
        return pickle.load(handle)

import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1]))
from src.preprocessing import clean_text

def predict_sentiment(texts: list[str], model_path: str | Path | None = None, vectorizer_path: str | Path | None = None):
    results = predict_sentiment_with_confidence(texts, model_path, vectorizer_path)
    return [r["label"] for r in results]


import re

def resolve_negation_in_text(text: str, label: str, confidence: float) -> tuple[str, float]:
    negations = {"not", "no", "never", "neither", "nor", "none", "didnt", "wasnt", "isnt", "havent", 
                 "hadnt", "cant", "couldnt", "shouldnt", "wont", "wouldnt", "dont", "doesnt", "aint", "without"}
    
    pos_sentiment_words = {"excellent", "great", "fast", "reliable", "love", "amazing", "good", "best", "intuitive", "proactive", "perfect", "solid", "easy"}
    neg_sentiment_words = {"wait", "slow", "broken", "delayed", "fake", "bad", "terrible", "scam", "poor", "issue", "damaged", "refund", "return", "fail", "cheap"}
    
    # clean slightly for word extraction
    clean_words = re.sub(r'[^\w\s\']', ' ', text.lower()).split()
    
    negated_positive = False
    negated_negative = False
    
    for i, w in enumerate(clean_words):
        # check if word is negation or ends with n't
        is_neg = w in negations or w.endswith("n't")
        if is_neg:
            # check next 3 words
            window = clean_words[i+1 : i+4]
            for ww in window:
                if ww in pos_sentiment_words:
                    negated_positive = True
                if ww in neg_sentiment_words:
                    negated_negative = True
                    
    if negated_positive and label == "positive":
        return "negative", confidence
    if negated_negative and label == "negative":
        return "positive", max(0.60, confidence - 0.15)
        
    # Heuristic for neutral/mixed sentiment
    neutral_sentiment_indicators = {"average", "okay", "ok", "mediocre", "normal", "standard", "ordinary", "mixed", "so-so", "satisfactory", "decent"}
    clean_words_set = set(clean_words)
    pos_count = len(clean_words_set.intersection(pos_sentiment_words))
    neg_count = len(clean_words_set.intersection(neg_sentiment_words))
    has_neutral_word = any(w in clean_words_set for w in neutral_sentiment_indicators)
    
    is_balanced = (pos_count > 0 and pos_count == neg_count)
    is_average = has_neutral_word and confidence < 0.90
    
    if is_balanced or is_average:
        return "neutral", round(0.50 + abs(pos_count - neg_count) * 0.05, 2)
        
    return label, confidence


def predict_sentiment_with_confidence(texts: list[str], model_path: str | Path | None = None, vectorizer_path: str | Path | None = None):
    """Return tuples of (label, confidence) where confidence is the probability for the predicted class.

    If the underlying model does not implement `predict_proba`, confidence will be estimated using decision_function.
    If the prediction confidence is below 58%, the label is classified as neutral/mixed.
    """
    vectorizer_path = resolve_vectorizer_path(vectorizer_path)
    with vectorizer_path.open("rb") as handle:
        vectorizer = pickle.load(handle)

    model = load_model(model_path)

    if isinstance(texts, (pd.Series, np.ndarray)):
        texts = texts.tolist()

    cleaned_texts = [clean_text(str(text)) for text in texts]
    transformed = vectorizer.transform(cleaned_texts)

    preds = model.predict(transformed)
    confidences = None
    if hasattr(model, "predict_proba"):
        try:
            proba = model.predict_proba(transformed)
            # probability of the predicted class
            confidences = [float(proba[i, int(preds[i])]) for i in range(len(preds))]
        except Exception:
            confidences = [1.0 for _ in preds]
    elif hasattr(model, "decision_function"):
        try:
            dec = model.decision_function(transformed)
            if dec.ndim == 1 or len(dec.shape) == 1:
                # binary classification: dec contains decision scores for positive class
                probs = 1.0 / (1.0 + np.exp(-dec))
                confidences = [float(probs[i] if int(preds[i]) == 1 else (1.0 - probs[i])) for i in range(len(preds))]
            else:
                # multiclass
                exp_dec = np.exp(dec)
                probs = exp_dec / np.sum(exp_dec, axis=1, keepdims=True)
                confidences = [float(probs[i, int(preds[i])]) for i in range(len(preds))]
        except Exception:
            confidences = [1.0 for _ in preds]
    else:
        confidences = [1.0 for _ in preds]

    results = []
    for i, (pred, conf) in enumerate(zip(preds, confidences)):
        if conf < 0.58:
            lbl = "neutral"
        else:
            lbl = "positive" if int(pred) == 1 else "negative"
            
        original_text = str(texts[i])
        lbl, conf = resolve_negation_in_text(original_text, lbl, conf)
        
        results.append({"label": lbl, "confidence": conf})
        
    return results
