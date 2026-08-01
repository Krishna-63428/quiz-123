const OPTION_COLORS = ["#c0392b", "#2c6fbb", "#d4a017", "#27ae60"];
const OPTION_KEYS = ["1", "2", "3", "4"];

export default function QuestionCard({
  question,
  selectedOption,
  showFeedback,
  isCorrect,
  onOptionSelect,
}) {
  return (
    <div className="question-card">
      <h2 className="question-text">{question.text}</h2>

      <div className="options-grid">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === option.id;
          const isCorrectOption = option.id === question.correctOptionId;
          const showCorrectHighlight = showFeedback && isCorrectOption;
          const showIncorrectHighlight = showFeedback && isSelected && !isCorrect;

          return (
            <button
              key={option.id}
              className={`option-btn ${
                showCorrectHighlight ? "correct" : ""
              } ${showIncorrectHighlight ? "incorrect" : ""}`}
              style={{ backgroundColor: OPTION_COLORS[index] }}
              onClick={() => onOptionSelect(option.id)}
              disabled={showFeedback}
            >
              <span className="option-key">{OPTION_KEYS[index]}</span>
              <span className="option-text">{option.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
