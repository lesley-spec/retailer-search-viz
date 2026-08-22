import { useState, useEffect } from "react";
import { DlAiSkeleton } from "../../imports/DlAi/DlAi";

const DESIGN_WIDTH = 1440;

function ScaledSkeleton() {
  const [scale, setScale] = useState(window.innerWidth / DESIGN_WIDTH);
  useEffect(() => {
    const handler = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return (
    <div style={{ width: "100%", minHeight: `${1981 * scale}px` }}>
      <div style={{ width: DESIGN_WIDTH, transformOrigin: "top left", transform: `scale(${scale})` }}>
        <DlAiSkeleton />
      </div>
    </div>
  );
}

export function SkeletonPage() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, overflowY: "auto" }}>
        <ScaledSkeleton />
      </div>
    </div>
  );
}
