import "./App.css";
import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/NavbarBaru";
import Home from "./pages/HomeBaru";
import Artikel from "./pages/Artikel";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Detail from "./pages/Detail";
import AddData from "./pages/AddData";
import EditData from "./pages/EditData";
import ScrollToTop from "./ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />

      {/* Navbar */}
      <Navbar />

      {/* CONTENT */}
      <main style={{ marginTop: "80px", minHeight: "100vh" }}>
        <Routes>
          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* KATEGORI */}
          <Route path="/kategori/:kategori" element={<Home />} />

          {/* ARTIKEL */}
          <Route path="/artikel" element={<Artikel />} />

          {/* LOGIN */}
          <Route path="/login" element={<Login />} />

          {/* ADMIN */}
          <Route path="/admin" element={<Admin />} />

          {/* DETAIL RESEP */}
          <Route path="/detail/:id" element={<Detail />} />

          {/* TAMBAH DATA */}
          <Route path="/add" element={<AddData />} />

          {/* EDIT DATA */}
          <Route path="/edit/:id" element={<EditData />} />

          {/* FALLBACK */}
          <Route
            path="*"
            element={
              <div className="not-found">
                <h1>404</h1>
                <p>Halaman tidak ditemukan</p>

                <Link to="/" className="back-home">
                  ← Kembali ke Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      {/* ================= FOOTER GLOBAL ================= */}
      <footer className="footer">
        {/* WAVE */}
        <svg
          className="footer-wave"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,40 C240,80 480,0 720,30 C960,60 1200,20 1440,50 L1440,80 L0,80 Z" />
        </svg>

        <div className="footer-container">
          {/* IMAGE */}
          <div className="footer-image">
            <img src="/footer.jpg" alt="SweetBites desserts" />
          </div>

          {/* LEFT */}
          <div className="footer-left">
            <h2>SweetBites</h2>

            <p>
              Temukan berbagai dessert sederhana dan lezat
              untuk hari-harimu 🍰
            </p>
          </div>

          {/* RIGHT */}
          <div className="footer-menu">
            <h3>Menu</h3>

            <Link to="/">Home</Link>

            <Link to="/kategori/cake">Kategori</Link>

            <Link to="/artikel">Artikel</Link>
          </div>
        </div>

        {/* LINE */}
        <div className="footer-divider"></div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          © 2026 SweetBites. Aulia Dwi Arleta.
        </div>
      </footer>
    </>
  );
}

export default App;