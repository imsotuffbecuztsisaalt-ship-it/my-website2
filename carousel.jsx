/* ============ KEYFRAMES ============ */
@keyframes spin-border {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
@keyframes pulse-glow {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
@keyframes scan-sweep {
  0% { top: 5%; opacity: 0.3; }
  50% { opacity: 1; }
  100% { top: 92%; opacity: 0.3; }
}
@keyframes verdict-glow {
  from { text-shadow: 0 0 10px rgba(0,255,65,0.4), 0 0 30px rgba(0,255,65,0.2); filter: brightness(0.95); }
  to { text-shadow: 0 0 40px rgba(0,255,65,0.9), 0 0 80px rgba(0,255,65,0.5), 0 0 120px rgba(0,255,65,0.2); filter: brightness(1.1); }
}
@keyframes glitch-text {
  0% { transform: translate(0); text-shadow: 0 0 20px rgba(255,0,51,0.6), 0 0 60px rgba(255,0,51,0.3); }
  20% { transform: translate(-3px, 2px); text-shadow: 3px 0 #ff0033, -3px 0 #00ffff; }
  40% { transform: translate(3px, -2px); text-shadow: -3px 0 #ff0033, 3px 0 #00ffff; }
  60% { transform: translate(-2px, -1px); text-shadow: 2px 0 #ff0033, -2px 0 #00ffff; }
  80% { transform: translate(2px, 1px); text-shadow: -2px 0 #ff0033, 2px 0 #00ffff; }
  100% { transform: translate(0); text-shadow: 0 0 20px rgba(255,0,51,0.6), 0 0 60px rgba(255,0,51,0.3); }
}
@keyframes stat-reveal {
  0%, 12% { opacity: 1; transform: scale(1.02); }
  22%, 100% { opacity: 0.2; transform: scale(1); }
}
@keyframes card-entrance {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes scanline-move {
  from { background-position: 0 0; }
  to { background-position: 0 4px; }
}
@keyframes grid-pulse {
  0%, 100% { opacity: 0.03; }
  50% { opacity: 0.06; }
}
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

/* ============ BACKGROUND GRID ============ */
.bg-grid {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(138,43,226,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(138,43,226,0.04) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: grid-pulse 6s ease-in-out infinite;
}
.bg-grid::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(138,43,226,0.08) 0%, transparent 70%);
}

/* ============ MAIN LAYOUT ============ */
.main-page {
  min-height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 28px 8px;
  position: relative;
  z-index: 10;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 14px;
}

.skull-icon {
  width: 40px;
  height: 40px;
  color: #8A2BE2;
  filter: drop-shadow(0 0 12px rgba(138,43,226,0.6));
  animation: float 4s ease-in-out infinite;
}

.logo-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.6rem;
  font-weight: 900;
  color: #fff;
  letter-spacing: 4px;
  text-shadow: 0 0 20px rgba(138,43,226,0.3);
}

.logo-subtitle {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem;
  color: #8A2BE2;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.7;
}

.menu-btn {
  background: rgba(138,43,226,0.08);
  border: 1px solid rgba(138,43,226,0.2);
  border-radius: 12px;
  padding: 10px;
  cursor: pointer;
  color: #8A2BE2;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
}
.menu-btn:hover {
  background: rgba(138,43,226,0.15);
  border-color: #8A2BE2;
  transform: scale(1.05);
}

/* ============ SEARCH BAR ============ */
.search-section {
  width: 100%;
  max-width: 720px;
  padding: 6px 28px 16px;
  position: relative;
  z-index: 10;
}

.search-wrapper {
  position: relative;
  border-radius: 18px;
  padding: 2px;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(255,0,51,0.08);
  transition: box-shadow 0.3s ease;
}
.search-wrapper:focus-within {
  box-shadow: 0 0 60px rgba(255,0,51,0.15);
}

.search-glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: 18px;
}
.search-glow::before {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;
  top: -50%;
  left: -50%;
  background: conic-gradient(
    from 0deg,
    transparent 0%, transparent 30%,
    #660022 40%, #FF0033 46%, #FF4466 50%, #FF0033 54%, #660022 60%,
    transparent 70%, transparent 100%
  );
  animation: spin-border 2.5s linear infinite;
}

.search-inner {
  position: relative;
  z-index: 1;
  background: linear-gradient(135deg, #0A0A0A 0%, #0D0208 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
}

.search-input {
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1.15rem;
  font-weight: 500;
  flex: 1;
  letter-spacing: 0.5px;
}
.search-input::placeholder { color: #444; }

.search-wrapper.flash-green .search-glow::before {
  background: conic-gradient(from 0deg, #00FF41 0%, #00CC33 25%, #00FF41 50%, #00CC33 75%, #00FF41 100%) !important;
  animation: spin-border 0.2s linear infinite !important;
}
.search-wrapper.flash-green {
  box-shadow: 0 0 60px rgba(0,255,65,0.3) !important;
}

.search-btn {
  background: linear-gradient(135deg, #FF0033, #CC0022);
  color: white;
  border: none;
  padding: 10px 28px;
  border-radius: 12px;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  position: relative;
  overflow: hidden;
}
.search-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%);
  transition: transform 0.3s ease;
  transform: translateX(-100%);
}
.search-btn:hover::after { transform: translateX(100%); }
.search-btn:hover {
  transform: scale(1.06);
  box-shadow: 0 0 30px rgba(255,0,51,0.5);
}
.search-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
.search-btn:disabled:hover { box-shadow: none; }

/* ============ MAIN CUBE ============ */
.cube-section {
  width: 100%;
  max-width: 1200px;
  padding: 0 28px 28px;
  flex: 1;
  position: relative;
  z-index: 10;
}

.cube-wrapper {
  position: relative;
  border-radius: 28px;
  padding: 3px;
  overflow: hidden;
  box-shadow:
    0 0 80px rgba(138,43,226,0.1),
    0 0 160px rgba(138,43,226,0.05);
}

.cube-glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: 28px;
}
.cube-glow::before {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;
  top: -50%;
  left: -50%;
  background: conic-gradient(
    from 0deg,
    transparent 0%, transparent 25%,
    #4B0082 33%, #6B21A8 38%, #8A2BE2 42%, #A855F7 46%,
    #C084FC 50%,
    #A855F7 54%, #8A2BE2 58%, #6B21A8 62%, #4B0082 67%,
    transparent 75%, transparent 100%
  );
  animation: spin-border 4s linear infinite;
}
/* Second glow layer for extra intensity */
.cube-glow::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 28px;
  background: transparent;
  box-shadow: inset 0 0 60px rgba(138,43,226,0.1);
  pointer-events: none;
}

.cube-inner {
  position: relative;
  z-index: 1;
  background: linear-gradient(180deg, #060608 0%, #030305 100%);
  border-radius: 26px;
  min-height: 440px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Scanline texture overlay */
.cube-inner::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 26px;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(138,43,226,0.015) 2px,
    rgba(138,43,226,0.015) 4px
  );
  animation: scanline-move 0.5s linear infinite;
  pointer-events: none;
  z-index: 50;
}

/* ============ STAT GRID ============ */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  flex: 1;
}
@media (max-width: 768px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .stat-grid { grid-template-columns: 1fr; } }

/* ============ STAT CARDS ============ */
.stat-card {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  cursor: default;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.stat-card:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 8px 40px rgba(0,0,0,0.5);
}

.stat-card-border {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  border: 1.5px solid var(--card-color);
  opacity: 0.15;
  transition: opacity 0.4s ease, box-shadow 0.4s ease;
  pointer-events: none;
}

.stat-card:not(.has-results) {
  animation: stat-reveal 4s ease-in-out infinite;
  animation-delay: var(--pulse-delay);
}

.stat-card.has-results {
  opacity: 1 !important;
  animation: card-entrance 0.5s ease-out forwards;
  animation-delay: var(--pulse-delay);
}
.stat-card.has-results .stat-card-border {
  opacity: 0.7;
  box-shadow:
    0 0 25px var(--card-color),
    inset 0 0 25px rgba(0,0,0,0.6);
}

.stat-card-inner {
  position: relative;
  z-index: 1;
  border-radius: 18px;
  padding: 22px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 145px;
  backdrop-filter: blur(8px);
}

.stat-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stat-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  filter: drop-shadow(0 0 6px currentColor);
}

.stat-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #888;
}

.stat-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1;
  margin-top: auto;
  letter-spacing: -1px;
}

