import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const loadQuizzes = async () => {
    try {
      const res = await fetch('/api/quizzes');
      const data = await res.json();
      setQuizzes(data.quizzes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploading(true);
      const text = await file.text();
      const json = JSON.parse(text);

      if (!Array.isArray(json) || !json[0].question) {
        alert('Неверный формат JSON файла!');
        return;
      }

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(json)
      });

      if (res.ok) {
        alert('Файл успешно загружен!');
        loadQuizzes();
      } else {
        alert('Ошибка при загрузке');
      }
    } catch (err) {
      alert('Ошибка: ' + err.message);
    } finally {
      setUploading(false);
      e.target.value = null;
    }
  };

  return (
    <div className="container">
      <Head>
        <title>Быстрый веб-квиз</title>
        <meta name="description" content="Платформа для прохождения квизов" />
      </Head>

      <main>
        <h1 className="title">Доступные квизы</h1>
        
        <div className="card">
          <h2>Для администратора: загрузка вопросов</h2>
          <p className="progress-text">Загрузите JSON файл с массивом вопросов (формат как в задании).</p>
          <div className="file-input-wrapper">
            <input 
              type="file" 
              accept=".json" 
              onChange={handleFileUpload}
              disabled={uploading}
              className="file-input"
              id="file-upload"
            />
          </div>
          {uploading && <p>Загрузка...</p>}
        </div>

        <div className="card">
          <h2>Список тестов</h2>
          {loading ? (
            <p>Загрузка списка...</p>
          ) : quizzes.length === 0 ? (
            <p>Нет доступных квизов. Загрузите первый файл!</p>
          ) : (
            <div className="quiz-list">
              {quizzes.map(q => (
                <Link href={`/quiz/${q}`} key={q} className="quiz-link">
                  Тест: {q}
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
