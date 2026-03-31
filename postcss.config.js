export default function VerdictOverlay({ data, verdict, onClose }) {
  const pass = verdict.passed;

  return (
    <div className="verdict-overlay">
      <div className={`verdict-card ${pass ? "verdict-pass" : "verdict-fail"}`}>

        {/* User row */}
        <div className="verdict-user-row">
          {data.user.avatar && (
            <img
              src={data.user.avatar}
              alt="avatar"
              className="verdict-avatar"
              style={{ border: `2px solid ${pass ? "rgba(34,197,94,.4)" : "rgba(239,68,68,.4)"}` }}
            />
          )}
          <div>
            <div className="verdict-username">{data.user.username}</div>
            <div className="verdict-userid">
              ID: {data.user.id} · {data.stats.ageStr}
            </div>
          </div>
        </div>

        {/* PASSED / FAILED */}
        <div className={`verdict-text ${pass ? "pass" : "fail"}`}>
          {pass ? "✓ PASSED" : "✗ FAILED"}
        </div>

        {/* Stats mini-grid */}
        <div className="verdict-stats-grid">
          {[
            ["Badges",      data.stats.badges],
            ["Difficult",   data.stats.difficultBadges],
            ["Groups",      data.stats.groups],
            ["Friends",     data.stats.friends],
            ["Age",         data.stats.ageStr],
            ["Blacklisted", data.stats.blacklistedGroups.length],
          ].map(([label, val]) => (
            <div key={label} className="verdict-stat-cell">
              <div className="verdict-stat-label">{label}</div>
              <div className="verdict-stat-val">{val}</div>
            </div>
          ))}
        </div>

        {/* Failure reasons */}
        {!pass && (
          <div className="verdict-reasons">
            <div className="verdict-reasons-title">FAILURE REASONS</div>
            {verdict.reasons.map((reason, i) => (
              <div
                key={i}
                className="verdict-reason-row"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <span style={{ color: "#ef4444", flexShrink: 0 }}>›</span>
                {reason}
              </div>
            ))}
          </div>
        )}

        <button className="verdict-back-btn" onClick={onClose}>
          ← New Check
        </button>
      </div>
    </div>
  );
}
