import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import DlAiImport from "../../imports/DlAi/DlAi";
import AskImpactBubble from "../../imports/AskImpactBubble7/AskImpactBubble7";
import { AIModal, DockMode } from "./AIModal";

const DESIGN_WIDTH = 1440;

function ScaledReport() {
  const [scale, setScale] = useState(window.innerWidth / DESIGN_WIDTH);
  useEffect(() => {
    const handler = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return (
    <div style={{ width: "100%", minHeight: `${1981 * scale}px` }}>
      <div style={{ width: DESIGN_WIDTH, transformOrigin: "top left", transform: `scale(${scale})` }}>
        <DlAiImport />
      </div>
    </div>
  );
}

export function ReportPage() {
  const navigate = useNavigate();
  const [aiOpen, setAiOpen] = useState(false);
  const [dockMode, setDockMode] = useState<DockMode>("floating");

  const handleClose = () => {
    setAiOpen(false);
    setDockMode("floating");
  };

  const showFloatingButton = !aiOpen || dockMode === "floating";

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, overflowY: "auto" }}>
        <ScaledReport />
      </div>

      {showFloatingButton && (
        <button
          onClick={() => setAiOpen(true)}
          style={{
            position: "fixed", bottom: 20, right: 20,
            width: 48, height: 48,
            background: "none", border: "none",
            cursor: "pointer", zIndex: 100, padding: 0, outline: "none",
          }}
        >
          <AskImpactBubble />
        </button>
      )}

      <AnimatePresence>
        {aiOpen && (
          <AIModal
            onClose={handleClose}
            onViewDashboard={() => { setAiOpen(false); navigate("/"); }}
            dockMode={dockMode}
            onDockChange={setDockMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
