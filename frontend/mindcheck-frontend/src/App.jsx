import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Chatbot from "./Chatbot";
import "./App.css";

function Segments({ label, name, options, value, onChange, ends, wide }) {
  return (
    <fieldset className={wide ? "field wide" : "field"}>
      <legend>{label}</legend>
      <div className="segments">
        {options.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {option}
          </label>
        ))}
      </div>
      {ends && (
        <div className="scale-ends" aria-hidden="true">
          <span>{ends[0]}</span>
          <span>{ends[1]}</span>
        </div>
      )}
    </fieldset>
  );
}

const YES_NO = ["No", "Yes"];
const ONE_TO_FIVE = [1, 2, 3, 4, 5];

export default function App() {
  // Form state
  const [role, setRole] = useState("Student");
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState("Male");
  const [sleep, setSleep] = useState("7-8 hours");
  const [diet, setDiet] = useState("Neutral");
  const [exercise, setExercise] = useState(3);
  const [stress, setStress] = useState(5);
  const [suicidalThoughts, setSuicidalThoughts] = useState("No");
  const [familyHistory, setFamilyHistory] = useState("No");
  const [financialStress, setFinancialStress] = useState(3);
  const [academicStress, setAcademicStress] = useState(3);
  const [studySatisfaction, setStudySatisfaction] = useState(3);
  const [workStress, setWorkStress] = useState(3);
  const [jobSatisfaction, setJobSatisfaction] = useState(3);

  // Result state
  const [riskScore, setRiskScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const resultRef = useRef(null);

  // Bring a new result into view
  useEffect(() => {
    if (riskScore !== null) {
      resultRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [riskScore]);

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      Gender: gender,
      Age: age,
      Sleep_Duration: sleep,
      Dietary_Habits: diet,
      Suicidal_Thoughts: suicidalThoughts === "Yes",
      Family_History: familyHistory === "Yes",
      Financial_Stress: financialStress,
      Role: role,
      Weekly_Exercise: exercise,
      Stress_Level: stress,
      Academic_Pressure: academicStress,
      Study_Satisfaction: studySatisfaction,
      CGPA: role === "Student" ? 7.5 : 0,
      Work_Pressure: workStress,
      Job_Satisfaction: jobSatisfaction,
    };

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", payload);
      setRiskScore(response.data.risk_score);
    } catch {
      setError("We couldn't get your result. Check that the backend is running, then try again.");
      setRiskScore(null);
    } finally {
      setLoading(false);
    }
  };

  const isHigh = riskScore > 0.5;
  const percent = Math.round(riskScore * 100);

  return (
    <div className="app">
      <header className="app-header">
        <h1>CheerBuddy</h1>
        <p>Check in on your wellbeing, and talk it through if you'd like to.</p>
      </header>

      <div className="layout">
        <main>
          <form className="panel" onSubmit={handleSubmit}>
            <section className="section">
              <h2>About you</h2>
              <div className="fields">
                <Segments
                  wide
                  label="Current status"
                  name="role"
                  options={["Student", "Working Professional"]}
                  value={role}
                  onChange={setRole}
                />
                <div className="field">
                  <label htmlFor="age">Age</label>
                  <input
                    id="age"
                    className="control"
                    type="number"
                    min="15"
                    max="80"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    className="control"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="section">
              <h2>Lifestyle</h2>
              <div className="fields">
                <div className="field">
                  <label htmlFor="sleep">Sleep per night</label>
                  <select
                    id="sleep"
                    className="control"
                    value={sleep}
                    onChange={(e) => setSleep(e.target.value)}
                  >
                    <option>Less than 5 hours</option>
                    <option>5-6 hours</option>
                    <option>7-8 hours</option>
                    <option>More than 8 hours</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="diet">Diet quality</label>
                  <select
                    id="diet"
                    className="control"
                    value={diet}
                    onChange={(e) => setDiet(e.target.value)}
                  >
                    <option>Very Healthy</option>
                    <option>Moderately Healthy</option>
                    <option>Neutral</option>
                    <option>Unhealthy</option>
                    <option>Very Unhealthy</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="exercise">Weekly exercise (hours)</label>
                  <input
                    id="exercise"
                    className="control"
                    type="number"
                    min="0"
                    max="15"
                    value={exercise}
                    onChange={(e) => setExercise(Number(e.target.value))}
                  />
                </div>
              </div>
            </section>

            <section className="section">
              <h2>How you've been feeling</h2>
              <div className="fields">
                <div className="field wide">
                  <label htmlFor="stress">Stress level: {stress} out of 10</label>
                  <input
                    id="stress"
                    className="range"
                    type="range"
                    min="1"
                    max="10"
                    value={stress}
                    onChange={(e) => setStress(Number(e.target.value))}
                  />
                  <div className="scale-ends" aria-hidden="true">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>
                <Segments
                  wide
                  label="Financial stress"
                  name="financial"
                  options={ONE_TO_FIVE}
                  value={financialStress}
                  onChange={setFinancialStress}
                  ends={["Low", "High"]}
                />
                <Segments
                  label="Recent suicidal thoughts?"
                  name="suicidal"
                  options={YES_NO}
                  value={suicidalThoughts}
                  onChange={setSuicidalThoughts}
                />
                <Segments
                  label="Family history of mental illness?"
                  name="family"
                  options={YES_NO}
                  value={familyHistory}
                  onChange={setFamilyHistory}
                />
              </div>
            </section>

            <section className="section">
              <h2>{role === "Student" ? "Academic life" : "Work life"}</h2>
              {role === "Student" ? (
                <div className="fields">
                  <Segments
                    label="Academic pressure"
                    name="academic"
                    options={ONE_TO_FIVE}
                    value={academicStress}
                    onChange={setAcademicStress}
                    ends={["Low", "High"]}
                  />
                  <Segments
                    label="Satisfaction with studies"
                    name="study"
                    options={ONE_TO_FIVE}
                    value={studySatisfaction}
                    onChange={setStudySatisfaction}
                    ends={["Low", "High"]}
                  />
                </div>
              ) : (
                <div className="fields">
                  <Segments
                    label="Work pressure"
                    name="work"
                    options={ONE_TO_FIVE}
                    value={workStress}
                    onChange={setWorkStress}
                    ends={["Low", "High"]}
                  />
                  <Segments
                    label="Job satisfaction"
                    name="job"
                    options={ONE_TO_FIVE}
                    value={jobSatisfaction}
                    onChange={setJobSatisfaction}
                    ends={["Low", "High"]}
                  />
                </div>
              )}
            </section>

            <div className="submit-row">
              <button className="primary-button" type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Analyze my risk"}
              </button>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
            </div>
          </form>

          {riskScore !== null && (
            <section
              ref={resultRef}
              className={isHigh ? "panel result high" : "panel result"}
              aria-live="polite"
            >
              <div className="result-top">
                <div>
                  <h2>Depression risk score</h2>
                  <p className="result-label">
                    {isHigh ? "Moderate to high risk" : "Low risk"}
                  </p>
                </div>
                <div className="result-score">{percent}%</div>
              </div>
              <div className="meter" aria-hidden="true">
                <div style={{ width: `${percent}%` }} />
              </div>
              <p className="result-note">
                This is an estimate, not a diagnosis. If you're struggling, consider
                talking to a doctor, counsellor or someone you trust. If you're
                thinking about harming yourself, contact your local emergency
                services now.
              </p>
            </section>
          )}
        </main>

        <Chatbot />
      </div>
    </div>
  );
}
