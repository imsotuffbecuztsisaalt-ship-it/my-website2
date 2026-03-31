import { useNavigate } from "react-router-dom";

export default function SubHeader({ title }) {
  const navigate = useNavigate();

  return (
    <div className="sub-header">
      <div className="sub-header-row">
        <button className="back-btn" onClick={() => navigate("/")}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7-7M5 12l7 7"
              stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="sub-header-title">{title}</h1>
      </div>
      <div className="sub-header-divider" />
    </div>
  );
}
