import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import NavMenu from "@/components/NavMenu";
import SubHeader from "@/components/SubHeader";
import SkullIcon from "@/components/SkullIcon";

const API = process.env.REACT_APP_BACKEND_URL
  ? `${process.env.REACT_APP_BACKEND_URL}/api`
  : "/api";

export default function SettingsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [groups,   setGroups]   = useState([]);
  const [gid,      setGid]      = useState("");
  const [gname,    setGname]    = useState("");
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/blacklist`)
      .then((res) => setGroups(res.data))
      .catch(() => toast.error("Failed to load blacklist"))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    if (!gid.trim() && !gname.trim()) return;
    try {
      const { data } = await axios.post(`${API}/blacklist`, {
        group_id:   gid.trim(),
        group_name: gname.trim() || `Group ${gid.trim()}`,
      });
      setGroups((g) => [...g, data]);
      setGid(""); setGname("");
      toast.success("Group added to blacklist");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to add group");
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`${API}/blacklist/${id}`);
      setGroups((g) => g.filter((x) => x._id !== id && x.id !== id));
      toast.success("Group removed");
    } catch {
      toast.error("Failed to remove group");
    }
  };

  return (
    <div className="sub-page" style={{ height: "100dvh" }}>
      <NavMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Header */}
      <header className="main-header">
        <button className="header-logo" onClick={() => window.location.href = "/"}>
          <SkullIcon size={26} color="#a855f7" />
          <div>
            <h1 className="header-title">BGCRBLX</h1>
            <p className="header-tagline">To protect you from Alts</p>
          </div>
        </button>
        <button className="hamburger-btn" onClick={() => setMenuOpen(true)}>
          <div className="hamburger-line" />
          <div className="hamburger-line" />
          <div className="hamburger-line" />
        </button>
      </header>

      <div className="sub-content">
        <SubHeader title="Blacklist Settings" />

        {/* Count */}
        <div className="blacklist-count">
          <div className="pulse-dot" />
          <span className="blacklist-count-text">
            {loading ? "Loading..." : `${groups.length} groups blacklisted`}
          </span>
        </div>

        {/* Add row */}
        <div className="blacklist-add-row">
          <input
            className="blacklist-add-input"
            value={gid}
            onChange={(e) => setGid(e.target.value)}
            placeholder="Group ID"
            style={{ width: 140 }}
          />
          <input
            className="blacklist-add-input"
            value={gname}
            onChange={(e) => setGname(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Group Name"
            style={{ flex: 1, minWidth: 160 }}
          />
          <button className="add-btn" onClick={handleAdd}>
            + ADD
          </button>
        </div>

        {/* List */}
        <div className="blacklist-list">
          {groups.map((g, i) => (
            <div
              key={g._id || g.id || i}
              className="blacklist-row"
              style={{ animationDelay: `${Math.min(i * 12, 300)}ms` }}
            >
              <div>
                <div className="blacklist-row-name">{g.group_name || g.name}</div>
                <div className="blacklist-row-id">
                  ID: {g.group_id || g.id}
                </div>
              </div>
              <button
                className="remove-btn"
                onClick={() => handleRemove(g._id || g.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
