import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import { db } from "../pages/firebase";
import { collection, getDocs } from "firebase/firestore";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  // ambil role dari localStorage
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";

  // ambil email user
  const userEmail = localStorage.getItem("email");

  // state untuk efek scroll navbar
  const [scrolled, setScrolled] = useState(false);

  // state dropdown kategori
  const [showDropdown, setShowDropdown] = useState(false);
  const [categories, setCategories] = useState([]);

  const dropdownRef = useRef(null);

  // ================= SCROLL EFFECT =================
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ================= FETCH KATEGORI DARI FIRESTORE =================
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, "categories"));
        if (!snapshot.empty) {
          const data = snapshot.docs.map((d) => d.data().name);
          setCategories(data);
        } else {
          // fallback default kalau Firestore kosong
          setCategories(["Cake", "Drink", "Cookies", "Ice", "Pudding"]);
        }
      } catch (err) {
        console.error("Gagal fetch kategori di Navbar:", err);
        setCategories(["Cake", "Drink", "Cookies", "Ice", "Pudding"]);
      }
    };

    fetchCategories();
  }, []);

  // ================= CLOSE DROPDOWN =================
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

      {/* LOGO */}
      <h2 className="logo">
        <span className="logo-emoji">🍰</span>
        <span className="logo-text">SweetBites</span>
      </h2>

      {/* MENU */}
      <ul>
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">Home</Link>
        </li>

{/* ================= DROPDOWN KATEGORI ================= */}
<li className="dropdown" ref={dropdownRef}>
  <span onClick={() => setShowDropdown(!showDropdown)}>
    Kategori
  </span>

  {showDropdown && (
    <div
      className="dropdown-menu"
      onClick={(e) => e.stopPropagation()}
    >
      <Link
        to="/"
        onClick={() => setShowDropdown(false)}
      >
        Semua
      </Link>

      {categories.map((cat, index) => (
        <Link
          key={index}
          to={`/?category=${cat}`}
          onClick={() => setShowDropdown(false)}
        >
          {cat}
        </Link>
      ))}
    </div>
  )}
</li>

        {/* ARTIKEL */}
        <li className={location.pathname === "/artikel" ? "active" : ""}>
          <Link to="/artikel">Artikel</Link>
        </li>

        {/* ADMIN */}
        {isAdmin && (
          <li className={location.pathname === "/admin" ? "active" : ""}>
            <Link to="/admin">Admin</Link>
          </li>
        )}
      </ul>

      {/* RIGHT SIDE */}
      <div className="nav-right">

        {/* tampilkan email */}
        {userEmail && <span>{userEmail}</span>}

        {/* tombol login / logout */}
        {isAdmin || role === "user" ? (
          <button
            className="login-btn"
            onClick={() => {
              localStorage.removeItem("role");
              localStorage.removeItem("email");
              localStorage.removeItem("user");
              navigate("/");
            }}
          >
            Logout
          </button>
        ) : (
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>

    </nav>
  );
}

export default Navbar;