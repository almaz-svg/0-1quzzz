import { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import ResultScreen from './ResultScreen';

// Fisher-Yates shuffle
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Quiz({ quizId, initialData }) {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Initialize and shuffle questions on mount
  useEffect(() => {
    initQuiz();
  }, [quizId]);

  const initQuiz = () => {
    // 1. Shuffle questions
    let shuffledQuestions = shuffleArray(initialData);
    
    // 2. Shuffle options inside each question
    shuffledQuestions = shuffledQuestions.map(q => ({
      ...q,
      options: shuffleArray(q.options)
    }));
    
    setQuestions(shuffledQuestions);
    setCurrentIdx(0);
    setScore(0);
    setIsFinished(false);
  };

  const handleNext = (isCorrect) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (initialData && initialData.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Вопросы пока не добавлены!</h2>
        <p>Этот квиз находится в стадии разработки.</p>
        <br/>
        <a href="/" className="btn">На главную</a>
      </div>
    );
  }

  if (questions.length === 0) return <div>Подготовка квиза...</div>;

  if (isFinished) {
    return (
      <ResultScreen 
        score={score} 
        total={questions.length} 
        onRestart={initQuiz} 
      />
    );
  }

  return (
    <div className="card">
      <div className="progress-text">
        Вопрос {currentIdx + 1} из {questions.length}
      </div>
      <QuestionCard 
        questionData={questions[currentIdx]} 
        onNext={handleNext} 
      />
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button className="btn btn-secondary" onClick={initQuiz}>
          Перемешать и начать заново
        </button>
      </div>
    </div>
  );
}
