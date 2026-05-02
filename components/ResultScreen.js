export default function ResultScreen({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100);
  
  return (
    <div className="card results">
      <h2>Результаты теста</h2>
      
      <div className="score">
        {score} / {total}
      </div>
      
      <div className="score-text">
        Вы ответили правильно на {percentage}% вопросов
      </div>
      
      <button className="btn" onClick={onRestart}>
        Начать заново
      </button>
      
      <div style={{ marginTop: '1rem' }}>
        <a href="/" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
          Вернуться к списку тестов
        </a>
      </div>
    </div>
  );
}
