import fs from 'fs';
import path from 'path';
import Head from 'next/head';
import Quiz from '../../components/Quiz';

export default function QuizPage({ quizId, quizData, error }) {
  if (error) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Квиз не найден!</h2>
          <p>Проверьте ссылку или вернитесь на главную страницу.</p>
          <br/>
          <a href="/" className="btn">На главную</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Head>
        <title>Квиз: {quizId}</title>
      </Head>
      <Quiz quizId={quizId} initialData={quizData} />
    </div>
  );
}

export async function getServerSideProps({ params }) {
  const { id } = params;
  try {
    const filePath = path.join(process.cwd(), 'data', `${id}.json`);
    
    if (!fs.existsSync(filePath)) {
      return { props: { error: true } };
    }
    
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const quizData = JSON.parse(fileContent);

    return {
      props: {
        quizId: id,
        quizData
      }
    };
  } catch (error) {
    return { props: { error: true } };
  }
}
