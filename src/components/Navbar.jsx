import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <nav className="navbar">
      <h2>My Dashboard 💗</h2>

      <div className="nav-menu">

        <Link to="/">🏠 Profile</Link>

        <Link to="/cms">📝 CMS</Link>

        <Link to="/login">🚪 Logout</Link>

        <button
          className="theme-btn"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button
          onClick={() => {
            if (Notification.permission === "granted") {
              navigator.serviceWorker.ready.then((registration) => {
                registration.showNotification("Website Profil", {
                  body: "Halo Lailatul Chusna 👋 Selamat datang di website profilmu!",
                  icon: "/icon-192.png",
                  badge: "/icon-192.png",
                });
              });
            } else {
              alert("Izinkan notifikasi terlebih dahulu.");
            }
          }}
        >
         🔔 Notifikasi
        </button>

      </div>
    </nav>
  );
}

export default Navbar;