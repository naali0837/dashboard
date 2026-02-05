import { forwardRef } from "react";

const Topbar = forwardRef(function Topbar(
  { title, avatarText, menuOpen, setMenuOpen, onBack },
  ref
) {
  return (
    <header className="dashboard-topbar">
      <span className="topbar-title">{title}</span>

      <div className="topbar-right" ref={ref}>
        <button className="topbar-back-btn" onClick={onBack}>
          ← Back
        </button>

        <button
          className={`topbar-avatar-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="topbar-avatar-text">{avatarText}</span>
        </button>

        {menuOpen && (
          <div className="user-menu">
            <button className="user-menu-item">👤 Profile</button>
            <button className="user-menu-item">⚙️ Settings</button>
            <div className="user-menu-sep" />
            <button className="user-menu-item danger">⎋ Logout</button>
          </div>
        )}
      </div>
    </header>
  );
});

export default Topbar;