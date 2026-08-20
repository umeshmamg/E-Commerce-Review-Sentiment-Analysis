import json
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt

root = Path(__file__).parent
metrics_path = root / 'reports' / 'metrics.json'
output_path = root / 'E-Commerce_Review_Sentiment_Analysis.pptx'

with metrics_path.open('r', encoding='utf-8') as f:
    metrics = json.load(f)

prs = Presentation()

# Title slide
slide = prs.slides.add_slide(prs.slide_layouts[0])
title = slide.shapes.title
subtitle = slide.placeholders[1]
title.text = 'E-Commerce Review Sentiment Analysis'
subtitle.text = 'Project overview, pipeline, model performance, and dashboards'

# Objectives slide
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Project Objectives'
body = slide.shapes.placeholders[1].text_frame
body.text = 'Build a sentiment analysis pipeline for e-commerce reviews.'
for item in [
    'Clean and preprocess Amazon-style review text',
    'Train and evaluate sentiment classifiers',
    'Detect anomalous or fake reviews',
    'Expose results via dashboards and interfaces',
]:
    p = body.add_paragraph()
    p.text = item
    p.level = 1

# Data & pipeline slide
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Data and Pipeline'
body = slide.shapes.placeholders[1].text_frame
body.text = 'Key project components:'
for item in [
    'Raw review files: data/Raw/train.ft.csv, data/Raw/test.ft.csv',
    'Processed data: cleaned and engineered CSV files',
    'TF-IDF feature extraction and classification',
    'Aspect-based sentiment analysis and anomaly detection',
]:
    p = body.add_paragraph()
    p.text = item
    p.level = 1

# Model performance slide
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Model Performance Summary'
body = slide.shapes.placeholders[1].text_frame
body.text = 'Top-performing model and evaluation results:'
if 'logistic_regression' in metrics:
    lr = metrics['logistic_regression']
    acc = lr.get('accuracy')
    cm = lr.get('confusion_matrix')
    p = body.add_paragraph()
    p.text = f"Logistic Regression accuracy: {acc * 100:.2f}%"
    p.level = 1
    p = body.add_paragraph()
    p.text = 'Confusion matrix: ' + str(cm)
    p.level = 1

# Comparison slide
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Comparative Model Accuracy'
body = slide.shapes.placeholders[1].text_frame
body.text = 'Accuracy by model:'
for model in ['logistic_regression', 'svm', 'naive_bayes', 'random_forest']:
    if model in metrics:
        acc = metrics[model].get('accuracy')
        p = body.add_paragraph()
        p.text = f"{model.replace('_', ' ').title()}: {acc * 100:.2f}%"
        p.level = 1

# Dashboard slide
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Dashboards and Interfaces'
body = slide.shapes.placeholders[1].text_frame
body.text = 'Project front-end and diagnostics:'
for item in [
    'Streamlit dashboard: dashboard/app.py',
    'Sentinet AI React/Vite diagnostics dashboard: sentinet-ai/',
    'Real-time sentiment prediction, aspect summary, and anomaly flags',
    'Interactive model comparison and latency tracking',
]:
    p = body.add_paragraph()
    p.text = item
    p.level = 1

# Recommendations slide
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Recommendations and Next Steps'
body = slide.shapes.placeholders[1].text_frame
body.text = 'Suggested improvements:'
for item in [
    'Upgrade to transformer-based models for improved nuance',
    'Enhance aspect extraction with semantic embeddings',
    'Add a feedback loop for anomaly review validation',
]:
    p = body.add_paragraph()
    p.text = item
    p.level = 1

prs.save(output_path)
print(f'Presentation created at: {output_path}')
