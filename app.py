from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import pandas as pd
import joblib

app = FastAPI(title="Sleep Disorder Risk Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("sleep_model.joblib")

class SleepData(BaseModel):
    person_id: int = 1
    age: int
    gender: str
    occupation: str
    bmi: float
    country: str
    sleep_duration_hrs: float
    sleep_quality_score: float
    rem_percentage: float
    deep_sleep_percentage: float
    sleep_latency_mins: float
    wake_episodes_per_night: int
    caffeine_mg_before_bed: float
    alcohol_units_before_bed: float
    screen_time_before_bed_mins: float
    steps_that_day: int
    nap_duration_mins: float
    stress_score: float
    work_hours_that_day: float
    heart_rate_resting_bpm: int
    sleep_aid_used: int = 0
    shift_work: int = 0
    room_temperature_celsius: float
    weekend_sleep_diff_hrs: float
    chronotype: str
    mental_health_condition: str
    season: str
    day_type: str

@app.post("/predict")
def predict_sleep_disorder(data: SleepData):
    # Convert input data to pandas DataFrame
    df = pd.DataFrame([data.model_dump()])
    
    # Make prediction
    prediction = model.predict(df)[0]
    
    return {"sleep_disorder_risk": prediction}

@app.get("/")
def read_root():
    return FileResponse("index.html")
