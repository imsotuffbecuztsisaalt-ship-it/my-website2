import { useNavigate, useLocation } from "react-router-dom";
import SkullIcon from "@/components/SkullIcon";

const ITEMS = [
  {
    path: "/credits",
    label: "Credits",
    color: "#ef4444",
    Icon: ({ color }) => (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: "/support",
    label: "Support",
    color: "#a855f7",
    Icon: ({ color }) => (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
          stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: "/feedback",
    label: "Feedback",
    color: "#ec4899",
    Icon: ({ color }) => (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
          stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: "/suggestions",
    label: "Suggestions",
    color: "#eab308",
    Icon: ({ color }) => (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="11" r="4" stroke={color} strokeWidth="1.6" />
        <path d="M12 15v4M8 19h8" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    path: "/settings",
    label: "Blacklist Settings",
    color: "#6366f1",
    Icon: ({ color }) => (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5" />
        <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M12 2v2m0 16v2M2 12h2m16 0h2M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41"
          stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function NavMenu({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  if (!open) return null;

  return (
    <>
      <div className="nav-overlay" onClick={onClose} />
      <div className="nav-panel">
        {/* Header */}
        <div className="nav-panel-header">
          <SkullIcon size={20} color="#a855f7" />
          <h2 className="nav-panel-title">BGCRBLX</h2>
        </div>

        {/* Nav items */}
        <nav className="nav-panel-items">
          {ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                className={`nav-item-btn${active ? " active" : ""}`}
                onClick={() => { navigate(item.path); onClose(); }}
              >
                <item.Icon color={active ? item.color : item.color + "70"} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="nav-panel-footer">BGCRBLX · dgwarale</div>
      </div>
    </>
  );
}
