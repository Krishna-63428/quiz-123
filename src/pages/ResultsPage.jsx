import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { leaderboard } from "../data/leaderboard";

export default function ResultsPage() {
  const {
    gameName,
    score,
    correctAnswers,
    totalQuestions,
    quizFinished,
    resetQuiz,
  } = useQuiz();
  const navigate = useNavigate();

  useEffect(() => {
    if (!quizFinished) {
      navigate("/");
    }
  }, [quizFinished, navigate]);

  const handlePlayAgain = () => {
    resetQuiz();
    navigate("/");
  };

  if (!quizFinished) return null;

  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  return (
    <div className="results-page">
      <div className="results-content">
        <div className="results-crown">
          {percentage >= 80 ? "" : percentage >= 50 ? "" : ""}
        </div>
        <h1 className="results-title">
          {percentage >= 80 ? "Outstanding!" : percentage >= 50 ? "Not bad!" : "Keep going!"}
        </h1>
        <p className="game-name-display">{gameName}</p>

        <div className="your-score">
          Your Score: <strong>{score}</strong> — {correctAnswers}/{totalQuestions} correct
        </div>

        <div className="leaderboard">
          <h2 className="leaderboard-title">Leaderboard</h2>
          <div className="leaderboard-header">
            <span className="lb-rank">#</span>
            <span className="lb-name">Player</span>
            <span className="lb-score">Score</span>
          </div>
          {leaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`leaderboard-row ${entry.rank === 1 ? "gold" : ""} ${entry.rank === 2 ? "silver" : ""} ${entry.rank === 3 ? "bronze" : ""}`}
            >
              <span className="lb-rank">
                {entry.rank === 1 ? "" : entry.rank === 2 ? "" : entry.rank === 3 ? "" : entry.rank}
              </span>
              <span className="lb-name">{entry.name}</span>
              <span className="lb-score">{entry.score.toLocaleString()}</span>
            </div>
          ))}
        </div>

        <div className="stats">
          <div className="stat">
            <span className="stat-value">{correctAnswers}</span>
            <span className="stat-label">Correct</span>
          </div>
          <div className="stat">
            <span className="stat-value">{totalQuestions - correctAnswers}</span>
            <span className="stat-label">Wrong</span>
          </div>
          <div className="stat">
            <span className="stat-value">{totalQuestions}</span>
            <span className="stat-label">Total</span>
          </div>
        </div>
        <button className="btn-secondary" onClick={handlePlayAgain}>
          ← Play Again
        </button>
      </div>
    </div>
  );
}
