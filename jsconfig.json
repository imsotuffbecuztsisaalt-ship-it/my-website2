/**
 * StatCard
 * One of the 6 data tiles inside the main cube.
 */
export default function StatCard({ icon: Icon, label, color, value, visible, delay }) {
  const isEmpty = value === null || value === undefined;
  const strVal  = isEmpty ? "" : String(value);
  const isSmall = strVal.length > 9;

  return (
    <div
      className={`stat-card ${visible ? "visible" : "hidden"}`}
      style={{
        borderColor: `${color}30`,
        border: `1px solid ${color}30`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Top accent line */}
      <div
        className="stat-card-top-line"
        style={{ background: `linear-gradient(90deg, transparent, ${color}55, transparent)` }}
      />

      {/* Label row */}
      <div className="stat-card-label" style={{ color }}>
        <Icon size={15} color={color} />
        {label}
      </div>

      {/* Value */}
      <div className={`stat-card-value${isSmall ? " small" : ""}`}>
        {isEmpty ? (
          <span style={{ color: "#1e1e30", fontSize: ".75rem", fontFamily: "'JetBrains Mono', monospace" }}>
            —
          </span>
        ) : strVal}
      </div>

      {/* Placeholder hint */}
      {isEmpty && (
        <div className="stat-card-placeholder">search to load</div>
      )}
    </div>
  );
}
