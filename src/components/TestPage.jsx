import { useState } from "react";
import { QUESTIONS } from "../data/questions";
import Whiteboard from "./Whiteboard";

export default function TestPage({ studentInfo, onComplete }) {
  const questions = QUESTIONS[studentInfo.grade];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [showWB, setShowWB] = useState(true);

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;
  const isLast = current === questions.length - 1;

  const handleSelect = (opt) => {
    if (confirmed) return;
    setSelected(opt);
  };

  const handleConfirm = () => {
    if (!selected) return;
    setAnswers((prev) => ({ ...prev, [q.id]: selected }));
    setConfirmed(true);
  };

  const handleNext = () => {
    if (isLast) {
      const finalAnswers = { ...answers };
      if (selected && !finalAnswers[q.id]) finalAnswers[q.id] = selected;
      onComplete(finalAnswers, questions);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const subjectIcon = q.subject === "Math" ? "📐" : "📖";
  const subjectColor = q.subject === "Math" ? "#3b82f6" : "#8b5cf6";

  return (
    <div className="test-page">
      {/* Header */}
      <div className="test-header">
        <div className="student-badge">
          <span>👤 {studentInfo.name}</span>
          <span className="grade-badge">Grade {studentInfo.grade}</span>
        </div>
        <div className="progress-section">
          <span className="q-counter">Question {current + 1} of {questions.length}</span>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button
          className="wb-toggle-btn"
          onClick={() => setShowWB((v) => !v)}
          title="Toggle Whiteboard"
        >
          {showWB ? "🙈 Hide Board" : "✏️ Show Board"}
        </button>
      </div>

      {/* Main */}
      <div className={`test-main ${showWB ? "with-wb" : "solo"}`}>
        {/* Question Panel */}
        <div className="question-panel">
          <div className="q-subject-tag" style={{ background: subjectColor }}>
            {subjectIcon} {q.subject} — {q.category}
          </div>

          <div className="q-text">{q.question}</div>

          <div className="options-grid">
            {q.options.map((opt, i) => {
              let cls = "option-btn";
              if (confirmed) {
                if (opt === q.answer) cls += " correct";
                else if (opt === selected && selected !== q.answer) cls += " wrong";
              } else if (opt === selected) {
                cls += " selected";
              }
              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => handleSelect(opt)}
                  disabled={confirmed}
                >
                  <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {confirmed && (
            <div className={`feedback-box ${selected === q.answer ? "fb-correct" : "fb-wrong"}`}>
              {selected === q.answer
                ? "🎉 Great job! That's correct!"
                : `🤔 Not quite! The answer is: ${q.answer}`}
            </div>
          )}

          <div className="q-actions">
            {!confirmed ? (
              <button
                className="confirm-btn"
                onClick={handleConfirm}
                disabled={!selected}
              >
                Check Answer ✓
              </button>
            ) : (
              <button className="next-btn" onClick={handleNext}>
                {isLast ? "See My Results! 🎯" : "Next Question →"}
              </button>
            )}
          </div>

          {/* Question dots */}
          <div className="q-dots">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`q-dot ${i === current ? "current" : i < current ? "done" : ""}`}
              />
            ))}
          </div>
        </div>

        {/* Whiteboard */}
        {showWB && <Whiteboard />}
      </div>
    </div>
  );
}
