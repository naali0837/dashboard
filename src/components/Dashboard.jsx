import { useEffect, useRef, useState } from "react";

/* Layout */
import Sidebar from "./layout/Sidebar";
import Topbar from "./layout/Topbar";

/* Assets */
import hero from "../assets/login-hero.jpg";
import dashboardIcon from "../assets/dashboard.png";
import historyIcon from "../assets/history.png";
import usersIcon from "../assets/users.png";

/* Static data (UI only) */
const sessions = [
  { id: "S001", user: "Rushi Mehta", type: "EEG Test", time: "20:52", date: "29/02/2024" },
  { id: "S002", user: "Rushi Mehta", type: "EEG Test", time: "21:10", date: "28/02/2024" },
  { id: "S003", user: "Rushi Mehta", type: "EEG Test", time: "19:40", date: "27/02/2024" },
  { id: "S004", user: "Rushi Mehta", type: "EEG Test", time: "18:20", date: "26/02/2024" },
];

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function closeMenu(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", closeMenu);
    return () => document.removeEventListener("mousedown", closeMenu);
  }, []);

  const sidebarItems = [
    { key: "dashboard", label: "Dashboard", icon: dashboardIcon, active: true },
    { key: "history", label: "History", icon: historyIcon, active: false },
    { key: "users", label: "Users", icon: usersIcon, active: false },
  ];

  return (
    <div className="dashboard-root">
      {/* LEFT BAR */}
      <Sidebar items={sidebarItems} />

      {/* RIGHT AREA */}
      <div className="dashboard-right">
        {/* TOP BAR */}
        <Topbar
          ref={menuRef}
          title="Brain Vigil"
          avatarText="U"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onBack={() => {}}
        />

        {/* MAIN */}
        <main
          className="dashboard-main"
          style={{
            backgroundImage: `url(${hero})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* HERO */}
          <section className="dashboard-hero">
            <h1>Brain Vigil EEG Application</h1>
            <p>Your First Step to Clearer Brain Insight.</p>
            <div className="hero-actions">
              <button className="hero-btn">Begin Test</button>
            </div>
          </section>

          {/* PREVIOUS SESSIONS */}
          <section className="previous-sessions-box">
            <div className="previous-sessions-header">
              <h3>Previous Sessions</h3>
              <button className="view-all-btn">View All →</button>
            </div>

            <div className="sessions-grid--four">
              {sessions.map((s) => (
                <button key={s.id} className="session-card">
                  <div className="session-user">
                    👤 <strong>{s.user}</strong>
                  </div>
                  <div className="session-meta">
                    {s.type} • {s.time}
                  </div>
                  <div className="session-footer">
                    Created on {s.date}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}