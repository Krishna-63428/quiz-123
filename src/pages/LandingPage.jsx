import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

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
        <button className="btn-primary" onClick={() => navigate("/create")}>
          Create a Game
        </button>
      </div>
    </div>
  );
}
