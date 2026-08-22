import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence } from "motion/react";
import DashboardDefaultByPartner from "../../imports/DashboardDefaultByPartner/index";
import AskImpactBubble from "../../imports/AskImpactBubble7/AskImpactBubble7";
import { AIModal, DockMode } from "./AIModal";
import { ExploreAIModal } from "./ExploreAIModal";

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 1469;

function ScaledDashboard({ onClick }: { onClick: (e: React.MouseEvent) => void }) {
  const [scale, setScale] = useState(window.innerWidth / DESIGN_WIDTH);

  useEffect(() => {
    const handler = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return (
    <div
      style={{ width: "100%", minHeight: `${DESIGN_HEIGHT * scale}px`, position: "relative" }}
      onClick={onClick}
    >
      <div
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transformOrigin: "top left",
          transform: `scale(${scale})`,
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <DashboardDefaultByPartner />
      </div>
    </div>
  );
}

export function DashboardView() {
  const navigate = useNavigate();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [dockMode, setDockMode] = useState<DockMode>("floating");
  const [scale, setScale] = useState(window.innerWidth / DESIGN_WIDTH);

  useEffect(() => {
    const handler = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Event delegation: detect clicks on the "Explore with AI" AI Activation Button
  const handleDashboardClick = (e: React.MouseEvent) => {
    const target = e.target as Element;
    if (target.closest('[data-name="AI Activation Button"]')) {
      setExploreOpen(true);
    }
  };

  // When user picks "Build a dashboard" in the Explore modal → switch to dark build modal
  const handleBuildDashboard = () => {
    setExploreOpen(false);
    setAiOpen(true);
  };

  const handleClose = () => {
    setAiOpen(false);
    setDockMode("floating");
  };

  const showFloatingButton = !exploreOpen && !aiOpen;

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", position: "relative", background: "#121212" }}>
      {/* Scrollable dashboard with click delegation */}
      <div style={{ position: "absolute", inset: 0, overflowY: "auto" }}>
        <ScaledDashboard onClick={handleDashboardClick} />
      </div>

      {/* AI floating button — hidden when either modal is open */}
      {showFloatingButton && (
        <button
          onClick={() => setAiOpen(true)}
          aria-label="Open AI assistant"
          style={{
            position: "fixed",
            bottom: Math.max(16, 40 * scale),
            right: Math.max(16, 40 * scale),
            width: 48,
            height: 48,
            background: "none",
            border: "none",
            cursor: "pointer",
            zIndex: 100,
            padding: 0,
            outline: "none",
          }}
        >
          <AskImpactBubble />
        </button>
      )}

      {/* Explore with AI modal (light theme, pre-build flow) */}
      <AnimatePresence>
        {exploreOpen && (
          <ExploreAIModal
            onClose={() => setExploreOpen(false)}
            onBuildDashboard={handleBuildDashboard}
          />
        )}
      </AnimatePresence>

      {/* Build modal (dark theme, starts the building sequence) */}
      <AnimatePresence>
        {aiOpen && (
          <AIModal
            onClose={handleClose}
            onViewDashboard={() => { setAiOpen(false); navigate("/report"); }}
            dockMode={dockMode}
            onDockChange={setDockMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
