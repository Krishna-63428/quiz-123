import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";
import { useQuiz } from "../context/QuizContext";

const QUESTION_TIME = 30;

export default function QuizPlay() {
  const {
    gameName,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    answerQuestion,
    advanceQuestion,
    quizStarted,
    quizFinished,
  } = useQuiz();

  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!quizStarted) {
      navigate("/");
    }
  }, [quizStarted, navigate]);

  useEffect(() => {
    if (quizFinished) {
      navigate("/results");
    }
  }, [quizFinished, navigate]);

  const goToNextQuestion = () => {
    const hasMore = advanceQuestion();
    setSelectedOption(null);
    setShowFeedback(false);
    if (!hasMore) {
      navigate("/results");
    }
  };

  const handleTimeUp = () => {
    if (!showFeedback) {
      setIsCorrect(false);
      setShowFeedback(true);
      setTimeout(goToNextQuestion, 2000);
    }
  };

  const handleOptionSelect = (optionId) => {
    if (showFeedback) return;
    setSelectedOption(optionId);
    const correct = answerQuestion(optionId);
    setIsCorrect(correct);
    setShowFeedback(true);
    setTimeout(goToNextQuestion, 2000);
  };

  if (!quizStarted || !currentQuestion) return null;

  return (
    <div className="quiz-play">
      <div className="quiz-header">
        <span className="game-name">{gameName}</span>
        <span className="progress">
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </span>
      </div>

      <Timer
        key={currentQuestionIndex}
        onTimeUp={handleTimeUp}
        isPaused={showFeedback}
        questionTime={QUESTION_TIME}
      />

      <QuestionCard
        question={currentQuestion}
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
    </div>
  );
}
