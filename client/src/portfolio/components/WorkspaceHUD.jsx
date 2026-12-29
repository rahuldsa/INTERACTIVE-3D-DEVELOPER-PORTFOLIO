import {
  BookOpen,
  Maximize,
  Minimize,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";

const navigation = [
  ["about", "About"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export default function WorkspaceHUD({
  activePanel,
  statusMessage,
  soundEnabled,
  fullscreen,
  onNavigate,
  onReset,
  onToggleSound,
  onToggleFullscreen,
  onTraditional,
}) {
  return (
    <div className="workspace-hud">
      <header className="hud-header">
        <a className="hud-brand" href="#workspace" onClick={onReset} aria-label="Rahul Gupta workspace home">
          <span className="brand-monogram">RG</span>
          <span><b>RAHUL GUPTA</b><small>DEVELOPER / CREATIVE TECHNOLOGIST</small></span>
        </a>
        <div className="hud-location" aria-live="polite">
          <span className="status-light" />
          {activePanel ? activePanel.toUpperCase() : "WORKSPACE / OVERVIEW"}
        </div>
        <div className="hud-tools" aria-label="Workspace controls">
          <button type="button" onClick={onToggleSound} aria-pressed={soundEnabled} aria-label={soundEnabled ? "Mute interface sounds" : "Enable interface sounds"} title={soundEnabled ? "Mute sounds" : "Enable sounds"}>
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <button type="button" onClick={onReset} aria-label="Reset camera" title="Reset camera">
            <RotateCcw size={16} />
          </button>
          <button type="button" onClick={onToggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"} title={fullscreen ? "Exit fullscreen" : "Fullscreen"}>
            {fullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
          </button>
          <button className="traditional-shortcut" type="button" onClick={onTraditional}>
            <BookOpen size={15} /> 2D portfolio
          </button>
        </div>
      </header>

      <nav className="workspace-nav" aria-label="Portfolio navigation">
        <button type="button" className={!activePanel ? "is-active" : ""} onClick={onReset} aria-pressed={!activePanel}>Home</button>
        {navigation.map(([id, label]) => (
          <button type="button" key={id} className={activePanel === id ? "is-active" : ""} onClick={() => onNavigate(id)} aria-pressed={activePanel === id}>
            {label}
          </button>
        ))}
      </nav>

      <div className="hud-hint" aria-live="polite">
        <span className="hint-key">DRAG</span> Look around
        <i />
        <span className="hint-key">ESC</span> Close panel
        {statusMessage && <span className="hud-status">{statusMessage}</span>}
      </div>
    </div>
  );
}
