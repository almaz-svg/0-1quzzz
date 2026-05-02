import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method === 'GET') {
    const dataDir = path.join(process.cwd(), 'data');
    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir);
      }
      const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json'));
      const quizzes = files.map(file => file.replace('.json', ''));
      res.status(200).json({ quizzes });
    } catch (error) {
      res.status(500).json({ error: 'Failed to read quizzes' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
