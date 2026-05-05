import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
import joblib

df = pd.read_csv("sleep_health_dataset.csv")

y = df["sleep_disorder_risk"]
X = df.drop(columns=["cognitive_performance_score", "sleep_disorder_risk", "felt_rested"])

num_cols = [
    'age', 'bmi', 'sleep_duration_hrs', 'sleep_quality_score', 'rem_percentage',
    'deep_sleep_percentage', 'sleep_latency_mins', 'wake_episodes_per_night',
    'caffeine_mg_before_bed', 'alcohol_units_before_bed', 'screen_time_before_bed_mins',
    'steps_that_day', 'nap_duration_mins', 'stress_score', 'work_hours_that_day',
    'heart_rate_resting_bpm', 'room_temperature_celsius', 'weekend_sleep_diff_hrs'
]

cat_cols = [
    "gender", "occupation", "country", "chronotype", "mental_health_condition", "season", "day_type"
]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

preprocessor = ColumnTransformer(
    transformers=[
        ("num", StandardScaler(), num_cols),
        ("cat", OneHotEncoder(drop='first', handle_unknown='ignore', sparse_output=False), cat_cols)
    ]
)

pipeline = Pipeline([
    ("preprocessing", preprocessor),
    ("model", RandomForestClassifier(class_weight="balanced", random_state=42))
])

print("Training model...")
pipeline.fit(X_train, y_train)
print("Model trained.")

joblib.dump(pipeline, "sleep_model.joblib")
print("Model saved to sleep_model.joblib")
