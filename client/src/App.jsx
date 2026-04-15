import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: null, title: '', author: '' });
  const [isEdit, setIsEdit] = useState(false);
  const API_URL = 'http://localhost:3000/books';

  const fetchBooks = async () => {
    const res = await axios.get(API_URL);
    setBooks(res.data);
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.author) return alert("Isi semua kolom!");
    if (isEdit) {
      await axios.put(`${API_URL}/${form.id}`, form);
    } else {
      await axios.post(API_URL, form);
    }
    resetForm();
    fetchBooks();
  };

  const deleteBook = async (id) => {
    if (window.confirm("Yakin ingin menghapus buku ini?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchBooks();
    }
  };

  const handleEdit = (book) => {
    setForm(book);
    setIsEdit(true);
  };

  const resetForm = () => {
    setForm({ id: null, title: '', author: '' });
    setIsEdit(false);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manajemen Buku (React + Express)</h2>
      <div className="card shadow-sm mb-4 p-3">
        <h5>{isEdit ? 'Edit Buku' : 'Tambah Buku Baru'}</h5>
        <div className="row g-3">
          <div className="col-md-5">
            <input type="text" className="form-control" placeholder="Judul" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Penulis" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
          </div>
          <div className="col-md-3">
            <button className={`btn w-100 ${isEdit ? 'btn-success' : 'btn-primary'}`} onClick={handleSubmit}>{isEdit ? 'Update' : 'Simpan'}</button>
            {isEdit && <button className="btn btn-secondary w-100 mt-2" onClick={resetForm}>Batal</button>}
          </div>
        </div>
      </div>
      <table className="table table-bordered bg-white">
        <thead className="table-dark">
          <tr><th>No</th><th>Judul</th><th>Penulis</th><th className="text-center">Aksi</th></tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={book.id}>
              <td>{index + 1}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td className="text-center">
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(book)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteBook(book.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;