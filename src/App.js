import React, { useState, useEffect } from "react";
import "./App.css";

const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Transfer Machine Language",
      "Hyperlink Text Machine Learning",
      "Home Tool Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: "CSS",
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    options: ["<js>", "<scripting>", "<script>", "<javascript>"],
    answer: "<script>",
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: "Facebook",
  },
  {
    question: "What is the default port for React development server?",
    options: ["3000", "8000", "8080", "5000"],
    answer: "3000",
  },
];

function App() {
  const [name, setName] = useState("");
  const [start, setStart] = useState(false);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("leaderboard")) || [];
    setLeaderboard(stored);
  }, []);

  const handleAnswer = (option) => {
    if (option === quizData[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < quizData.length) {
      setCurrent(next);
    } else {
      setShowScore(true);
      const newEntry = { name, score: score + (option === quizData[current].answer ? 1 : 0) };
      const updated = [...leaderboard, newEntry].sort((a, b) => b.score - a.score);
      localStorage.setItem("leaderboard", JSON.stringify(updated));
      setLeaderboard(updated);
    }
  };

  const resetQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowScore(false);
  };

  if (!start) {
    return (
      <div className="welcome-container">
        <h1 className="title">🎯 Quiz Challenge</h1>
        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="name-input"
        />
        <button
          className="start-btn"
          onClick={() => name.trim() && setStart(true)}
        >
          Start Quiz 🚀
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      {!showScore ? (
        <div className="quiz-container">
          <h2 className="question">
            Q{current + 1}. {quizData[current].question}
          </h2>
          <div className="options">
            {quizData[current].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="option-btn"
              >
                {option}
              </button>
            ))}
          </div>
          <p className="progress">
            {current + 1} / {quizData.length}
          </p>
        </div>
      ) : (
        <div className="score-section">
          <h2>✅ {name}, you scored {score}/{quizData.length}</h2>
          <button className="restart-btn" onClick={resetQuiz}>
            Try Again 🔁
          </button>

          <h3>🏆 Leaderboard</h3>
          <ul className="leaderboard">
            {leaderboard.map((entry, index) => (
              <li key={index}>
                {index + 1}. {entry.name} — {entry.score}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
