import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import InformationPanel from "./components/InformationPanel.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import SceneErrorBoundary from "./components/SceneErrorBoundary.jsx";
import TraditionalPortfolio from "./components/TraditionalPortfolio.jsx";
import WelcomeOverlay from "./components/WelcomeOverlay.jsx";
import WorkspaceHUD from "./components/WorkspaceHUD.jsx";
import { skillGroups } from "../data/skills.js";

const WorkspaceScene = lazy(() => import("./three/WorkspaceScene.jsx"));

const navPanels = ["about", "projects", "skills", "experience", "contact"];

export default function PortfolioApp() {
  const [webglAvailable, setWebglAvailable] = useState(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [traditional, setTraditional] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(skillGroups[0].id);
  const [selectedExperience, setSelectedExperience] = useState("cipl");
  const [selectedPersonal, setSelectedPersonal] = useState("coffee");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const shouldReduceMotion = useReducedMotion();
  const audioContextRef = useRef(null);
  const hudWrapperRef = useRef(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const supported = Boolean(
        window.WebGL2RenderingContext && canvas.getContext("webgl2"),
      );
      canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
      setWebglAvailable(supported);
    } catch (error) {
      console.error("WebGL capability detection failed.", error);
      setWebglAvailable(false);
    }
  }, []);

  useEffect(() => {
    const updateFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    if (hudWrapperRef.current) hudWrapperRef.current.inert = welcomeOpen;
  }, [welcomeOpen]);

  const playUiSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        setStatusMessage("Interface sound is unavailable in this browser.");
        return;
      }
      const context = audioContextRef.current || new AudioContextClass();
      audioContextRef.current = context;
      if (context.state === "suspended") void context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(660, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.07);
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.15);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.16);
    } catch (error) {
      console.error("Unable to play the interface sound.", error);
      setStatusMessage("Interface sound couldn’t be played.");
    }
  }, [soundEnabled]);

  useEffect(() => () => {
    if (audioContextRef.current) void audioContextRef.current.close();
  }, []);

  const selectPanel = useCallback((panel, itemId) => {
    setActivePanel(panel);
    setWelcomeOpen(false);
    if (panel === "skills" && itemId) setSelectedSkill(itemId);
    if (panel === "experience" && itemId) setSelectedExperience(itemId);
    if (panel === "personal" && itemId) setSelectedPersonal(itemId);
    setStatusMessage("");
    playUiSound();
  }, [playUiSound]);

  const resetWorkspace = useCallback(() => {
    setActivePanel(null);
    setWelcomeOpen(false);
    setStatusMessage("");
  }, []);

  const navigate = useCallback((panel) => {
    if (navPanels.includes(panel)) selectPanel(panel);
  }, [selectPanel]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (
        target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      );
      if (typing) return;
      if (event.key === "Escape" && activePanel) {
        resetWorkspace();
        return;
      }
      if (event.key.toLowerCase() === "r" && !traditional) {
        resetWorkspace();
        return;
      }
      const panelIndex = Number(event.key) - 1;
      if (panelIndex >= 0 && panelIndex < navPanels.length && !traditional) {
        navigate(navPanels[panelIndex]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePanel, navigate, resetWorkspace, traditional]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen could not be toggled.", error);
      setStatusMessage("Fullscreen isn’t available in this browser.");
    }
  };

  if (traditional || webglAvailable === false) {
    return (
      <TraditionalPortfolio
        onBackToWorkspace={() => {
          setTraditional(false);
          setSceneReady(false);
          setWelcomeOpen(false);
        }}
        fallback={webglAvailable === false}
      />
    );
  }

  if (webglAvailable === null) return <LoadingScreen />;

  return (
    <main className="portfolio-experience" id="workspace">
      <Suspense fallback={null}>
        <SceneErrorBoundary onFailure={() => setWebglAvailable(false)}>
          <WorkspaceScene
            onReady={() => setSceneReady(true)}
            onSelect={selectPanel}
            focusId={activePanel}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        </SceneErrorBoundary>
      </Suspense>
      {!sceneReady && <LoadingScreen />}
      {sceneReady && (
        <>
          <div ref={hudWrapperRef} aria-hidden={welcomeOpen}>
            <WorkspaceHUD
              activePanel={activePanel}
              statusMessage={statusMessage}
              soundEnabled={soundEnabled}
              fullscreen={fullscreen}
              onNavigate={navigate}
              onReset={resetWorkspace}
              onToggleSound={() => setSoundEnabled((enabled) => !enabled)}
              onToggleFullscreen={toggleFullscreen}
              onTraditional={() => setTraditional(true)}
            />
          </div>
          <AnimatePresence>
            {welcomeOpen && (
              <WelcomeOverlay
                onExplore={() => setWelcomeOpen(false)}
                onTraditional={() => setTraditional(true)}
              />
            )}
            {activePanel && (
              <InformationPanel
                panel={activePanel}
                onClose={resetWorkspace}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
                selectedExperience={selectedExperience}
                onSelectExperience={setSelectedExperience}
                selectedPersonal={selectedPersonal}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  );
}
