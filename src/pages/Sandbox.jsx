import { useState } from "react";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";

const MOCK_QUESTION = {
  id: "q1",
  text: "What is the capital of France?",
  options: [
    { id: "a", text: "London" },
    { id: "b", text: "Paris" },
    { id: "c", text: "Berlin" },
    { id: "d", text: "Madrid" },
  ],
  correctOptionId: "b",
};

const QUESTION_TIME = 30;

export default function Sandbox() {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [key, setKey] = useState(0);

  const handleTimeUp = () => {
    if (!showFeedback) {
      setIsCorrect(false);
      setShowFeedback(true);
    }
  };

  const handleOptionSelect = (optionId) => {
    if (showFeedback) return;
    setSelectedOption(optionId);
    const correct = optionId === MOCK_QUESTION.correctOptionId;
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const reset = () => {
    setSelectedOption(null);
    setShowFeedback(false);
    setIsCorrect(false);
    setKey((k) => k + 1);
  };

  return (
    <div className="quiz-play">
      <div className="quiz-header">
        <span className="game-name">Sandbox</span>
        <span className="progress">Test playground</span>
      </div>

      <Timer
        key={key}
        onTimeUp={handleTimeUp}
        isPaused={showFeedback}
        questionTime={QUESTION_TIME}
      />

      <QuestionCard
        question={MOCK_QUESTION}
        selectedOption={selectedOption}
        showFeedback={showFeedback}
        isCorrect={isCorrect}
        onOptionSelect={handleOptionSelect}
      />

      {showFeedback && (
        <div className={`feedback ${isCorrect ? "correct" : "incorrect"}`}>
          {isCorrect ? "Correct!" : "Incorrect!"}
        </div>
      )}

      <button className="btn-secondary" onClick={reset} style={{ marginTop: 24 }}>
        Reset
      </button>
    </div>
  );
}
