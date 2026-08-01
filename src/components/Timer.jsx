import { useEffect, useState } from "react";

export default function Timer({ onTimeUp, isPaused, questionTime }) {
  const [timeLeft, setTimeLeft] = useState(questionTime);

  useEffect(() => {
    setTimeLeft(questionTime);
  }, [questionTime]);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, onTimeUp, questionTime]);

  const percentage = (timeLeft / questionTime) * 100;
  const isUrgent = timeLeft <= 10;

  return (
    <div className={`timer ${isUrgent ? "urgent" : ""}`}>
      <div className="timer-bar">
        <div
          className="timer-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="timer-text">{timeLeft}s</span>
    </div>
  );
}
