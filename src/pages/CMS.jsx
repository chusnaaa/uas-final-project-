import { useEffect, useState } from "react";

function CMS() {
const [title, setTitle] = useState("");
const [content, setContent] = useState("");
const [articles, setArticles] = useState([]);
const [editId, setEditId] = useState(null);
const [successMsg, setSuccessMsg] = useState(false);

  const loadArticles = () => {
    fetch("http://localhost:5001/api/articles")
      .then((res) => res.json())
      .then((result) => {
        setArticles(result.data);
      });
  };

  useEffect(() => {
    loadArticles();
  }, []);


  const handleSave = async () => {
    if (title.trim() === "" || content.trim() === "") {
      alert("Isi dulu!");
      return;
    }

    const url = editId
      ? `http://localhost:5001/api/articles/${editId}`
      : "http://localhost:5001/api/articles";

    const method = editId ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
        author: "Lailatul Chusna",
      }),
    });

    const result = await response.json();

    if (result.success) {
      setSuccessMsg(true);

      setTimeout(() => {
        setSuccessMsg(false);
      }, 2000);

      setTitle("");
      setContent("");
      setEditId(null);

      loadArticles();
    }
  };

  const handleDelete = async (id) => {
    const yakin = window.confirm("Yakin mau hapus?");

    if (!yakin) return;

    const response = await fetch(
      `http://localhost:5001/api/articles/${id}`,
      {
        method: "DELETE",
      }
    );

    const result = await response.json();

    if (result.success) {
      loadArticles();
    }
  };

  return (
    <>

      <div className="container">
        <h1>📖 Artikel</h1>

        <div className="form-section">
          <div className="form-article">
            <label>Judul Artikel</label>

            <input
              type="text"
              placeholder="Masukkan judul..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-article">
            <label>Isi Artikel</label>

            <textarea
              placeholder="Tulis isi artikel..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <button id="save-btn" onClick={handleSave}>
            {editId ? "Update Artikel" : "Simpan Artikel"}
          </button>

          {editId && (
            <button
              id="cancel-btn"
              onClick={() => {
                setTitle("");
                setContent("");
                setEditId(null);
              }}
            >
              Batal Edit
            </button>
          )}

          {successMsg && (
            <div id="success-msg">
              ✅ Artikel berhasil disimpan!
            </div>
          )}
        </div>

        <hr />

        <h2>📚 Daftar Artikel</h2>

        <div id="list-article">
          {articles.map((article) => (
            <div key={article.id} className="card">
              <h3>{article.title}</h3>

              <p>{article.content}</p>

              <small>Penulis: {article.author}</small>

              <br />
              <br />

              <button
                className="edit-btn"
                onClick={() => {
                  setTitle(article.title);
                  setContent(article.content);
                  setEditId(article.id);

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
              >
                ✏️ Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(article.id)}
              >
                🗑 Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CMS;