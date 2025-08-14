import React, { useState } from "react";
import axios from "axios";
import Chatbot from "./Chatbot";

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
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
      setPrediction(response.data.prediction);
    } catch (err) {
      setError("Error calling prediction API.");
      setRiskScore(null);
      setPrediction(null);
    } finally {
      setLoading(false);
    }
  };

  // Common styles for inputs and selects
  const inputStyle = {
    width: "100%",
    padding: "8px 12px",
    margin: "6px 0 12px 0",
    borderRadius: 6,
    border: "1.8px solid #a0aec0",
    fontSize: 15,
    outlineColor: "#6e8efb",
    transition: "border-color 0.3s ease",
  };

  const labelStyle = {
    display: "block",
    fontWeight: "600",
    marginTop: 10,
    color: "#2c3e50",
  };

  const fieldsetStyle = {
    marginBottom: 25,
    padding: 20,
    backgroundColor: "#eef4f7",
    borderRadius: 12,
    border: "1px solid #cbd5e0",
    boxShadow: "inset 0 2px 6px rgb(0 0 0 / 0.05)",
  };

  return (
    <div
      style={{
        display: "flex",
        maxWidth: "1200px",
        margin: "30px auto",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        gap: "40px",
        alignItems: "flex-start",
        minHeight: "90vh",
        backgroundColor: "#f5f8fa",
        borderRadius: 16,
        boxShadow: "0 8px 20px rgb(0 0 0 / 0.08)",
      }}
    >
      {/* LEFT SIDE: Form and Results */}
      <div
        style={{
          flex: 1,
          maxWidth: 700,
          backgroundColor: "#ffffff",
          padding: 30,
          borderRadius: 16,
          boxShadow: "0 6px 15px rgb(0 0 0 / 0.07)",
          overflowY: "auto",
          maxHeight: "90vh",
        }}
      >
        <h1 style={{ color: "#4a90e2", marginBottom: 25, textAlign: "center" }}>
          CheerBuddy - Mind Wellness & Guidance
        </h1>

        <form onSubmit={handleSubmit}>

          <fieldset style={fieldsetStyle}>
            <legend
              style={{ fontWeight: "700", fontSize: 18, color: "#3b5998", marginBottom: 10 }}
            >
              Basic Information
            </legend>

            <label style={labelStyle}>
              Current Status:
              <select
                style={inputStyle}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Student</option>
                <option>Working Professional</option>
              </select>
            </label>

            <label style={labelStyle}>
              Age:
              <input
                style={inputStyle}
                type="number"
                min="15"
                max="80"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
              />
            </label>

            <label style={labelStyle}>
              Gender:
              <select
                style={inputStyle}
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </label>
          </fieldset>

          <fieldset style={fieldsetStyle}>
            <legend
              style={{ fontWeight: "700", fontSize: 18, color: "#3b5998", marginBottom: 10 }}
            >
              Lifestyle Factors
            </legend>

            <label style={labelStyle}>
              Sleep Duration:
              <select
                style={inputStyle}
                value={sleep}
                onChange={(e) => setSleep(e.target.value)}
              >
                <option>Less than 5 hours</option>
                <option>5-6 hours</option>
                <option>7-8 hours</option>
                <option>More than 8 hours</option>
              </select>
            </label>

            <label style={labelStyle}>
              Diet Quality:
              <select
                style={inputStyle}
                value={diet}
                onChange={(e) => setDiet(e.target.value)}
              >
                <option>Very Healthy</option>
                <option>Moderately Healthy</option>
                <option>Neutral</option>
                <option>Unhealthy</option>
                <option>Very Unhealthy</option>
              </select>
            </label>

            <label style={labelStyle}>
              Weekly Exercise (hours):
              <input
                style={inputStyle}
                type="number"
                min="0"
                max="15"
                value={exercise}
                onChange={(e) => setExercise(Number(e.target.value))}
              />
            </label>
          </fieldset>

          <fieldset style={fieldsetStyle}>
            <legend
              style={{ fontWeight: "700", fontSize: 18, color: "#3b5998", marginBottom: 10 }}
            >
              Mental Health Indicators
            </legend>

            <label style={labelStyle}>
              Stress Level (1-10):
              <input
                style={inputStyle}
                type="number"
                min="1"
                max="10"
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
              />
            </label>

            <label style={labelStyle}>
              Recent suicidal thoughts?
              <select
                style={inputStyle}
                value={suicidalThoughts}
                onChange={(e) => setSuicidalThoughts(e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </label>

            <label style={labelStyle}>
              Family history of mental illness?
              <select
                style={inputStyle}
                value={familyHistory}
                onChange={(e) => setFamilyHistory(e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </label>

            <label style={labelStyle}>
              Financial stress (1-5):
              <input
                style={inputStyle}
                type="number"
                min="1"
                max="5"
                value={financialStress}
                onChange={(e) => setFinancialStress(Number(e.target.value))}
              />
            </label>
          </fieldset>

          {role === "Student" ? (
            <fieldset style={fieldsetStyle}>
              <legend
                style={{
                  fontWeight: "700",
                  fontSize: 18,
                  color: "#3b5998",
                  marginBottom: 10,
                }}
              >
                Academic Life
              </legend>

              <label style={labelStyle}>
                Academic pressure (1-5):
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  max="5"
                  value={academicStress}
                  onChange={(e) => setAcademicStress(Number(e.target.value))}
                />
              </label>

              <label style={labelStyle}>
                Satisfaction with studies (1-5):
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  max="5"
                  value={studySatisfaction}
                  onChange={(e) => setStudySatisfaction(Number(e.target.value))}
                />
              </label>
            </fieldset>
          ) : (
            <fieldset style={fieldsetStyle}>
              <legend
                style={{
                  fontWeight: "700",
                  fontSize: 18,
                  color: "#3b5998",
                  marginBottom: 10,
                }}
              >
                Work Life
              </legend>

              <label style={labelStyle}>
                Work pressure (1-5):
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  max="5"
                  value={workStress}
                  onChange={(e) => setWorkStress(Number(e.target.value))}
                />
              </label>

              <label style={labelStyle}>
                Job satisfaction (1-5):
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  max="5"
                  value={jobSatisfaction}
                  onChange={(e) => setJobSatisfaction(Number(e.target.value))}
                />
              </label>
            </fieldset>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              backgroundColor: "#4a90e2",
              color: "white",
              padding: "14px 0",
              borderRadius: 10,
              fontWeight: "700",
              fontSize: 18,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 5px 15px rgb(74 144 226 / 0.6)",
              border: "none",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.backgroundColor = "#357ABD";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.target.style.backgroundColor = "#4a90e2";
            }}
          >
            {loading ? "Analyzing..." : "🔍 Analyze My Risk"}
          </button>
        </form>

        {error && (
          <p
            style={{
              color: "#d9534f",
              marginTop: 20,
              fontWeight: "700",
              textAlign: "center",
              fontSize: 16,
            }}
          >
            {error}
          </p>
        )}

        {riskScore !== null && (
          <div
            style={{
              marginTop: 35,
              backgroundColor: "#e8f0fe",
              padding: 20,
              borderRadius: 14,
              boxShadow: "0 2px 12px rgb(0 0 0 / 0.08)",
            }}
          >
            <h2 style={{ textAlign: "center", color: "#3b5998", marginBottom: 15 }}>
              🤔 Your Results
            </h2>
            <h3 style={{ textAlign: "center", fontWeight: "700", marginBottom: 10 }}>
              Depression Risk Score: {(riskScore * 100).toFixed(0)}%
            </h3>

            <div
              style={{
                height: 28,
                backgroundColor: "#cfd8ff",
                borderRadius: 16,
                margin: "0 auto 20px",
                maxWidth: 500,
                overflow: "hidden",
                boxShadow: "inset 0 2px 6px rgb(0 0 0 / 0.1)",
              }}
            >
              <div
                style={{
                  width: `${riskScore * 100}%`,
                  height: "100%",
                  borderRadius: 16,
                  background:
                    riskScore > 0.5
                      ? "linear-gradient(90deg, #e63946, #f77f00)"
                      : "linear-gradient(90deg, #2a9d8f, #4caf50)",
                  boxShadow: `0 2px 10px ${
                    riskScore > 0.5 ? "#e63946aa" : "#4caf50aa"
                  }`,
                  transition: "width 0.8s ease",
                }}
              />
            </div>

            <p
              style={{
                color: riskScore > 0.5 ? "#e63946" : "#2a9d8f",
                fontWeight: "800",
                fontSize: 28,
                textAlign: "center",
                marginTop: 0,
                userSelect: "none",
              }}
            >
              {riskScore > 0.5
                ? "⚠️ Moderate to High Risk Detected"
                : "✅ Low Risk Detected"}
            </p>
          </div>
        )}
      </div>

      {/* RIGHT SIDE: Chatbot */}
      <div
        style={{
          flexBasis: 400,
          flexShrink: 0,
          height: "90vh",
          borderRadius: 16,
          boxShadow: "0 6px 18px rgb(0 0 0 / 0.15)",
          backgroundColor: "#ffffff",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "sticky",
          top: 20,
          padding: 0,
        }}
      >
        {/* You can add a header for the chatbot */}
        <div
          style={{
            background:
              "linear-gradient(90deg, #6e8efb, #00f2fe)",
            color: "white",
            fontWeight: "700",
            fontSize: 20,
            padding: "15px 20px",
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            textAlign: "center",
            userSelect: "none",
          }}
        >
          CheerBuddy Chatbot 🤖
        </div>

        {/* Chatbot content - your component */}
        <div style={{ flex: 1, overflowY: "auto", padding: 15 }}>
          <Chatbot />
        </div>
      </div>
    </div>
  );
}
