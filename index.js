const API = "http://localhost:8000";
const descriptions = {
  Healthy:
    "No significant risk indicators detected. Your sleep profile aligns with healthy patterns. Continue maintaining good sleep hygiene.",
  Mild: "Some risk factors present. Minor lifestyle adjustments — reducing screen time, managing stress, or improving sleep consistency — could help.",
  Moderate:
    "Multiple risk factors identified. Consider consulting a healthcare provider and reviewing your sleep environment, caffeine intake, and stress management.",
  Severe:
    "Significant risk indicators detected. Professional sleep evaluation is strongly recommended. Prioritise addressing high-impact factors like sleep duration and mental health.",
};

document.getElementById("sleepForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("submitBtn");
  const errEl = document.getElementById("errorMsg");
  const resultCard = document.getElementById("resultCard");

  errEl.classList.remove("show");
  resultCard.classList.remove("show");

  // Manual validation check
  let firstInvalid = null;
  const inputs = document.querySelectorAll(
    "#sleepForm input, #sleepForm select",
  );

  inputs.forEach((input) => {
    input.classList.remove("invalid");
    const errorText = input.nextElementSibling;
    if (errorText && errorText.classList.contains("error-text")) {
      errorText.classList.remove("show");
    }

    if (!input.checkValidity()) {
      input.classList.add("invalid");
      if (!firstInvalid) firstInvalid = input;

      let errorEl = input.nextElementSibling;
      if (!errorEl || !errorEl.classList.contains("error-text")) {
        errorEl = document.createElement("div");
        errorEl.className = "error-text";
        input.parentNode.insertBefore(errorEl, input.nextSibling);
      }
      errorEl.textContent = input.validationMessage;
      errorEl.classList.add("show");

      const card = input.closest(".card");
      card.classList.remove("shake");
      void card.offsetWidth; // trigger reflow
      card.classList.add("shake");
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    errEl.textContent = "Please correct the highlighted fields above.";
    errEl.classList.add("show");
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>Analysing...';

  const val = (id) => document.getElementById(id).value;
  const payload = {
    person_id: 1,
    age: +val("age"),
    gender: val("gender"),
    occupation: val("occupation"),
    bmi: +val("bmi"),
    country: val("country"),
    sleep_duration_hrs: +val("sleep_duration_hrs"),
    sleep_quality_score: +val("sleep_quality_score"),
    rem_percentage: +val("rem_percentage"),
    deep_sleep_percentage: +val("deep_sleep_percentage"),
    sleep_latency_mins: +val("sleep_latency_mins"),
    wake_episodes_per_night: +val("wake_episodes_per_night"),
    caffeine_mg_before_bed: +val("caffeine_mg_before_bed"),
    alcohol_units_before_bed: +val("alcohol_units_before_bed"),
    screen_time_before_bed_mins: +val("screen_time_before_bed_mins"),
    steps_that_day: +val("steps_that_day"),
    nap_duration_mins: +val("nap_duration_mins"),
    stress_score: +val("stress_score"),
    work_hours_that_day: +val("work_hours_that_day"),
    heart_rate_resting_bpm: +val("heart_rate_resting_bpm"),
    sleep_aid_used: document.getElementById("sleep_aid_used").checked ? 1 : 0,
    shift_work: document.getElementById("shift_work").checked ? 1 : 0,
    room_temperature_celsius: +val("room_temperature_celsius"),
    weekend_sleep_diff_hrs: +val("weekend_sleep_diff_hrs"),
    chronotype: val("chronotype"),
    mental_health_condition: val("mental_health_condition"),
    season: val("season"),
    day_type: val("day_type"),
  };

  try {
    const res = await fetch(`${API}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    const data = await res.json();
    const risk = data.sleep_disorder_risk;

    resultCard.className = "card result-card show result-" + risk;
    document.getElementById("resultText").textContent = risk;
    document.getElementById("resultDesc").textContent =
      descriptions[risk] || "";
    resultCard.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (err) {
    errEl.textContent =
      "Could not reach the API. Make sure the server is running: uvicorn app:app --reload";
    errEl.classList.add("show");
  } finally {
    btn.disabled = false;
    btn.textContent = "Predict Sleep Disorder Risk";
  }
});
