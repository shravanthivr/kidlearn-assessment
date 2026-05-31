import { useMemo } from "react";
import PieChart from "./PieChart";
import {
  COUNTY_STANDARDS,
  YOUTUBE_RESOURCES,
  COGAT_RESOURCES,
  PRACTICE_LINKS,
} from "../data/questions";

function getBand(score, target) {
  if (score >= target + 10) return "exceeds";
  if (score >= target - 10) return "meets";
  return "below";
}

export default function ResultsPage({ studentInfo, answers, questions, retakeCount, onRetake, onReset }) {
  const canRetake = retakeCount < 1;

  const analysis = useMemo(() => {
    let total = 0, mathCorrect = 0, mathTotal = 0, readCorrect = 0, readTotal = 0;
    const missed = [];
    const missedCategories = new Set();

    questions.forEach((q) => {
      const isCorrect = answers[q.id] === q.answer;
      if (isCorrect) total++;
      if (q.subject === "Math") {
        mathTotal++;
        if (isCorrect) mathCorrect++;
        else { missed.push(q); missedCategories.add(`Math:${q.category}`); }
      } else {
        readTotal++;
        if (isCorrect) readCorrect++;
        else { missed.push(q); missedCategories.add(`Reading:${q.category}`); }
      }
    });

    const pct = Math.round((total / questions.length) * 100);
    const mathPct = Math.round((mathCorrect / mathTotal) * 100);
    const readPct = Math.round((readCorrect / readTotal) * 100);

    const county = COUNTY_STANDARDS[studentInfo.county];
    const target = county.avgProficiencyTarget;
    const band = getBand(pct, target);

    // Collect YouTube resources for missed categories
    const resources = [];
    missedCategories.forEach((key) => {
      const [subj, cat] = key.split(":");
      const vids = YOUTUBE_RESOURCES[subj]?.[cat] || [];
      vids.forEach((v) => resources.push({ ...v, category: cat, subject: subj }));
    });

    return { total, pct, mathCorrect, mathTotal, mathPct, readCorrect, readTotal, readPct, missed, resources, band, target };
  }, [answers, questions, studentInfo]);

  const pieData = [
    { label: "Correct", value: analysis.pct, color: "#22c55e" },
    { label: "Incorrect", value: 100 - analysis.pct, color: "#f87171" },
  ];

  const mathPieData = [
    { label: "Correct", value: analysis.mathPct, color: "#3b82f6" },
    { label: "Incorrect", value: 100 - analysis.mathPct, color: "#93c5fd" },
  ];

  const readPieData = [
    { label: "Correct", value: analysis.readPct, color: "#8b5cf6" },
    { label: "Incorrect", value: 100 - analysis.readPct, color: "#c4b5fd" },
  ];

  const bandConfig = {
    exceeds: {
      emoji: "🏆",
      label: "Exceeds Expectations",
      color: "#f59e0b",
      bg: "#fffbeb",
      border: "#fbbf24",
      message: `Amazing work, ${studentInfo.name}! You scored ${analysis.pct}%, which is above your district's target of ${analysis.target}%. You're ready for advanced challenges!`,
    },
    meets: {
      emoji: "⭐",
      label: "Meets Expectations",
      color: "#22c55e",
      bg: "#f0fdf4",
      border: "#4ade80",
      message: `Great job, ${studentInfo.name}! You scored ${analysis.pct}% — right on track for Grade ${studentInfo.grade}. Keep pushing and try some harder problems!`,
    },
    below: {
      emoji: "💪",
      label: "Needs More Practice",
      color: "#ef4444",
      bg: "#fef2f2",
      border: "#f87171",
      message: `Good effort, ${studentInfo.name}! You scored ${analysis.pct}%. Let's review the topics you missed — with a bit of practice you'll get there!`,
    },
  };

  const bc = bandConfig[analysis.band];

  return (
    <div className="results-page">
      <div className="results-header">
        <h1>🎯 Your Results, {studentInfo.name}!</h1>
        <div className="student-meta">
          Grade {studentInfo.grade} • {studentInfo.county}
        </div>
      </div>

      {/* Performance Band */}
      <div className="band-card" style={{ background: bc.bg, borderColor: bc.border }}>
        <div className="band-emoji">{bc.emoji}</div>
        <div>
          <div className="band-label" style={{ color: bc.color }}>{bc.label}</div>
          <p className="band-message">{bc.message}</p>
        </div>
      </div>

      {/* Pie Charts */}
      <div className="charts-row">
        <div className="chart-box">
          <div className="chart-title">Overall</div>
          <PieChart data={pieData} width={200} height={200} />
          <div className="chart-stat">{analysis.total}/{questions.length} correct</div>
        </div>
        <div className="chart-box">
          <div className="chart-title">📐 Math</div>
          <PieChart data={mathPieData} width={200} height={200} />
          <div className="chart-stat">{analysis.mathCorrect}/{analysis.mathTotal} correct</div>
        </div>
        <div className="chart-box">
          <div className="chart-title">📖 Reading</div>
          <PieChart data={readPieData} width={200} height={200} />
          <div className="chart-stat">{analysis.readCorrect}/{analysis.readTotal} correct</div>
        </div>
      </div>

      {/* vs District Target */}
      <div className="district-bar-card">
        <div className="district-bar-title">📋 Compared to {COUNTY_STANDARDS[studentInfo.county].description} Target ({analysis.target}%)</div>
        <div className="bar-row">
          <span className="bar-label">Your Score</span>
          <div className="bar-track">
            <div className="bar-fill score-bar" style={{ width: `${analysis.pct}%`, background: bc.color }} />
            <div className="bar-target-line" style={{ left: `${analysis.target}%` }} title={`Target: ${analysis.target}%`} />
          </div>
          <span className="bar-val">{analysis.pct}%</span>
        </div>
      </div>

      {/* Question Breakdown */}
      <div className="breakdown-card">
        <h3>📝 Question Breakdown</h3>
        <div className="breakdown-grid">
          {questions.map((q) => {
            const isCorrect = answers[q.id] === q.answer;
            return (
              <div key={q.id} className={`bq-item ${isCorrect ? "bq-correct" : "bq-wrong"}`}>
                <span className="bq-num">Q{q.id}</span>
                <span className="bq-icon">{isCorrect ? "✅" : "❌"}</span>
                <span className="bq-cat">{q.subject} • {q.category}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Suggestions Section */}
      <div className="suggestions-section">
        <h3>
          {analysis.band === "exceeds" && "🚀 Ready for Advanced Challenges!"}
          {analysis.band === "meets" && "⬆️ Level Up — Try Harder Problems!"}
          {analysis.band === "below" && "📚 Let's Strengthen These Skills"}
        </h3>

        {analysis.band === "exceeds" && (
          <div className="suggestion-block cogat-block">
            <div className="sb-title">🏆 CogAT & Gifted Resources</div>
            <p>You're excelling! Here are resources to challenge you further:</p>
            <div className="resource-list">
              {COGAT_RESOURCES.map((r, i) => (
                <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-link cogat-link">
                  <span>🧠</span> {r.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {(analysis.band === "meets" || analysis.band === "exceeds") && (
          <div className="suggestion-block">
            <div className="sb-title">📈 Practice to Excel Further</div>
            <div className="resource-cols">
              <div>
                <div className="rc-header">📐 Math</div>
                {PRACTICE_LINKS.Math.map((r, i) => (
                  <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-link">
                    🔗 {r.title}
                  </a>
                ))}
              </div>
              <div>
                <div className="rc-header">📖 Reading</div>
                {PRACTICE_LINKS.Reading.map((r, i) => (
                  <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-link">
                    🔗 {r.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {analysis.band === "below" && analysis.missed.length > 0 && (
          <div className="suggestion-block">
            <div className="sb-title">🎬 YouTube Videos to Help You</div>
            {analysis.resources.length > 0 ? (
              <div className="resource-list">
                {analysis.resources.slice(0, 8).map((r, i) => (
                  <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-link yt-link">
                    ▶️ [{r.subject} • {r.category}] {r.title}
                  </a>
                ))}
              </div>
            ) : (
              <p>Keep practicing with Khan Academy and your teacher's materials!</p>
            )}
            <div className="suggestion-block" style={{ marginTop: "1rem" }}>
              <div className="sb-title">📚 Practice Sites</div>
              <div className="resource-cols">
                <div>
                  {PRACTICE_LINKS.Math.slice(0, 2).map((r, i) => (
                    <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-link">🔗 {r.title}</a>
                  ))}
                </div>
                <div>
                  {PRACTICE_LINKS.Reading.slice(0, 2).map((r, i) => (
                    <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-link">🔗 {r.title}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="result-actions">
        {canRetake && (
          <button className="retake-btn" onClick={onRetake}>
            🔄 Retake Test ({1 - retakeCount} attempt left)
          </button>
        )}
        {!canRetake && (
          <div className="retake-used">✓ You've used your retake. Come back tomorrow!</div>
        )}
        <button className="new-student-btn" onClick={onReset}>
          👋 New Student
        </button>
      </div>
    </div>
  );
}
