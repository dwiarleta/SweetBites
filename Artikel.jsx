import "./Artikel.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Artikel() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  // CEK LOGIN
  const isLogin = localStorage.getItem("user") || localStorage.getItem("role");
  const [showPopup, setShowPopup] = useState(false);

  // TAMPILKAN POPUP JIKA BELUM LOGIN
  useEffect(() => {
    if (!isLogin) {
      setShowPopup(true);
    }
  }, [isLogin]);

  // Reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      setProgress(total > 0 ? (current / total) * 100 : 0);

      const sections = document.querySelectorAll(".dessert-section");
      let current_section = 0;
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 200) current_section = i;
      });
      setActiveSection(current_section);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (i) => {
    const el = document.getElementById(`dessert-${i}`);
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };


  const desserts = [
    {
      title: "Puding Cokelat Susu",
      subtitle: "Lembut, manis, dan bikin nagih",
      emoji: "🍫",
      time: "10 menit",
      level: "Mudah",
      desc: "Puding cokelat selalu jadi pilihan aman untuk semua orang. Teksturnya lembut, rasa cokelatnya kaya, dan disajikan dingin makin nikmat. Cocok untuk dessert keluarga maupun bekal anak-anak.",
      tips: [
        "Gunakan cokelat batang berkualitas untuk rasa lebih pekat",
        "Tambahkan vla vanilla sebagai pelengkap",
        "Simpan di kulkas minimal 2 jam sebelum disajikan",
      ],
      video: "https://www.youtube.com/embed/C0RUXZswdD0",
    },
    {
      title: "Pisang Goreng Crispy",
      subtitle: "Renyah di luar, lembut di dalam",
      emoji: "🍌",
      time: "8 menit",
      level: "Mudah",
      desc: "Camilan klasik Indonesia yang tidak pernah gagal. Dengan balutan tepung crispy dan taburan gula halus atau cokelat, pisang goreng jadi dessert sederhana yang selalu dirindukan.",
      tips: [
        "Pakai pisang kepok atau raja yang sudah matang",
        "Goreng dengan minyak panas agar tidak menyerap minyak",
        "Tambah topping keju, cokelat, atau susu kental manis",
      ],
      video: "https://www.youtube.com/embed/uZVEU6Hn2A4",
    },
    {
      title: "Es Buah Segar",
      subtitle: "Penyejuk dahaga di siang hari",
      emoji: "🍉",
      time: "3 menit",
      level: "Sangat Mudah",
      desc: "Kombinasi buah-buahan segar dengan sirup manis dan susu kental manis. Dessert ini ringan, menyegarkan, dan kaya vitamin. Sempurna untuk cuaca panas atau acara keluarga.",
      tips: [
        "Pilih buah dengan warna cerah agar terlihat menarik",
        "Tambahkan selasih atau nata de coco untuk variasi tekstur",
        "Sajikan dengan es serut agar lebih dingin",
      ],
      video: "https://www.youtube.com/embed/RnQLC5o6vAY",
    },
    {
      title: "Pancake Mini Fluffy",
      subtitle: "Empuk seperti awan",
      emoji: "🥞",
      time: "6 menit",
      level: "Mudah",
      desc: "Pancake mini dengan tekstur tebal dan empuk ala Jepang. Dilumuri madu atau maple syrup, dessert ini cocok untuk sarapan akhir pekan atau camilan sore yang istimewa.",
      tips: [
        "Diamkan adonan 5 menit sebelum dimasak",
        "Masak dengan api kecil agar matang merata",
        "Sajikan dengan whipped cream dan buah segar",
      ],
      video: "https://www.youtube.com/embed/yWWnoR286-o",
    },
    {
      title: "Klepon Gula Merah",
      subtitle: "Sensasi meletus di mulut",
      emoji: "🍡",
      time: "7 menit",
      level: "Sedang",
      desc: "Jajanan tradisional dengan isi gula merah cair yang meleleh saat digigit. Dibalut kelapa parut, klepon menghadirkan perpaduan rasa manis dan gurih yang khas Nusantara.",
      tips: [
        "Pastikan gula merah tertutup rapat agar tidak bocor",
        "Rebus hingga klepon mengapung tanda matang",
        "Gunakan kelapa parut muda yang dikukus dulu",
      ],
      video: "https://www.youtube.com/embed/IBmpksUOywg",
    },
    {
      title: "Mango Sticky Rice",
      subtitle: "Dessert legendaris dari Thailand",
      emoji: "🥭",
      time: "8 menit",
      level: "Sedang",
      desc: "Ketan pulen disiram saus santan gurih, dipadukan dengan potongan mangga manis. Kombinasi rasa manis, gurih, dan creamy ini bikin siapa saja jatuh cinta sejak suapan pertama.",
      tips: [
        "Rendam ketan minimal 4 jam sebelum dikukus",
        "Pilih mangga harum manis yang sudah matang sempurna",
        "Tambahkan wijen sangrai sebagai topping",
      ],
      video: "https://www.youtube.com/embed/zFRtxyy9Y8A",
    },
    {
      title: "Brownies Kukus Cokelat",
      subtitle: "Lembab dan kaya rasa cokelat",
      emoji: "🍰",
      time: "8 menit",
      level: "Sedang",
      desc: "Brownies kukus dengan tekstur lembab dan rasa cokelat yang intens. Tanpa oven, dessert ini bisa dibuat siapa saja dengan hasil seperti buatan toko kue terkenal.",
      tips: [
        "Tutup tutup kukusan dengan kain agar uap air tidak menetes",
        "Gunakan dark cooking chocolate untuk rasa lebih dalam",
        "Beri topping keju parut atau meses",
      ],
      video: "https://www.youtube.com/embed/b3E2H2AHIJA",
    },
    {
      title: "Cendol Dawet",
      subtitle: "Manis legit dengan santan creamy",
      emoji: "🥤",
      time: "12 menit",
      level: "Mudah",
      desc: "Minuman tradisional dari tepung beras dengan kuah santan dan gula merah. Cendol dawet menjadi penyejuk favorit yang selalu hadir di berbagai acara di Indonesia.",
      tips: [
        "Saring cendol di air es agar kenyal",
        "Gunakan gula aren asli untuk aroma khas",
        "Tambahkan sedikit garam pada santan agar gurih",
      ],
      video: "https://www.youtube.com/embed/sYeRYfiD6y8",
    },
    {
      title: "Yogurt Parfait Buah",
      subtitle: "Sehat, ringan, dan instagramable",
      emoji: "🍓",
      time: "4 menit",
      level: "Sangat Mudah",
      desc: "Lapisan yogurt, granola, dan buah segar yang menyegarkan. Selain enak, parfait ini juga rendah kalori dan kaya probiotik—pilihan dessert sehat untuk kamu yang menjaga pola makan.",
      tips: [
        "Gunakan greek yogurt untuk tekstur lebih creamy",
        "Tambahkan madu sebagai pemanis alami",
        "Variasi buah: stroberi, blueberry, kiwi, atau pisang",
      ],
      video: "https://www.youtube.com/embed/Rr4kE71EKoI",
    },
    {
      title: "Kue Cubit Cokelat",
      subtitle: "Camilan kekinian setengah matang",
      emoji: "🧁",
      time: "6 menit",
      level: "Mudah",
      desc: "Kue mungil khas jajanan jalanan yang disajikan setengah matang dengan topping melimpah. Rasa cokelatnya yang lumer di tengah jadi daya tarik utama dessert ini.",
      tips: [
        "Panaskan cetakan dulu sebelum tuang adonan",
        "Angkat saat permukaan masih sedikit basah",
        "Topping favorit: keju, meses, oreo, atau matcha",
      ],
      video: "https://www.youtube.com/embed/URc-pa9BLmk",
    },
  ];

    // BLOK AKSES JIKA BELUM LOGIN
  if (!isLogin) {
    return (
      <div className="artikel-page">
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-box">
              <h2>🔒 Akses Dibatasi</h2>
              <p>Anda harus login terlebih dahulu untuk melihat konten ini</p>

              <div className="popup-actions">
                <button onClick={() => setShowPopup(false)}>Nanti</button>
                <button
                  className="login-btn"
                  onClick={() => (window.location.href = "/login")}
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

  return (
    <div className="artikel-page">
      {/* PROGRESS BAR */}
      <div className="reading-progress">
        <div
          className="reading-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="artikel-container">
        {/* HERO */}
        <header className="artikel-hero">
          <span className="hero-pill">✨ Resep Pilihan</span>
          <h1 className="hero-title">
            10 Aneka Dessert Sederhana
            <br />
            <span className="hero-title-sub">untuk Camilan Sehari-hari</span>
          </h1>

          <div className="hero-meta">
            <span>Tim Sweet Bites</span>
            <span className="dot">•</span>
            <span>Maret 2026</span>
            <span className="dot">•</span>
            <span>⏱ 10 menit baca</span>
          </div>

          <p className="hero-desc">
            Jadikan aneka dessert sederhana ini sebagai camilan favorit di rumah.
            Bukan cuma enak dan manis, dessert ini juga mudah dibuat tanpa alat
            atau bahan yang ribet. Cocok banget buat kamu yang lagi pengen ngemil
            tapi tetap praktis.
          </p>
        </header>

        <div className="artikel-layout">
          {/* TABLE OF CONTENTS */}
          <aside className="artikel-toc">
            <h3>📑 Daftar Isi</h3>
            <ul>
              {desserts.map((d, i) => (
                <li
                  key={i}
                  className={activeSection === i ? "active" : ""}
                  onClick={() => scrollToSection(i)}
                >
                  <span className="toc-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="toc-title">{d.title}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* MAIN CONTENT */}
          <main className="artikel-main">
            {desserts.map((d, i) => (
              <section
                key={i}
                id={`dessert-${i}`}
                className="dessert-section"
              >
                <div className="dessert-header">
                  <span className="dessert-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="dessert-title">
                      <span className="dessert-emoji">{d.emoji}</span>
                      {d.title}
                    </h2>
                    <p className="dessert-subtitle">{d.subtitle}</p>
                  </div>
                </div>

                <div className="dessert-meta">
                  <span>⏱ {d.time}</span>
                  <span>📊 {d.level}</span>
                </div>

                <div className="dessert-video">
                  <iframe
                    src={d.video}
                    title={d.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                <p className="dessert-desc">{d.desc}</p>

                <div className="dessert-tips">
                  <h4>💡 Tips Membuat</h4>
                  <ul>
                    {d.tips.map((tip, j) => (
                      <li key={j}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}

            {/* CLOSING */}
            <section className="artikel-closing">
              <h3>🎉 Selamat Mencoba!</h3>
              <p>
                Itulah 10 aneka dessert sederhana yang bisa kamu coba di rumah.
                Mulai dari yang tradisional hingga modern, semuanya mudah dibuat
                dengan bahan yang gampang ditemukan. Jangan lupa share pengalaman
                memasakmu dan tag <strong>@SweetBites</strong> ya!
              </p>

              <div className="artikel-tags">
                <span>#DessertSederhana</span>
                <span>#CamilanRumahan</span>
                <span>#ResepMudah</span>
                <span>#SweetBites</span>
              </div>

              <Link to="/" className="back-home-btn">
                ← Kembali ke Beranda
              </Link>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

export default Artikel;