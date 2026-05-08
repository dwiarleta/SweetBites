import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

function AddData() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Cookies");

  const handleSubmit = async () => {
    if (!title || !category) {
      alert("Semua field harus diisi!");
      return;
    }

    try {
      const newData = {
        title,
        category,
        bahan: [],
        video: "",
        time: "5 min",
        level: "Mudah",
        image: "/placeholder.svg",
      };

      await addDoc(collection(db, "desserts"), newData);

      alert("Dessert berhasil ditambahkan!");

      setTitle("");
      setCategory("Cookies");

      navigate("/admin");

    } catch (err) {
      console.error(err);
      alert("Gagal menambahkan dessert");
    }
  };

  return (
    <div className="form-page">
      <h1>Tambah Data</h1>

      {/* INPUT JUDUL */}
      <input
        type="text"
        placeholder="Judul Dessert"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DROPDOWN */}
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

      <button onClick={handleSubmit}>
        Simpan
      </button>
    </div>
  );
}

export default AddData;