import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 8080;

const uploadsDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const base = path
      .basename(file.originalname || 'image', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40);
    cb(null, `${Date.now()}-${base}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpeg|png|webp|gif)$/i.test(file.mimetype)) return cb(null, true);
    cb(new Error('Only image files are allowed'));
  }
});

const app = express();
app.use(express.json());
app.use(express.static(__dirname));
app.use('/uploads', express.static(uploadsDir));

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const relPath = `uploads/${req.file.filename}`;
  res.json({
    id: `img-${Date.now()}`,
    name: req.file.filename,
    path: relPath,
    url: `/${relPath}`,
    folder: 'uploads',
    sizeKB: Math.round(req.file.size / 1024),
    uploadedAt: new Date().toISOString()
  });
});

app.delete('/api/uploads/:filename', (req, res) => {
  const safeName = path.basename(req.params.filename || '');
  const target = path.join(uploadsDir, safeName);
  if (!target.startsWith(uploadsDir + path.sep)) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  fs.unlink(target, (err) => {
    if (err && err.code !== 'ENOENT') {
      return res.status(500).json({ error: 'Failed to delete file' });
    }
    res.json({ ok: true, deleted: safeName });
  });
});

app.listen(PORT, () => {
  console.log(`Halaal Construction server running at http://localhost:${PORT}`);
});