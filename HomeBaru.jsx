import "./Home.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import dessertsData from "./dessertsData";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 Ambil kategori dari URL (?category=Cake)
  const categoryFromURL =
    new URLSearchParams(location.search).get("category") || "Semua";

  // 🔥 State untuk search input
  const [search, setSearch] = useState("");

  // 🔥 State popup login
  const [showPopup, setShowPopup] = useState(false);

  // 🔥 State data dari Firestore
  const [firestoreDesserts, setFirestoreDesserts] = useState([]);

  // 🔥 Cek apakah user login (dari localStorage)
  const isLogin = localStorage.getItem("user");

  // =========================================================
  // 🔥 FETCH DATA DARI FIRESTORE
  // =========================================================
  useEffect(() => {
    const fetchDesserts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "desserts"));

        if (!snapshot.empty) {
          const data = snapshot.docs.map((d) => {
            const item = d.data();

            // Cari padanan di dessertsData berdasarkan nama
            // agar item lama pakai slug yang benar (lava-cake, red-velvet, dll)
            const firestoreTitle = (item.title || item.name || "").toLowerCase().trim();
            const matched = dessertsData.find(
              (local) => local.name.toLowerCase().trim() === firestoreTitle
            );

            // Kalau ada padanan → pakai slug dari dessertsData
            // Kalau tidak ada (data baru dari admin) → pakai Firestore doc ID
            const itemId = matched ? matched.id : d.id;

            return {
              id: itemId,
              name: item.title || item.name,
              img: item.image || item.img || (matched ? matched.img : "/placeholder.svg"),
              category: item.category || (matched ? matched.category : ""),
              // Kalau ada padanan di dessertsData, selalu pakai time & level dari sana
              // karena dessertsData adalah sumber yang sudah diupdate
              time: matched ? matched.time : (item.time || "10 min"),
              level: matched ? matched.level : (item.level || "Mudah"),
            };
          });

          setFirestoreDesserts(data);
        }
      } catch (err) {
        console.error("Gagal fetch desserts di Home:", err);
      }
    };

    fetchDesserts();
  }, []);

  // =========================================================
  // 🔥 PILIH DATA: FIRESTORE ATAU DATA LOCAL
  // =========================================================
  const desserts =
    firestoreDesserts.length > 0 ? firestoreDesserts : dessertsData;

  // ========================
// BATASI DATA 
// ========================
let limitedDesserts = desserts;

if (!isLogin) {
  const cake = desserts.filter((i) => i.category === "Cake").slice(0, 5);
  const cookies = desserts.filter((i) => i.category === "Cookies").slice(0, 5);
  const pudding = desserts.filter((i) => i.category === "Pudding").slice(0, 2);

  limitedDesserts = [...cake, ...cookies, ...pudding];
}

// ========================
// FILTER (SEARCH + CATEGORY)
// ========================
let filteredDesserts = limitedDesserts.filter((item) => {
  const matchCategory =
    categoryFromURL === "Semua" || item.category === categoryFromURL;

  const matchSearch = item.name
    .toLowerCase()
    .includes(search.toLowerCase());

  return matchCategory && matchSearch;
});

  // =========================================================
  // 🔥 BATASAN USER BELUM LOGIN
  // =========================================================
  if (!isLogin) {
    const cake = filteredDesserts
      .filter((i) => i.category === "Cake")
      .slice(0, 5);

    const cookies = filteredDesserts
      .filter((i) => i.category === "Cookies")
      .slice(0, 5);

    const pudding = filteredDesserts
      .filter((i) => i.category === "Pudding")
      .slice(0, 2);

    filteredDesserts = [...cake, ...cookies, ...pudding];
  }

  // =========================================================
  // 🔥 POPUP LOGIN SAAT AKSES KATEGORI TANPA LOGIN
  // =========================================================
  useEffect(() => {
    if (!isLogin && categoryFromURL !== "Semua") {
      setShowPopup(true);
    }
  }, [categoryFromURL, isLogin]);

  // =========================================================
  // 🔥 SMOOTH SCROLL REVEAL ANIMATION
  // =========================================================
  useEffect(() => {
    const cards = document.querySelectorAll(".home .card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filteredDesserts]);

  // =========================================================
  // 🔥 HANDLE ERROR GAMBAR
  // =========================================================
  const handleImgError = (e) => {
    e.currentTarget.src = "/placeholder.svg";
    e.currentTarget.classList.add("img-fallback");
  };

  // =========================================================
  // 🔥 RENDER UI
  // =========================================================
  return (
    <div className={`home ${categoryFromURL.toLowerCase()}`}>

      {/* ================= HERO ================= */}
      <section
        className="hero"
        style={{ backgroundImage: `url("/logohome.png")` }}
      >
        <div className="hero-content">
          <span className="hero-badge">✨ Resep Dessert Pilihan</span>
          <h1>Langkah Mudah Buat Dessert Favoritemu</h1>

          {/* 🔍 SEARCH INPUT */}
          <input
            type="text"
            placeholder="🔍 Cari dessert..."
            className="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* 🔒 INFO JIKA BELUM LOGIN */}
          {!isLogin && (
            <p className="login-text">
              Login untuk melihat semua menu 🍰
            </p>
          )}
        </div>
      </section>

      {/* ================= LIST DESSERT ================= */}
      <section className="dessert-section">
        <div className="grid">
          {filteredDesserts.length > 0 ? (
            filteredDesserts.map((item) => (
              <div className="card" key={item.id}>

                {/* 🔥 GAMBAR */}
                <div className="card-img-wrapper">
                  <span className="card-tag">{item.category}</span>
                  <img
                    src={item.img}
                    alt={item.name}
                    onError={handleImgError}
                  />
                </div>

                {/* 🔥 ISI CARD */}
                <div className="card-body">
                  <h3>{item.name}</h3>

                  {/* 🔥 INFO */}
                  <div className="info">
                    <span className="time">⏱ {item.time}</span>
                    <span
                      className={`level ${(item.level || "").toLowerCase()}`}
                    >
                      {item.level}
                    </span>
                  </div>

                  {/* 🔥 TOMBOL KE DETAIL */}
                  <button
                    onClick={() => {
                      console.log("Klik ID:", item.id);
                      navigate(`/detail/${item.id}`);
                    }}
                  >
                    Lihat Tutorial
                  </button>
                </div>
              </div>
            ))
          ) : (
            <h2 style={{ textAlign: "center", width: "100%" }}>
              Dessert tidak ditemukan 😢
            </h2>
          )}
        </div>
      </section>

      {/* ================= POPUP LOGIN ================= */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>🔒 Akses Dibatasi</h2>
            <p>
              Anda harus login terlebih dahulu untuk melihat menu lengkap
            </p>

            <div className="popup-actions">
              <button onClick={() => setShowPopup(false)}>
                Nanti
              </button>

              <button
                className="login-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
