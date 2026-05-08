import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function EditData() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Cookies");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("dataArtikel")) || [];
    const item = data.find(d => d.id === Number(id));

    if (item) {
      setTitle(item.title);
      setCategory(item.category);
    } else {
      alert("Data tidak ditemukan!");
      navigate("/admin");
    }
  }, [id, navigate]);

  const handleUpdate = () => {
    if (!title || !category) {
      alert("Semua field harus diisi!");
      return;
    }

    const data = JSON.parse(localStorage.getItem("dataArtikel")) || [];

    const updated = data.map(d =>
      d.id === Number(id)
        ? { ...d, title, category }
        : d
    );

    localStorage.setItem("dataArtikel", JSON.stringify(updated));

    navigate("/admin");
  };

  return (
    <div className="form-page">
      <h1>Edit Data</h1>

      {/* INPUT JUDUL */}
      <input
        type="text"
        placeholder="Judul Artikel"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DROPDOWN KATEGORI */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Cookies">Cookies</option>
        <option value="Ice">Ice</option>
        <option value="Pudding">Pudding</option>
        <option value="Cake">Cake</option>
        <option value="Drink">Drink</option>
      </select>

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default EditData;