import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // VALIDASI
    if (!email || !password) {
      alert("Isi email dan password!");
      return;
    }

    // ADMIN
    if (
      email.trim().toLowerCase() === "admin@gmail.com" &&
      password === "123"
    ) {
      localStorage.setItem("role", "admin");
      localStorage.setItem("user", email);
      alert("Login admin berhasil!");
      navigate("/admin");
      return;
    }

    // USER BIASA
    localStorage.setItem("role", "user");
    localStorage.setItem("user", email);
    alert("Login user berhasil!");
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <span className="blob blob-1"></span>
        <span className="blob blob-2"></span>
        <span className="blob blob-3"></span>
      </div>

      <div className="login-box">
        <div className="login-icon">🍰</div>
        <h2>Welcome Back</h2>
        <p className="login-sub">Masuk untuk lanjut ke SweetBites</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;