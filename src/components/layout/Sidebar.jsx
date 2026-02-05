import brainIcon from "../../assets/brainicon.png";

export default function Sidebar({ items }) {
  return (
    <aside className="dashboard-sidebar">
      {/* BRAND */}
      <div className="sidebar-item no-hover">
        <img
          src={brainIcon}
          alt="Brain Vigil"
          className="sidebar-brand-icon"
        />
      </div>

      {/* BUTTONS */}
      {items.map((item) => (
        <button
          key={item.key}
          className={`sidebar-item sidebar-btn ${
            item.active ? "active" : ""
          }`}
          onClick={item.onClick}
        >
          <img src={item.icon} alt="" className="sidebar-icon" />
          <span className="sidebar-label">{item.label}</span>
        </button>
      ))}
    </aside>
  );
}