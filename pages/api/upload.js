import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const dataDir = path.join(process.cwd(), 'data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir);
      }
      
      const files = fs.readdirSync(dataDir).filter(file => file.startsWith('spz-') && file.endsWith('.json'));
      let nextId = 1;
      if (files.length > 0) {
        const ids = files.map(f => parseInt(f.replace('spz-', '').replace('.json', ''))).filter(n => !isNaN(n));
        if (ids.length > 0) {
          nextId = Math.max(...ids) + 1;
        }
      }
      
      const fileName = `spz-${nextId}.json`;
      const filePath = path.join(dataDir, fileName);
      
      fs.writeFileSync(filePath, JSON.stringify(req.body, null, 2));
      
      res.status(200).json({ success: true, id: `spz-${nextId}` });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to save file' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
