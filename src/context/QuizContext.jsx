import { createContext, useContext, useState } from "react";
import { sampleQuiz } from "../data/sampleQuiz";

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [gameName, setGameName] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions = sampleQuiz.questions;
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const startQuiz = (name, player) => {
    setGameName(name);
    setPlayerName(player);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setQuizStarted(true);
    setQuizFinished(false);
  };

  const answerQuestion = (selectedOptionId) => {
    const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
    }
    return isCorrect;
  };

  const advanceQuestion = () => {
    if (currentQuestionIndex + 1 >= totalQuestions) {
      setQuizFinished(true);
      return false;
    }
    setCurrentQuestionIndex((prev) => prev + 1);
    return true;
  };

  const resetQuiz = () => {
    setGameName("");
    setPlayerName("");
    setCurrentQuestionIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setQuizStarted(false);
    setQuizFinished(false);
  };

  return (
    <QuizContext.Provider
      value={{
        gameName,
        playerName,
        currentQuestion,
        currentQuestionIndex,
        totalQuestions,
        score,
        correctAnswers,
        quizStarted,
        quizFinished,
        startQuiz,
        answerQuestion,
        advanceQuestion,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
}