.stat-detail {
  font-family: 'Rajdhani', sans-serif;
  font-size: 0.8rem;
  color: #555;
  line-height: 1.3;
  max-height: 36px;
  overflow: hidden;
}

/* ============ VERDICT ============ */
.verdict-section {
  text-align: center;
  padding: 20px 0 24px;
  position: relative;
}

.verdict-text {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 900;
  letter-spacing: 8px;
  text-transform: uppercase;
  position: relative;
}

.verdict-text.passed {
  font-size: 4rem;
  color: #00FF41;
  animation: verdict-glow 2s ease-in-out infinite alternate;
}

.verdict-text.failed {
  font-size: 4rem;
  color: #FF0033;
  animation: glitch-text 0.3s ease-in-out infinite;
}

/* Scanline overlay on verdict */
.verdict-text::after {
  content: '';
  position: absolute;
  inset: -10px -20px;
  background: repeating-linear-gradient(
    0deg,
    transparent, transparent 2px,
    rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px
  );
  pointer-events: none;
}

.user-info-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 14px 0 20px;
}

.user-avatar {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  border: 2px solid #8A2BE2;
  box-shadow: 0 0 20px rgba(138,43,226,0.3);
  object-fit: cover;
}

.user-name {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
}

.user-display {
  font-family: 'Rajdhani', sans-serif;
  font-size: 0.85rem;
  color: #555;
  margin-left: 4px;
}

