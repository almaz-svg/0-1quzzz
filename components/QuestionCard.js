import { useState, useEffect } from 'react';

export default function QuestionCard({ questionData, onNext }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setHasAnswered(false);
  }, [questionData]);

  const handleOptionClick = (option) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    setHasAnswered(true);
  };

  const handleNextClick = () => {
    const isCorrect = selectedOption === questionData.correct;
    onNext(isCorrect);
  };

  return (
    <div>
      <h2 className="question-text">{questionData.question}</h2>
      
      <div className="options-grid">
        {questionData.options.map((option, idx) => {
          let className = 'option-btn';
          
          if (hasAnswered) {
            if (option === questionData.correct) {
              className += ' correct';
            } else if (option === selectedOption) {
              className += ' wrong';
            }
          } else {
            if (option === selectedOption) {
              className += ' selected';
            }
          }

          return (
            <button
              key={idx}
              className={className}
              onClick={() => handleOptionClick(option)}
              disabled={hasAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div className={`feedback ${selectedOption === questionData.correct ? 'success' : 'error'}`}>
          {selectedOption === questionData.correct ? (
            <p>✅ Правильно!</p>
          ) : (
            <p>❌ Неправильно. Правильный ответ: <b>{questionData.correct}</b></p>
          )}
        </div>
      )}

      {hasAnswered && (
        <button className="btn" style={{ width: '100%' }} onClick={handleNextClick}>
          Далее
        </button>
      )}
    </div>
  );
}
