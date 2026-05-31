import { useState } from "react";
import SetupPage from "./components/SetupPage";
import TestPage from "./components/TestPage";
import ResultsPage from "./components/ResultsPage";
import "./App.css";

const PAGES = { SETUP: "setup", TEST: "test", RESULTS: "results" };

export default function App() {
  const [page, setPage] = useState(PAGES.SETUP);
  const [studentInfo, setStudentInfo] = useState(null);
  const [answers, setAnswers] = useState({});
  const [questions, setQuestions] = useState([]);
  const [retakeCount, setRetakeCount] = useState(0);

  const handleStart = (info) => {
    setStudentInfo(info);
    setAnswers({});
    setPage(PAGES.TEST);
  };

  const handleComplete = (finalAnswers, qs) => {
    setAnswers(finalAnswers);
    setQuestions(qs);
    setPage(PAGES.RESULTS);
  };

  const handleRetake = () => {
    if (retakeCount >= 1) return;
    setRetakeCount((c) => c + 1);
    setAnswers({});
    setPage(PAGES.TEST);
  };

  const handleReset = () => {
    setStudentInfo(null);
    setAnswers({});
    setQuestions([]);
    setRetakeCount(0);
    setPage(PAGES.SETUP);
  };

  return (
    <div className="app-root">
      {page === PAGES.SETUP && <SetupPage onStart={handleStart} />}
      {page === PAGES.TEST && studentInfo && (
        <TestPage
          studentInfo={studentInfo}
          onComplete={handleComplete}
        />
      )}
      {page === PAGES.RESULTS && (
        <ResultsPage
          studentInfo={studentInfo}
          answers={answers}
          questions={questions}
          retakeCount={retakeCount}
          onRetake={handleRetake}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