/* ============ FAIL REASONS ============ */
.fail-reasons {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 0;
  max-width: 620px;
  margin: 0 auto;
}

.fail-reason {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #FF6680;
  background: rgba(255,0,51,0.06);
  border: 1px solid rgba(255,0,51,0.12);
  border-left: 3px solid #FF0033;
  border-radius: 10px;
  padding: 10px 14px;
  transition: background 0.2s ease;
}
.fail-reason:hover {
  background: rgba(255,0,51,0.1);
}

/* ============ LOADING SCAN ============ */
.scan-overlay {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 26px;
  background: rgba(3,3,5,0.9);
  backdrop-filter: blur(8px);
}
.scan-line {
  position: absolute;
  left: 5%;
  right: 5%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #8A2BE2, #C084FC, #A020F0, #8A2BE2, transparent);
  box-shadow: 0 0 30px #8A2BE2, 0 0 60px #A020F0, 0 -8px 20px rgba(138,43,226,0.3);
  animation: scan-sweep 1.5s ease-in-out infinite;
  border-radius: 1px;
}
.scan-text {
  font-family: 'Orbitron', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: #C084FC;
  letter-spacing: 6px;
  text-transform: uppercase;
  animation: pulse-glow 1.2s ease-in-out infinite;
}

/* ============ ERROR ============ */
.error-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 48px 0;
  text-align: center;
}
.error-section p {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  color: #FF6680;
}

/* ============ SPINNER ============ */
.spin { animation: spin 1s linear infinite; }

/* ============ PAGE LAYOUTS ============ */
.page-container {
  min-height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
  position: relative;
}
.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 32px;
  border-bottom: 1px solid #111;
  background: rgba(0,0,0,0.8);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 20;
}
.page-back-btn {
  background: rgba(138,43,226,0.08);
  border: 1px solid rgba(138,43,226,0.2);
  border-radius: 10px;
  padding: 8px;
  cursor: pointer;
  color: #8A2BE2;
  transition: background 0.2s ease, transform 0.15s ease;
}
.page-back-btn:hover { background: rgba(138,43,226,0.15); transform: scale(1.05); }
.page-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 3px;
  color: #fff;
}
.page-content {
  flex: 1;
  padding: 40px 32px;
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

/* ============ FORMS ============ */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 22px;
}
.form-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #666;
}
.form-input, .form-textarea {
  background: #080808;
  border: 1px solid #181818;
  border-radius: 14px;
  padding: 14px 18px;
  color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.form-input:focus, .form-textarea:focus {
  border-color: #8A2BE2;
  box-shadow: 0 0 20px rgba(138,43,226,0.1);
}
.form-textarea { min-height: 130px; resize: vertical; }

.form-submit-btn {
  background: linear-gradient(135deg, #8A2BE2, #6B21A8);
  color: white;
  border: none;
  padding: 14px 36px;
  border-radius: 14px;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.form-submit-btn:hover {
  transform: scale(1.04);
  box-shadow: 0 0 30px rgba(138,43,226,0.4);
}
.form-submit-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

/* ============ CREDITS ============ */
.credits-card {
  background: linear-gradient(135deg, #0A0A0A, #080810);
  border: 1px solid #151518;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.credits-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 50% 80%, rgba(255,0,51,0.04) 0%, transparent 50%);
  pointer-events: none;
}
.credits-name {
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  font-weight: 900;
  color: #FF0033;
  letter-spacing: 3px;
  text-shadow: 0 0 30px rgba(255,0,51,0.4);
}
.credits-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: #8A2BE2;
  letter-spacing: 2px;
  margin-top: 4px;
}
.credits-discord {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: #5865F2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* ============ SETTINGS / BLACKLIST ============ */
.blacklist-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: #080808;
  border: 1px solid #151518;
  border-radius: 14px;
  margin-bottom: 8px;
  transition: border-color 0.2s ease;
}
.blacklist-item:hover { border-color: rgba(234,179,8,0.2); }
.blacklist-item-name { font-family: 'Rajdhani', sans-serif; font-size: 0.9rem; color: #ddd; font-weight: 600; }
.blacklist-item-id { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; color: #555; }
.blacklist-remove-btn {
  background: none;
  border: 1px solid rgba(255,0,51,0.15);
  border-radius: 8px;
  padding: 6px 14px;
  color: #FF0033;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;
}
.blacklist-remove-btn:hover { background: rgba(255,0,51,0.1); transform: scale(1.05); }

/* ============ NAV MENU ============ */
.nav-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 14px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: #777;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
  cursor: pointer;
  border: none;
  background: none;
  width: 100%;
  text-align: left;
}
.nav-link:hover {
  background: rgba(138,43,226,0.08);
  color: #fff;
  transform: translateX(4px);
}
.nav-link-icon { width: 20px; height: 20px; }
