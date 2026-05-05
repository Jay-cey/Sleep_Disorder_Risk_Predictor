# Sleep Disorder Risk Predictor

> A machine learning system that predicts an individual's sleep disorder risk level — **Healthy, Mild, Moderate, or Severe** — based on 27 lifestyle, physiological, and behavioural features.

[![Python](https://img.shields.io/badge/Python-3.11-blue?style=flat-square&logo=python)](https://python.org)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.8-orange?style=flat-square&logo=scikitlearn)](https://scikit-learn.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-latest-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## Overview

Sleep disorders affect hundreds of millions of people globally, yet most individuals are unaware of their risk level until clinically assessed. This project leverages a **Random Forest Classifier** trained on a 100,000-record synthetic dataset to deliver instant, personalised sleep disorder risk assessments from simple lifestyle inputs.

The system exposes predictions through a **FastAPI REST endpoint** and includes a purpose-built interactive web interface for non-technical users.

---

## Problem Statement

Poor sleep quality is strongly associated with cardiovascular disease, metabolic disorders, mental health deterioration, and reduced cognitive performance. Early identification of sleep disorder risk enables timely lifestyle intervention — before clinical sleep studies are required.

**Goal:** Given a snapshot of a person's daily habits and sleep metrics, classify their sleep disorder risk into one of four levels.

---

## Dataset

| Property | Value |
|---|---|
| **Records** | 100,000 |
| **Features** | 31 columns (27 used for prediction) |
| **Target** | `sleep_disorder_risk` |
| **Source** | Synthetic health dataset |

### Target Class Distribution

| Class | Count | Percentage |
|---|---|---|
| ✅ Healthy | 54,156 | 54.2% |
| 🟡 Mild | 33,479 | 33.5% |
| 🟠 Moderate | 8,299 | 8.3% |
| 🔴 Severe | 4,066 | 4.1% |

### Feature Categories

**Physiological** — `age`, `bmi`, `heart_rate_resting_bpm`

**Sleep Metrics** — `sleep_duration_hrs`, `sleep_quality_score`, `rem_percentage`, `deep_sleep_percentage`, `sleep_latency_mins`, `wake_episodes_per_night`

**Lifestyle** — `caffeine_mg_before_bed`, `alcohol_units_before_bed`, `screen_time_before_bed_mins`, `steps_that_day`, `nap_duration_mins`, `stress_score`, `work_hours_that_day`, `sleep_aid_used`, `shift_work`, `exercise_day`

**Environmental** — `room_temperature_celsius`, `season`, `day_type`, `weekend_sleep_diff_hrs`

**Demographic** — `gender`, `occupation`, `country`, `chronotype`, `mental_health_condition`

---

## Model

### Architecture

A **scikit-learn Pipeline** with two stages:

```
Input Features
      │
      ▼
ColumnTransformer
  ├── StandardScaler       (18 numerical features)
  └── OneHotEncoder        (7 categorical features)
      │
      ▼
RandomForestClassifier
  ├── class_weight="balanced"   (handles class imbalance)
  └── random_state=42
      │
      ▼
Prediction: Healthy / Mild / Moderate / Severe
```

### Performance

**Test set: 20,000 samples (80/20 split, stratified)**

| Metric | Value |
|---|---|
| **Overall Accuracy** | **89.66%** |
| Weighted F1-Score | 0.89 |
| Macro F1-Score | 0.78 |

**Per-Class Breakdown**

| Class | Precision | Recall | F1-Score | Support |
|---|---|---|---|---|
| Healthy | 0.96 | 0.97 | **0.96** | 10,892 |
| Mild | 0.84 | 0.91 | **0.87** | 6,673 |
| Moderate | 0.66 | 0.45 | **0.54** | 1,626 |
| Severe | 0.86 | 0.67 | **0.75** | 809 |

> The lower recall for Moderate/Severe reflects natural class imbalance. `class_weight="balanced"` partially compensates; further improvement possible with SMOTE or threshold tuning.

### Top 10 Most Predictive Features

| Rank | Feature | Importance |
|---|---|---|
| 1 | sleep_quality_score | 0.1303 |
| 2 | sleep_duration_hrs | 0.1283 |
| 3 | mental_health_condition (Healthy) | 0.0890 |
| 4 | bmi | 0.0809 |
| 5 | stress_score | 0.0679 |
| 6 | sleep_latency_mins | 0.0582 |
| 7 | wake_episodes_per_night | 0.0509 |
| 8 | rem_percentage | 0.0327 |
| 9 | mental_health_condition (Both) | 0.0327 |
| 10 | work_hours_that_day | 0.0260 |

---

## Project Structure

```
sqi_project/
├── sleep_health_dataset.csv    # 100K-record training dataset
├── train_model.py              # Model training script
├── sleep_model.joblib          # Serialised trained pipeline
├── app.py                      # FastAPI prediction server
├── index.html                  # Interactive web UI
├── requirements.txt            # Python dependencies
├── sleep.ipynb                 # EDA & model development notebook
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11+
- pip

### Installation

```bash
git clone https://github.com/yourusername/sqi_project.git
cd sqi_project
pip install -r requirements.txt
```

### Run the API Server

```bash
uvicorn app:app --reload
```

API will be available at `http://localhost:8000`

Interactive Swagger docs at `http://localhost:8000/docs`

### Run the Web UI

Open `index.html` in your browser (or serve with any static file server):

```bash
# Python simple server
python -m http.server 3000
```

Then visit `http://localhost:3000`

### Retrain the Model

```bash
python train_model.py
```

---

## API Reference

### `POST /predict`

Predict sleep disorder risk for a given profile.

**Request Body**

```json
{
  "age": 32,
  "gender": "Male",
  "occupation": "Software Engineer",
  "bmi": 24.5,
  "country": "UK",
  "sleep_duration_hrs": 6.0,
  "sleep_quality_score": 4.5,
  "rem_percentage": 18.0,
  "deep_sleep_percentage": 15.0,
  "sleep_latency_mins": 25.0,
  "wake_episodes_per_night": 3,
  "caffeine_mg_before_bed": 80.0,
  "alcohol_units_before_bed": 0.0,
  "screen_time_before_bed_mins": 90.0,
  "steps_that_day": 5000,
  "nap_duration_mins": 0.0,
  "stress_score": 7.5,
  "work_hours_that_day": 9.0,
  "heart_rate_resting_bpm": 72,
  "sleep_aid_used": 0,
  "shift_work": 0,
  "room_temperature_celsius": 20.0,
  "weekend_sleep_diff_hrs": 1.5,
  "chronotype": "Evening",
  "mental_health_condition": "Healthy",
  "season": "Winter",
  "day_type": "Weekday"
}
```

**Response**

```json
{
  "sleep_disorder_risk": "Mild"
}
```

### `GET /`

Health check endpoint.

```json
{
  "message": "Welcome to the Sleep Disorder Risk Prediction API"
}
```

---

## Deployment Options

| Platform | Notes |
|---|---|
| **Render** | Free tier, deploy directly from GitHub |
| **Railway** | Simple, supports Python out of the box |
| **Fly.io** | Docker-based, good for persistent models |
| **Hugging Face Spaces** | Good for ML demos, free tier available |
| **AWS Lambda** | Serverless, requires `mangum` adapter |

### Docker (optional)

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Potential Improvements

- [ ] **SMOTE / threshold tuning** — improve Moderate/Severe recall
- [ ] **Hyperparameter search** — GridSearchCV or Optuna for RF tuning  
- [ ] **XGBoost / LightGBM comparison** — likely better performance on imbalanced classes
- [ ] **SHAP explanations** — per-prediction feature attribution for clinical transparency
- [ ] **User history tracking** — store past predictions and show trend over time
- [ ] **Recommendation engine** — actionable lifestyle tips per predicted class

---

## Key Insights

1. **Sleep quality score and duration dominate** — together they account for ~26% of model importance, confirming that subjective and objective sleep measures are the strongest predictors.

2. **Mental health is a major driver** — the model strongly associates existing anxiety/depression with elevated risk, consistent with clinical literature.

3. **BMI and stress together** — metabolic and psychological load combine to push individuals from Mild → Moderate risk.

4. **Lifestyle factors matter at the margins** — caffeine, screen time, and alcohol individually have modest contributions but compound together.

---

## Author

**Olana** — Built as a portfolio ML project demonstrating end-to-end pipeline development: data exploration → model training → API deployment → interactive UI.

---


