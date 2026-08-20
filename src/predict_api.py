import sys
import json
from pathlib import Path
import numpy as np
import pickle
import re

# Ensure project root is in sys.path
PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.append(str(PROJECT_ROOT))

from src.preprocessing import clean_text
from src.predict import predict_sentiment_with_confidence, resolve_model_path, resolve_vectorizer_path
from src.aspect_analysis import analyze_aspects
from src.fake_detection import predict_unsupervised_fake

def main():
    try:
        # Read request from sys.argv or stdin
        if len(sys.argv) > 1:
            input_str = sys.argv[1]
        else:
            input_str = sys.stdin.read()
            
        # Try to base64 decode if possible (helps bypass shell escaping issues)
        import base64
        try:
            decoded = base64.b64decode(input_str).decode("utf-8")
            # verify it looks like json
            if decoded.strip().startswith("{"):
                input_str = decoded
        except Exception:
            pass
            
        input_data = json.loads(input_str)
        review_text = input_data.get("reviewText", "")
        model_name = input_data.get("model", "Sentinet-GPT-4o")

        if not review_text.strip():
            print(json.dumps({"error": "Empty review text"}))
            return

        # Map frontend model name to actual trained model file name
        # frontend models: Sentinet-GPT-4o, Sentinet-v2.4, Sentinet-Mini-Flash, Sentinet-Enterprise
        model_mapping = {
            "Sentinet-GPT-4o": "best_model.pkl",
            "Sentinet-v2.4": "svm.pkl",
            "Sentinet-Mini-Flash": "naive_bayes.pkl",
            "Sentinet-Enterprise": "random_forest.pkl"
        }
        
        target_model_file = model_mapping.get(model_name, "best_model.pkl")
        model_path = PROJECT_ROOT / "models" / target_model_file
        vectorizer_path = PROJECT_ROOT / "models" / "tfidf_vectorizer.pkl"
        
        if not model_path.exists():
            model_path = PROJECT_ROOT / "models" / "best_model.pkl"
            
        # 1. Predict sentiment and confidence
        sentiment_res = predict_sentiment_with_confidence([review_text], model_path=model_path)[0]
        sentiment_label = sentiment_res["label"].capitalize()  # 'Positive', 'Negative', 'Neutral'
        sentiment_confidence = int(sentiment_res["confidence"] * 100)

        # 2. Fraud Detection (Isolation Forest)
        fake_detector_path = PROJECT_ROOT / "models" / "fake_detector_unsupervised.pkl"
        fake_res = predict_unsupervised_fake([review_text], path=fake_detector_path)[0]
        fake_score = fake_res["score"]
        
        if fake_score < 0.45:
            fraud_risk = "Low"
            fraud_risk_badge = "Secure"
        elif fake_score < 0.65:
            fraud_risk = "Medium"
            fraud_risk_badge = "Review"
        elif fake_score < 0.85:
            fraud_risk = "High"
            fraud_risk_badge = "Alert"
        else:
            fraud_risk = "Critical"
            fraud_risk_badge = "Critical"

        # 3. Fraud Signals (7 metrics scaled to 10-90)
        # Compute some heuristics on the text
        clean_review = clean_text(review_text)
        words = review_text.split()
        unique_words = set(words)
        
        len_val = len(review_text)
        caps_val = sum(1 for c in review_text if c.isupper())
        digits_val = sum(1 for c in review_text if c.isdigit())
        punc_val = len(re.findall(r'[!?,.:;]', review_text))
        
        # Calculate features
        word_count = len(words) if words else 1
        lexical_diversity = len(unique_words) / word_count if word_count > 0 else 1.0
        caps_ratio = caps_val / len_val if len_val > 0 else 0.0
        digit_ratio = digits_val / len_val if len_val > 0 else 0.0
        punc_ratio = punc_val / len_val if len_val > 0 else 0.0
        
        # Scale to 10-90
        sig1_anomaly = int(10 + fake_score * 80)
        sig2_length = int(np.clip(10 + (word_count / 150) * 80, 10, 90))
        sig3_diversity = int(np.clip(90 - (lexical_diversity * 80), 10, 90))  # Low diversity is suspicious
        sig4_caps = int(np.clip(10 + (caps_ratio * 400), 10, 90))
        sig5_digits = int(np.clip(10 + (digit_ratio * 500), 10, 90))
        sig6_punc = int(np.clip(10 + (punc_ratio * 300), 10, 90))
        sig7_repetitive = int(np.clip(10 + (review_text.lower().count("cheap") + review_text.lower().count("buy") + review_text.lower().count("free")) * 20, 10, 90))
        
        fraud_signals = [sig1_anomaly, sig2_length, sig3_diversity, sig4_caps, sig5_digits, sig6_punc, sig7_repetitive]

        # 4. Aspect Sentiment Analysis
        # Get aspect predictions
        raw_aspects = analyze_aspects(review_text, model_path=model_path)
        
        # Standard frontend aspects
        frontend_aspect_mapping = {
            "Quality": {"keywords": ["quality", "material", "fit", "design"], "icon": "check_circle"},
            "Price": {"keywords": ["price", "cost", "value"], "icon": "trending_up"},
            "Shipping": {"keywords": ["shipping", "delivery"], "icon": "schedule"},
            "Support": {"keywords": ["service", "support"], "icon": "support_agent"},
            "Usability": {"keywords": ["usability", "use", "easy", "item", "product"], "icon": "touch_app"}
        }
        
        aspects_list = []
        for aspect_name, config in frontend_aspect_mapping.items():
            # Find if any keywords are in raw_aspects
            found = False
            for kw in config["keywords"]:
                if kw in raw_aspects:
                    found = True
                    asp_data = raw_aspects[kw]
                    score = asp_data["confidence"] if asp_data["label"] == "positive" else -asp_data["confidence"]
                    label = f"Excellent {aspect_name}" if score > 0 else f"Poor {aspect_name}"
                    if aspect_name == "Price":
                        label = "Competitive" if score > 0 else "Overpriced"
                    elif aspect_name == "Shipping":
                        label = "Fast Delivery" if score > 0 else "Delayed"
                    elif aspect_name == "Support":
                        label = "Proactive" if score > 0 else "Unhelpful"
                    elif aspect_name == "Usability":
                        label = "Intuitive" if score > 0 else "Hard to Use"
                        
                    aspects_list.append({
                        "name": aspect_name,
                        "icon": config["icon"],
                        "score": round(score, 2),
                        "label": label,
                        "color": "secondary" if score > 0 else "error"
                    })
                    break
            if not found:
                # Default aspect value if not mentioned
                # Standard fallback values based on overall sentiment
                score = 0.5 if sentiment_label == "Positive" else -0.2 if sentiment_label == "Negative" else 0.1
                label = f"Good {aspect_name}" if score > 0 else f"Average {aspect_name}"
                if aspect_name == "Price":
                    label = "Competitive" if score > 0 else "Fair Price"
                elif aspect_name == "Shipping":
                    label = "Normal Delivery" if score > 0 else "Standard"
                elif aspect_name == "Support":
                    label = "Responsive" if score > 0 else "Standard"
                elif aspect_name == "Usability":
                    label = "Standard Use" if score > 0 else "Functional"
                aspects_list.append({
                    "name": aspect_name,
                    "icon": config["icon"],
                    "score": round(score, 2),
                    "label": label,
                    "color": "secondary" if score > 0 else "tertiary"
                })

        # 5. Word Attributions (SHAP fallback using TF-IDF weights)
        with open(PROJECT_ROOT / "models" / "tfidf_vectorizer.pkl", "rb") as f:
            vectorizer = pickle.load(f)
            
        with open(model_path, "rb") as f:
            model = pickle.load(f)
            
        word_attributions = []
        try:
            # Transform text
            X = vectorizer.transform([clean_review])
            feature_names = vectorizer.get_feature_names_out()
            cx = X.tocoo()
            
            # Find feature weights
            weights = None
            if hasattr(model, "coef_"):
                weights = model.coef_[0]
            elif hasattr(model, "feature_log_prob_"):
                # Naive Bayes log odds
                weights = model.feature_log_prob_[1] - model.feature_log_prob_[0]
            
            attribs_dict = {}
            if weights is not None:
                for r, c, val in zip(cx.row, cx.col, cx.data):
                    word = feature_names[c]
                    weight = weights[c]
                    score = float(weight * val)
                    # Use capitalize or original casing from text if possible
                    attribs_dict[word] = score
            
            # Match back to original words in the input text
            for w in words:
                w_clean = re.sub(r'[^\w]', '', w).lower()
                # Stem the clean word to match tfidf features
                from nltk.stem import PorterStemmer
                stemmer = PorterStemmer()
                w_stemmed = stemmer.stem(w_clean)
                
                score = 0.0
                if w_stemmed in attribs_dict:
                    score = attribs_dict[w_stemmed]
                elif w_clean in attribs_dict:
                    score = attribs_dict[w_clean]
                    
                if score != 0.0 and not any(a["word"].lower() == w.lower() for a in word_attributions):
                    word_attributions.append({
                        "word": w,
                        "score": round(score, 2),
                        "impact": "positive" if score > 0 else "negative"
                    })
            
            # Sort and take top 10
            word_attributions = sorted(word_attributions, key=lambda x: abs(x["score"]), reverse=True)[:10]
        except Exception as err:
            pass
            
        if not word_attributions:
            # Fallback if weights can't be computed
            pos_words = {"excellent", "great", "fast", "reliable", "love", "amazing", "good", "best", "intuitive", "proactive"}
            neg_words = {"wait", "slow", "broken", "delayed", "fake", "bad", "terrible", "scam", "poor", "issue"}
            for w in words:
                w_clean = re.sub(r'[^\w]', '', w).lower()
                if w_clean in pos_words:
                    word_attributions.append({"word": w, "score": 0.3, "impact": "positive"})
                elif w_clean in neg_words:
                    word_attributions.append({"word": w, "score": -0.3, "impact": "negative"})
            word_attributions = word_attributions[:10]

        # 6. Summary
        summary = f"Sentiment is classified as {sentiment_label} with {sentiment_confidence}% confidence. Fraud risk is evaluated as {fraud_risk} (anomaly score: {fake_score:.2f})."

        output = {
            "sentiment": sentiment_label,
            "sentimentConfidence": sentiment_confidence,
            "fraudRisk": fraud_risk,
            "fraudRiskBadge": fraud_risk_badge,
            "fraudSignals": fraud_signals,
            "aspects": aspects_list,
            "wordAttributions": word_attributions,
            "summary": summary,
            "anomalyScore": round(float(fake_score), 4)
        }
        
        print(json.dumps(output))
    except Exception as e:
        import traceback
        print(json.dumps({"error": str(e), "traceback": traceback.format_exc()}))

if __name__ == "__main__":
    main()
