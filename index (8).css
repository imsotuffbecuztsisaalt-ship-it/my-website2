import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import NavMenu from "@/components/NavMenu";
import SubHeader from "@/components/SubHeader";
import SkullIcon from "@/components/SkullIcon";

const API = process.env.REACT_APP_BACKEND_URL
  ? `${process.env.REACT_APP_BACKEND_URL}/api`
  : "/api";

const CONFIG = {
  support: {
    title: "Support",
    subtitle: "Report bugs or issues with the website",
    fields: [
      { key: "name",    label: "Your Name (Optional)", placeholder: "Enter your name...",                    required: false, type: "input" },
      { key: "message", label: "Message",               placeholder: "Describe the bug or issue you encountered...", required: true,  type: "textarea" },
    ],
  },
  feedback: {
    title: "Feedback",
    subtitle: "Share your feedback and improvement wishes",
    fields: [
      { key: "message", label: "Feedback", placeholder: "Tell us what you think or how we can improve...", required: true, type: "textarea" },
    ],
  },
  suggestions: {
    title: "Suggestions",
    subtitle: "Suggest new features or improvements",
    fields: [
      { key: "message", label: "Your Suggestion", placeholder: "What feature would you like to see added?", required: true, type: "textarea" },
    ],
  },
};

export default function SubmissionPage({ type }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [values,   setValues]   = useState({});
  const [loading,  setLoading]  = useState(false);
  const [status,   setStatus]   = useState(null);

  const cfg = CONFIG[type] || CONFIG.support;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const missing = cfg.fields.filter(
      (f) => f.required && !values[f.key]?.trim()
    );
    if (missing.length) {
      toast.error(`Please fill in: ${missing.map((f) => f.label).join(", ")}`);
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/submissions/${type}`, {
        name:    values.name    || null,
        message: values.message || "",
        type,
      });
      setStatus({ ok: true, msg: "Submitted successfully! Thank you." });
      setValues({});
      setTimeout(() => setStatus(null), 4000);
    } catch (err) {
      const msg = err.response?.data?.detail || "Submission failed. Try again.";
      toast.error(msg);
      setStatus({ ok: false, msg });
    } finally {
      setLoading(false);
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
        <SubHeader title={cfg.title} />

        <div className="form-container">
          <p className="form-subtitle">{cfg.subtitle}</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: ".85rem" }}>
            {cfg.fields.map((field) => (
              <div key={field.key} className="form-field">
                <label className="form-label">{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    className="form-textarea"
                    value={values[field.key] || ""}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    rows={5}
                  />
                ) : (
                  <input
                    className="form-input"
                    type="text"
                    value={values[field.key] || ""}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}

            <div>
              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
                style={{ opacity: loading ? .7 : 1 }}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"
                    stroke="white" strokeWidth="2.2"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {loading ? "SENDING..." : "SUBMIT"}
              </button>
            </div>

            {status && (
              <div className={status.ok ? "status-ok" : "status-err"}>
                {status.msg}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
