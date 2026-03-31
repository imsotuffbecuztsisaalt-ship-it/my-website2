/* ═══════════════════════════════════════
   SPIN BORDER ANIMATION
═══════════════════════════════════════ */
@keyframes spin-border {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

@keyframes perimeter-travel {
  from { stroke-dashoffset: 0; }
  to   { stroke-dashoffset: -2000; }
}

@keyframes glow-color {
  0%   { stroke: #a855f7; filter: drop-shadow(0 0 8px #a855f7) drop-shadow(0 0 16px #a855f780); }
  20%  { stroke: #ef4444; filter: drop-shadow(0 0 8px #ef4444) drop-shadow(0 0 16px #ef444480); }
  40%  { stroke: #3b82f6; filter: drop-shadow(0 0 8px #3b82f6) drop-shadow(0 0 16px #3b82f680); }
  60%  { stroke: #22c55e; filter: drop-shadow(0 0 8px #22c55e) drop-shadow(0 0 16px #22c55e80); }
  80%  { stroke: #ec4899; filter: drop-shadow(0 0 8px #ec4899) drop-shadow(0 0 16px #ec489980); }
  100% { stroke: #a855f7; filter: drop-shadow(0 0 8px #a855f7) drop-shadow(0 0 16px #a855f780); }
}

@keyframes red-beam-travel {
  0%   { left: -20%; }
  100% { left: 110%; }
}

@keyframes red-glow-pulse {
  0%,100% { box-shadow: 0 0 10px rgba(239,68,68,.5), 0 0 20px rgba(239,68,68,.2); }
  50%     { box-shadow: 0 0 20px rgba(239,68,68,.8), 0 0 40px rgba(239,68,68,.4); }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes slide-in-right {
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
}

@keyframes glitch-green {
  0%,85%,100% { text-shadow: 0 0 24px #22c55e99, 0 0 48px #22c55e44; }
  87%  { text-shadow: -3px 0 #22c55e, 3px 0 #4ade80; }
  89%  { text-shadow: 3px 0 #22c55e, -3px 0 #86efac; }
  91%  { text-shadow: -2px 0 #22c55e, 2px 0 #4ade80; }
}

@keyframes glitch-red {
  0%,85%,100% { text-shadow: 0 0 24px #ef444499, 0 0 48px #ef444444; }
  87%  { text-shadow: -3px 0 #ef4444, 3px 0 #f97316; }
  89%  { text-shadow: 3px 0 #ef4444, -3px 0 #fbbf24; }
  91%  { text-shadow: -2px 0 #ef4444, 2px 0 #f97316; }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse-dot {
  0%,100% { opacity: .3; transform: scale(1); }
  50%      { opacity: 1; transform: scale(1.4); }
}

@keyframes search-flash-green {
  0%   { border-color: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,.3); }
  100% { border-color: #1a1a28; box-shadow: none; }
}

/* ═══════════════════════════════════════
   MAIN CUBE CONTAINER
═══════════════════════════════════════ */
.cube-wrapper {
  position: relative;
  border-radius: 20px;
  width: 100%;
  flex: 1;
  min-height: 0;
}

.cube-border {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  border: 1px solid #141428;
  background: rgba(8,8,18,.85);
  pointer-events: none;
}

.cube-perimeter-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
  overflow: visible;
}

.perimeter-beam-primary {
  fill: none;
  stroke-width: 2.5;
  stroke-linecap: round;
  animation: perimeter-travel 8s linear infinite, glow-color 6s linear infinite;
}

.perimeter-beam-secondary {
  fill: none;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-opacity: 0.45;
  animation: perimeter-travel 8s linear infinite 4s, glow-color 6s linear infinite 3s;
}

.cube-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 1rem;
  padding: 1rem;
  height: 100%;
}

/* ═══════════════════════════════════════
   SEARCH BAR
═══════════════════════════════════════ */
.search-wrapper {
  position: relative;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

.search-bar {
  display: flex;
  align-items: center;
  background: #0d0d1a;
  border: 1px solid #1a1a28;
  border-radius: 10px;
  overflow: hidden;
  transition: border .3s, box-shadow .3s;
}

.search-bar.flashing {
  animation: search-flash-green .9s ease forwards;
}

.search-icon-wrap {
  padding: 0 .85rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  padding: .72rem 0;
  background: transparent;
  color: #e2e8f0;
  font-family: 'Rajdhani', sans-serif;
  font-size: .95rem;
  border: none;
  outline: none;
  transition: color .3s;
}

.search-input.green { color: #4ade80; }

.search-input::placeholder { color: #374151; }

.search-btn {
  padding: .7rem 1.5rem;
  background: #dc2626;
  border: none;
  border-radius: 0 9px 9px 0;
  color: #fff;
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: .7rem;
  letter-spacing: .12em;
  cursor: pointer;
  white-space: nowrap;
  transition: background .2s;
  animation: red-glow-pulse 2s ease-in-out infinite;
}
.search-btn:hover { background: #b91c1c; }
.search-btn:disabled { opacity: .6; cursor: not-allowed; }

/* Red sweep beam below search */
.red-beam-line {
  position: relative;
  height: 2px;
  width: 100%;
  overflow: hidden;
  background: rgba(239,68,68,.05);
  flex-shrink: 0;
}

.red-beam-line::before {
  content: '';
  position: absolute;
  top: 0;
  height: 100%;
  width: 15%;
  background: linear-gradient(90deg, transparent, #ef4444, #fca5a5, #ef4444, transparent);
  filter: blur(2px);
  animation: red-beam-travel 2s linear infinite;
}

.red-beam-line::after {
  content: '';
  position: absolute;
  top: 0;
  height: 100%;
  width: 10%;
  background: linear-gradient(90deg, transparent, #dc2626, #ef4444, transparent);
  filter: blur(1px);
  opacity: .55;
  animation: red-beam-travel 2s linear infinite .95s;
}

/* ═══════════════════════════════════════
   STAT CARDS
═══════════════════════════════════════ */
.stat-card {
  background: #0d0d1a;
  border-radius: 12px;
  padding: 1rem;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: .5rem;
  transition: opacity .4s ease, transform .4s ease;
}

.stat-card.hidden {
  opacity: 0;
  transform: translateY(14px);
}

.stat-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.stat-card-top-line {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
}

.stat-card-label {
  display: flex;
  align-items: center;
  gap: .45rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: .6rem;
  letter-spacing: .1em;
  opacity: .85;
}

.stat-card-value {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  font-size: 1.5rem;
  color: #e8e8f0;
  line-height: 1;
  word-break: break-word;
}

.stat-card-value.small { font-size: .92rem; }

.stat-card-placeholder {
  position: absolute;
  bottom: .65rem;
  left: 1rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: .52rem;
  color: #1e1e30;
  letter-spacing: .06em;
}

/* ═══════════════════════════════════════
   HEADER
═══════════════════════════════════════ */
.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .75rem 1.25rem;
  background: #000;
  border-bottom: 1px solid #111120;
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: .6rem;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  text-align: left;
}

.header-title {
  font-family: 'Orbitron', sans-serif;
  font-size: .95rem;
  font-weight: 700;
  color: #e2e8f0;
  letter-spacing: .12em;
  line-height: 1.15;
  margin: 0;
}

.header-tagline {
  font-family: 'JetBrains Mono', monospace;
  font-size: .52rem;
  color: #374151;
  letter-spacing: .06em;
}

/* Hamburger */
.hamburger-btn {
  background: #0d0d1a;
  border: 1px solid #1a1a28;
  border-radius: 8px;
  padding: .5rem .58rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color .2s;
}
.hamburger-btn:hover { border-color: rgba(168,85,247,.4); }
.hamburger-line {
  width: 18px;
  height: 1.5px;
  background: #6b7280;
  border-radius: 1px;
}

/* ═══════════════════════════════════════
   NAV MENU PANEL
═══════════════════════════════════════ */
.nav-overlay {
  position: fixed;
  inset: 0;
  z-index: 199;
  background: rgba(0,0,0,.55);
  backdrop-filter: blur(3px);
  animation: fade-in .2s ease;
}

.nav-panel {
  position: fixed;
  top: 0; right: 0; bottom: 0;
  width: 256px;
  background: #080815;
  border-left: 1px solid #141425;
  z-index: 200;
  display: flex;
  flex-direction: column;
  box-shadow: -16px 0 60px rgba(0,0,0,.8);
  animation: slide-in-right .26s cubic-bezier(.4,0,.2,1);
}

.nav-panel-header {
  padding: 1rem 1.1rem .85rem;
  border-bottom: 1px solid #141425;
  display: flex;
  align-items: center;
  gap: .6rem;
}

.nav-panel-title {
  font-family: 'Orbitron', sans-serif;
  font-size: .85rem;
  font-weight: 700;
  color: #a855f7;
  letter-spacing: .1em;
  margin: 0;
}

.nav-panel-items {
  padding: .6rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: .15rem;
}

.nav-item-btn {
  display: flex;
  align-items: center;
  gap: .7rem;
  padding: .62rem .85rem;
  border-radius: 8px;
  background: transparent;
  border: none;
  color: #6b7280;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 600;
  font-size: .9rem;
  cursor: pointer;
  text-align: left;
  width: 100%;
  transition: all .15s;
}
.nav-item-btn:hover { background: rgba(255,255,255,.04); color: #94a3b8; }
.nav-item-btn.active { background: rgba(168,85,247,.1); color: #e2e8f0; }

.nav-panel-footer {
  padding: .85rem 1.1rem;
  border-top: 1px solid #141425;
  font-family: 'JetBrains Mono', monospace;
  font-size: .58rem;
  color: #1e1e30;
  letter-spacing: .05em;
}

/* ═══════════════════════════════════════
   SUB-PAGE HEADER
═══════════════════════════════════════ */
.sub-header {
  padding-bottom: .85rem;
}

.sub-header-row {
  display: flex;
  align-items: center;
  gap: .85rem;
}

.back-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #111120;
  border: 1px solid #1e1e30;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #6b7280;
  flex-shrink: 0;
  transition: all .15s;
}
.back-btn:hover { border-color: rgba(168,85,247,.4); color: #e2e8f0; }

.sub-header-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #e2e8f0;
  margin: 0;
}

.sub-header-divider {
  height: 1px;
  background: #161625;
  margin-top: .85rem;
  margin-bottom: 1.5rem;
}

/* ═══════════════════════════════════════
   VERDICT OVERLAY
═══════════════════════════════════════ */
.verdict-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(3,3,12,.97);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  animation: fade-in .3s ease;
}

.verdict-card {
  width: 100%;
  max-width: 480px;
  background: #0b0b18;
  border-radius: 16px;
  padding: 2.25rem 2rem;
  animation: fade-up .35s ease;
}

.verdict-pass { border: 1px solid rgba(34,197,94,.25); box-shadow: 0 0 50px rgba(34,197,94,.1); }
.verdict-fail { border: 1px solid rgba(239,68,68,.25); box-shadow: 0 0 50px rgba(239,68,68,.1); }

.verdict-text {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: clamp(2rem,6vw,3rem);
  letter-spacing: .2em;
  text-align: center;
  margin: 1.25rem 0;
  line-height: 1;
}

.verdict-text.pass {
  color: #22c55e;
  animation: glitch-green 4s ease infinite;
}

.verdict-text.fail {
  color: #ef4444;
  animation: glitch-red 4s ease infinite;
}

.verdict-stats-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: .4rem;
  margin-bottom: 1rem;
}

.verdict-stat-cell {
  background: #111120;
  border: 1px solid #1a1a2e;
  border-radius: 7px;
  padding: .45rem .55rem;
}

.verdict-stat-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: .55rem;
  color: #374151;
  letter-spacing: .06em;
}

.verdict-stat-val {
  font-family: 'Orbitron', sans-serif;
  font-size: .82rem;
  font-weight: 700;
  color: #a78bfa;
  margin-top: .1rem;
}

.verdict-reasons { margin-bottom: 1.25rem; }

.verdict-reasons-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: .6rem;
  color: #ef4444;
  letter-spacing: .1em;
  margin-bottom: .4rem;
}

.verdict-reason-row {
  display: flex;
  gap: .4rem;
  padding: .4rem .6rem;
  margin-bottom: .25rem;
  background: rgba(239,68,68,.06);
  border: 1px solid rgba(239,68,68,.18);
  border-left: 3px solid #ef4444;
  border-radius: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: .68rem;
  color: #fca5a5;
  line-height: 1.4;
  animation: fade-up .3s ease both;
}

/* ═══════════════════════════════════════
   FORMS
═══════════════════════════════════════ */
.form-container {
  max-width: 560px;
  animation: fade-up .3s ease;
}

.form-subtitle {
  font-family: 'JetBrains Mono', monospace;
  font-size: .65rem;
  color: #475569;
  margin-bottom: 1.25rem;
  letter-spacing: .04em;
}

.form-field { display: flex; flex-direction: column; gap: .3rem; }

.form-label {
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  font-size: .72rem;
  color: #4b5563;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.form-input, .form-textarea {
  padding: .65rem .85rem;
  background: #0d0d1a;
  color: #e2e8f0;
  border: 1px solid #1e1e2e;
  border-radius: 8px;
  font-family: 'Rajdhani', sans-serif;
  font-size: .95rem;
  outline: none;
  transition: border .2s, box-shadow .2s;
  width: 100%;
}

.form-input:focus, .form-textarea:focus {
  border-color: #6d28d9;
  box-shadow: 0 0 0 2px rgba(109,40,217,.15);
}

.form-textarea { resize: vertical; min-height: 100px; }

.submit-btn {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  padding: .62rem 1.4rem;
  background: #7c3aed;
  border: none;
  border-radius: 20px;
  color: #fff;
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: .72rem;
  letter-spacing: .08em;
  cursor: pointer;
  transition: background .2s;
}
.submit-btn:hover { background: #6d28d9; }

/* ═══════════════════════════════════════
   CREDITS PAGE
═══════════════════════════════════════ */
.credits-card {
  background: #0e0e1c;
  border: 1px solid #1a1a28;
  border-radius: 16px;
  padding: 2.5rem 3rem;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.credits-name {
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  font-weight: 900;
  color: #ef4444;
  letter-spacing: .05em;
  line-height: 1;
  margin: 0;
}

.credits-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: .68rem;
  color: #a855f7;
  margin-top: .3rem;
  letter-spacing: .08em;
}

.credits-divider { width: 100%; height: 1px; background: #1a1a28; }

.credits-discord {
  display: flex;
  align-items: center;
  gap: .45rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: .78rem;
  color: #a855f7;
}

.credits-footer {
  font-family: 'JetBrains Mono', monospace;
  font-size: .6rem;
  color: #1e1e30;
  letter-spacing: .05em;
  margin-top: .25rem;
}

/* ═══════════════════════════════════════
   SETTINGS / BLACKLIST PAGE
═══════════════════════════════════════ */
.blacklist-count {
  display: flex;
  align-items: center;
  gap: .4rem;
  margin-bottom: 1rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a855f7;
  animation: pulse-dot 2s ease infinite;
}

.blacklist-count-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: .68rem;
  color: #475569;
  letter-spacing: .05em;
}

.blacklist-add-row {
  display: flex;
  gap: .55rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.blacklist-add-input {
  padding: .62rem .85rem;
  background: #0d0d1a;
  color: #e2e8f0;
  border: 1px solid #1a1a28;
  border-radius: 8px;
  font-family: 'Rajdhani', sans-serif;
  font-size: .9rem;
  outline: none;
  transition: border .2s;
}
.blacklist-add-input:focus { border-color: #6d28d9; }

.add-btn {
  padding: .62rem 1.25rem;
  background: #7c3aed;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: .72rem;
  cursor: pointer;
  white-space: nowrap;
  transition: background .2s;
}
.add-btn:hover { background: #6d28d9; }

.blacklist-list {
  display: flex;
  flex-direction: column;
  gap: .35rem;
  max-height: calc(100vh - 320px);
  overflow-y: auto;
}

.blacklist-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .65rem .9rem;
  background: #0d0d1a;
  border: 1px solid #161625;
  border-radius: 9px;
  animation: fade-up .25s ease both;
}

.blacklist-row-name {
  font-family: 'Rajdhani', sans-serif;
  font-weight: 600;
  font-size: .9rem;
  color: #d1d5db;
}

.blacklist-row-id {
  font-family: 'JetBrains Mono', monospace;
  font-size: .6rem;
  color: #374151;
  margin-top: .12rem;
}

.remove-btn {
  background: rgba(239,68,68,.1);
  border: 1px solid rgba(239,68,68,.2);
  border-radius: 6px;
  color: #ef4444;
  cursor: pointer;
  padding: .28rem .52rem;
  font-family: 'Rajdhani', sans-serif;
  font-size: .75rem;
  transition: all .15s;
  flex-shrink: 0;
}
.remove-btn:hover { background: rgba(239,68,68,.22); }

/* ═══════════════════════════════════════
   MAIN PAGE LAYOUT
═══════════════════════════════════════ */
.main-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #000;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1rem 1.1rem;
  gap: .85rem;
  overflow: hidden;
  min-height: 0;
}

/* ═══════════════════════════════════════
   SUB-PAGE LAYOUT
═══════════════════════════════════════ */
.sub-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #000;
}

.sub-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.1rem;
}

/* ═══════════════════════════════════════
   VERDICT USER ROW
═══════════════════════════════════════ */
.verdict-user-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.verdict-avatar {
  width: 54px;
  height: 54px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.verdict-username {
  font-family: 'Orbitron', sans-serif;
  font-size: .88rem;
  font-weight: 700;
  color: #94a3b8;
}

.verdict-userid {
  font-family: 'JetBrains Mono', monospace;
  font-size: .6rem;
  color: #374151;
  margin-top: .2rem;
}

.verdict-back-btn {
  padding: .62rem 1.5rem;
  background: transparent;
  border: 1px solid #1e1e30;
  border-radius: 8px;
  color: #475569;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 600;
  font-size: .85rem;
  cursor: pointer;
  transition: all .18s;
}
.verdict-back-btn:hover { border-color: rgba(168,85,247,.5); color: #e2e8f0; }

/* ═══════════════════════════════════════
   STATUS MESSAGES
═══════════════════════════════════════ */
.status-ok {
  padding: .55rem .85rem;
  border-radius: 7px;
  background: rgba(34,197,94,.07);
  border: 1px solid rgba(34,197,94,.25);
  color: #86efac;
  font-family: 'JetBrains Mono', monospace;
  font-size: .72rem;
}

.status-err {
  padding: .5rem .8rem;
  background: rgba(239,68,68,.06);
  border: 1px solid rgba(239,68,68,.2);
  border-radius: 7px;
  color: #fca5a5;
  font-family: 'JetBrains Mono', monospace;
  font-size: .7rem;
}

/* Spinner */
.spinner {
  width: 13px; height: 13px;
  border: 2px solid #374151;
  border-top-color: #a855f7;
  border-radius: 50%;
  animation: spin .6s linear infinite;
}
