import { useState, useCallback } from "react";
import axios from "axios";
import { Award, Trophy, Users, AlertTriangle, UserPlus, Clock } from "lucide-react";
import { toast } from "sonner";
import NavMenu from "@/components/NavMenu";
import SkullIcon from "@/components/SkullIcon";
import StatCard from "@/components/StatCard";
import PerimeterLight from "@/components/PerimeterLight";
import VerdictOverlay from "@/components/VerdictOverlay";

const API = process.env.REACT_APP_BACKEND_URL
  ? `${process.env.REACT_APP_BACKEND_URL}/api`
  : "/api";

const STATS = [
  { key: "badges",            label: "BADGES",             Icon: Award,         color: "#a855f7" },
  { key: "difficultBadges",   label: "DIFFICULT BADGES",   Icon: Trophy,        color: "#3b82f6" },
  { key: "groups",            label: "GROUPS",             Icon: Users,         color: "#22c55e" },
  { key: "blacklistedGroups", label: "BLACKLISTED GROUPS", Icon: AlertTriangle, color: "#f59e0b" },
  { key: "friends",           label: "FRIENDS",            Icon: UserPlus,      color: "#ec4899" },
  { key: "accountCreated",    label: "ACCOUNT CREATED",    Icon: Clock,         color: "#ef4444" },
];

export default function MainPage() {
  const [menuOpen, setMenuOpen]       = useState(false);
  const [query, setQuery]             = useState("");
  const [loading, setLoading]         = useState(false);
  const [flashing, setFlashing]       = useState(false);
  const [error, setError]             = useState(null);
  const [result, setResult]           = useState(null);   // full API response
  const [visible, setVisible]         = useState(false);
  const [showVerdict, setShowVerdict] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!query.trim() || loading) return;

    setFlashing(true);
    setLoading(true);
    setError(null);
    setResult(null);
    setVisible(false);
    setShowVerdict(false);
    setTimeout(() => setFlashing(false), 900);

    try {
      const { data } = await axios.get(`${API}/roblox/lookup`, {
        params: { username: query.trim() },
      });
      setResult(data);
      setTimeout(() => setVisible(true), 80);
      setTimeout(() => setShowVerdict(true), 1400);
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        "User not found";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [query, loading]);

  const handleReset = () => {
    setShowVerdict(false);
    setResult(null);
    setVisible(false);
    setQuery("");
    setError(null);
  };

  // Build stat values from API response
  const statValues = result
    ? {
        badges:            result.stats.badges,
        difficultBadges:   result.stats.difficultBadges,
        groups:            result.stats.groups,
        blacklistedGroups: result.stats.blacklistedGroups.length,
        friends:           result.stats.friends,
        accountCreated:    result.stats.accountCreated,
      }
    : {};

  return (
    <div className="main-page" style={{ height: "100dvh" }}>

      {/* VERDICT OVERLAY */}
      {showVerdict && result && (
        <VerdictOverlay
          data={result}
          verdict={result.verdict}
          onClose={handleReset}
        />
      )}

      {/* NAV MENU */}
      <NavMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ── HEADER ─────────────────────────── */}
      <header className="main-header">
        <button className="header-logo" onClick={handleReset}>
          <SkullIcon size={26} color="#a855f7" />
          <div>
            <h1 className="header-title">BGCRBLX</h1>
            <p className="header-tagline">To protect you from Alts</p>
          </div>
        </button>

        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <div className="hamburger-line" />
          <div className="hamburger-line" />
          <div className="hamburger-line" />
        </button>
      </header>

      {/* ── MAIN CONTENT ────────────────────── */}
      <div className="main-content">

        {/* ── SEARCH BAR ── */}
        <div className="search-wrapper">
          <div className={`search-bar${flashing ? " flashing" : ""}`}>
            {/* Red search icon */}
            <div className="search-icon-wrap">
              {loading ? (
                <div className="spinner" />
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="#ef4444" strokeWidth="2" />
                  <path d="M20 20l-3-3" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </div>

            <input
              className={`search-input${flashing ? " green" : ""}`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Enter Roblox username..."
            />

            <button
              className="search-btn"
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? "SCANNING..." : "SEARCH"}
            </button>
          </div>

          {/* Red beam sweep */}
          <div className="red-beam-line" />

          {/* Error */}
          {error && (
            <div className="status-err" style={{ marginTop: ".5rem" }}>
              ⚠ {error}
            </div>
          )}
        </div>

        {/* ── CUBE with perimeter light ── */}
        <div className="cube-wrapper">
          <PerimeterLight borderRadius={20} />

          <div className="cube-border" />

          <div className="cube-grid">
            {STATS.map((cfg, i) => (
              <StatCard
                key={cfg.key}
                icon={cfg.Icon}
                label={cfg.label}
                color={cfg.color}
                value={result ? statValues[cfg.key] : null}
                visible={visible}
                delay={i * 80}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
