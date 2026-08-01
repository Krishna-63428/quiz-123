import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";

export default function HomePage() {
  const [gameName, setGameName] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [error, setError] = useState("");
  const { startQuiz } = useQuiz();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!gameName.trim()) {
      setError("Please enter a game name");
      return;
    }
    if (!playerName.trim()) {
      setError("Please enter your name");
      return;
    }
    startQuiz(gameName.trim(), playerName.trim());
    navigate("/play");
  };

  return (
    <div className="home-page">
      <div className="home-content">
        <div className="home-badge">Live Quiz</div>
        <h1 className="home-title">
          Think you know<br />the <span className="highlight">answers</span>?
        </h1>
        <p className="home-subtitle">
          Challenge yourself with timed questions. Pick fast for more points.
        </p>

        <form className="game-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="game-input"
            placeholder="Your name"
            value={playerName}
            onChange={(e) => {
              setPlayerName(e.target.value);
              setError("");
            }}
            autoFocus
          />
          <input
            type="text"
            className="game-input"
            placeholder="What's your game called?"
            value={gameName}
            onChange={(e) => {
              setGameName(e.target.value);
              setError("");
            }}
          />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn-primary">
            Start Quiz →
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/")}
          >
            ← Back
          </button>
        </form>
      </div>
    </div>
  );
}
