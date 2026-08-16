# Notes App — Cloud Deployment

Aplikasi catatan (notes) sederhana dengan backend Express + MySQL dan frontend vanilla HTML/JS, dikerjakan untuk tugas Praktikum Teknologi Cloud Computing.

**Mahasiswa:** Muhammad Ruhul Jadid — 123230046

## Fitur

- Create, Read, Update, Delete (CRUD) catatan
- REST API: `GET /notes`, `GET /notes/:id`, `POST /notes`, `PUT /notes/:id`, `DELETE /notes/:id`
- Frontend statis disajikan langsung dari backend Express (`express.static`)

## Struktur

```
backend/
├── server.js   # Express server + REST API
├── db.js       # Koneksi MySQL
└── package.json
frontend/
├── index.html
└── script.js
```

## Tech Stack

Node.js · Express · MySQL · HTML/CSS/JavaScript (vanilla)

## Menjalankan Project

```bash
cd backend
npm install
node server.js
```

Buka `http://localhost:3000` di browser.
