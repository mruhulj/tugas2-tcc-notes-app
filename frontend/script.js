const API = 'http://34.123.48.212:3000';

async function loadNotes() {
  const res = await fetch(`${API}/notes`);
  const notes = await res.json();
  const container = document.getElementById('notes-list');

  if (notes.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:#a0aec0;">Belum ada catatan.</p>';
    return;
  }

  container.innerHTML = notes.map(note => `
    <div class="note-card">
      <h3>${note.judul}</h3>
      <p>${note.isi}</p>
      <div class="note-date">🕒 ${new Date(note.tanggal_dibuat).toLocaleString('id-ID')}</div>
      <div class="note-actions">
        <button class="btn-edit" onclick="editNote(${note.id}, '${note.judul.replace(/'/g,"\\'")}', '${note.isi.replace(/'/g,"\\'")}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteNote(${note.id})">🗑️ Hapus</button>
      </div>
    </div>
  `).join('');
}

async function submitNote() {
  const id = document.getElementById('edit-id').value;
  const judul = document.getElementById('judul').value.trim();
  const isi = document.getElementById('isi').value.trim();

  if (!judul || !isi) return alert('Judul dan isi tidak boleh kosong!');

  if (id) {
    await fetch(`${API}/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, isi })
    });
  } else {
    await fetch(`${API}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, isi })
    });
  }

  resetForm();
  loadNotes();
}

function editNote(id, judul, isi) {
  document.getElementById('edit-id').value = id;
  document.getElementById('judul').value = judul;
  document.getElementById('isi').value = isi;
  document.getElementById('form-title').textContent = 'Edit Catatan';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteNote(id) {
  if (!confirm('Yakin hapus catatan ini?')) return;
  await fetch(`${API}/notes/${id}`, { method: 'DELETE' });
  loadNotes();
}

function resetForm() {
  document.getElementById('edit-id').value = '';
  document.getElementById('judul').value = '';
  document.getElementById('isi').value = '';
  document.getElementById('form-title').textContent = 'Tambah Catatan';
}

loadNotes();
