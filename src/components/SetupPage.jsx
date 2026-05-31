import { useState } from "react";
import { COUNTY_STANDARDS } from "../data/questions";

const counties = Object.keys(COUNTY_STANDARDS);

export default function SetupPage({ onStart }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [county, setCounty] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Please enter your name!";
    if (!grade) errs.grade = "Please pick your grade!";
    if (!county) errs.county = "Please pick your county!";
    return errs;
  };

  const handleStart = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onStart({ name: name.trim(), grade: parseInt(grade), county });
  };

  return (
    <div className="setup-page">
      <div className="setup-card">
        <div className="setup-header">
          <div className="logo-circle">🌟</div>
          <h1>KidLearn Assessment</h1>
          <p className="tagline">A fun way to check what you know!</p>
        </div>

        <div className="form-section">
          <div className="field-group">
            <label htmlFor="name">
              <span className="field-icon">👋</span> What's your name?
            </label>
            <input
              id="name"
              type="text"
              placeholder="Type your name here..."
              value={name}
              onChange={(e) => { setName(e.target.value); setErrors(p => ({ ...p, name: "" })); }}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="field-group">
            <label>
              <span className="field-icon">🎒</span> What grade are you in?
            </label>
            <div className="grade-buttons">
              {[1, 2, 3].map((g) => (
                <button
                  key={g}
                  className={`grade-btn ${grade === String(g) ? "active" : ""}`}
                  onClick={() => { setGrade(String(g)); setErrors(p => ({ ...p, grade: "" })); }}
                >
                  Grade {g}
                </button>
              ))}
            </div>
            {errors.grade && <span className="error-msg">{errors.grade}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="county">
              <span className="field-icon">🏫</span> Which county/district?
            </label>
            <select
              id="county"
              value={county}
              onChange={(e) => { setCounty(e.target.value); setErrors(p => ({ ...p, county: "" })); }}
              className={errors.county ? "input-error" : ""}
            >
              <option value="">-- Select your county --</option>
              {counties.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.county && <span className="error-msg">{errors.county}</span>}
          </div>

          {county && grade && (
            <div className="county-info-box">
              <div className="county-info-header">📋 Your School District</div>
              <p><strong>{COUNTY_STANDARDS[county].description}</strong></p>
              <p>Standards: {COUNTY_STANDARDS[county].stateStandards}</p>
              {grade && <p className="grade-note">"{COUNTY_STANDARDS[county].gradeNotes[parseInt(grade)]}"</p>}
            </div>
          )}

          <button className="start-btn" onClick={handleStart}>
            Let's Start! 🚀
          </button>
        </div>

        <div className="setup-footer">
          <span>📝 15 questions</span>
          <span>•</span>
          <span>📐 Math + Reading</span>
          <span>•</span>
          <span>⏱ ~10 minutes</span>
        </div>
      </div>
    </div>
  );
}
