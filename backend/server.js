const express = require('express');
const cors = require('cors');
const db = require('./db');
const path = require('path'); // 1. Tambahkan modul path ini

const app = express();
const PORT = 3000;

// app.use(cors());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// 2. Tambahkan baris ini untuk memberitahu server letak folder frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// GET - Lihat semua catatan
app.get('/notes', (req, res) => {
  db.query('SELECT * FROM notes ORDER BY tanggal_dibuat DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET - Lihat satu catatan
app.get('/notes/:id', (req, res) => {
  db.query('SELECT * FROM notes WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
    res.json(results[0]);
  });
});

// POST - Tambah catatan
app.post('/notes', (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) return res.status(400).json({ message: 'Judul dan isi wajib diisi' });
  
  db.query('INSERT INTO notes (judul, isi) VALUES (?, ?)', [judul, isi], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Catatan berhasil ditambahkan', id: results.insertId });
  });
});

// PUT - Edit catatan
app.put('/notes/:id', (req, res) => {
  const { judul, isi } = req.body;
  db.query('UPDATE notes SET judul = ?, isi = ? WHERE id = ?',
    [judul, isi, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Catatan berhasil diperbarui' });
    }
  );
});

// DELETE - Hapus catatan
app.delete('/notes/:id', (req, res) => {
  db.query('DELETE FROM notes WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Catatan berhasil dihapus' });
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
