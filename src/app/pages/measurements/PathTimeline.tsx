import type { PathNode } from "../../data/conversionPaths";

function CursorIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M4 3l16 11-7 1.5 5 8-3 1.5-5-8.5-6 4V3z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="white"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
    </svg>
  );
}

function PathNodeView({ node }: { node: PathNode }) {
  if (node.isSale) {
    return (
      <div className="path-tl-node" style={{ color: "#10B981" }} title={node.tooltip}>
        <div className="path-tl-label-wrap">
          <span className="path-tl-sale-badge">SALE</span>
        </div>
        <div className="path-tl-stem up" style={{ color: "#64748B" }} />
        <div className="path-tl-circle success">
          <CheckIcon />
        </div>
        <div className="path-tl-time" style={{ color: "#64748B" }}>
          Conversion
        </div>
        <div className="path-tl-desc" style={{ color: "#64748B" }}>
          {node.desc}
        </div>
      </div>
    );
  }

  if (node.isCitation) {
    const strength = node.strength ?? 0;
    const labelText = node.hideStrength
      ? node.isWinner
        ? `${node.name} (Winner)`
        : node.name
      : node.isWinner
        ? `${node.name} (Winner - ${strength}%)`
        : `${node.name} (${strength}%)`;
    const badgeStyle = node.isWinner
      ? {
          background: "linear-gradient(135deg, #EC4899, #F59E0B)",
          border: "1px solid #F59E0B",
          boxShadow: "0 0 10px rgba(245, 158, 11, 0.4)",
          fontWeight: 700 as const,
        }
      : {
          background: "linear-gradient(135deg, #A855F7, #EC4899)",
          border: "1px solid rgba(255,255,255,0.2)",
        };
    const circleExtra = node.isWinner
      ? {
          background: "linear-gradient(135deg, #EC4899, #F59E0B)",
          boxShadow: "0 0 12px rgba(245, 158, 11, 0.6)",
        }
      : {};

    return (
      <div className="path-tl-node" style={{ color: node.color }} title={node.tooltip}>
        <div className="path-tl-label-wrap" style={{ bottom: 68 + strength }}>
          <span className="path-tl-label-badge" style={badgeStyle}>
            {labelText}
          </span>
        </div>
        <div
          className="path-tl-citation-stem"
          style={{
            height: strength,
            background: `linear-gradient(to top, var(--border, #E2E8F0), ${node.color})`,
          }}
        />
        <div className="path-tl-stem up" style={{ bottom: 36 + strength }} />
        <div
          className="path-tl-circle citation"
          style={{ transform: `translateY(-${strength}px)`, zIndex: 3, ...circleExtra }}
        >
          <QuoteIcon />
        </div>
        <div className="path-tl-stem down" style={{ height: 18 }} />
        <div className="path-tl-time">{node.time}</div>
        <div className="path-tl-desc">{node.desc}</div>
      </div>
    );
  }

  return (
    <div className="path-tl-node" style={{ color: node.color }} title={node.tooltip}>
      <div className="path-tl-label-wrap">
        {node.isBadge ? (
          <span className="path-tl-label-badge" style={{ background: node.color }}>
            {node.name}
          </span>
        ) : (
          <span className="path-tl-label">{node.name}</span>
        )}
      </div>
      <div className="path-tl-stem up" />
      <div className="path-tl-circle" style={{ background: node.color }}>
        <CursorIcon />
      </div>
      <div className="path-tl-stem down" />
      <div className="path-tl-time">{node.time}</div>
      <div className="path-tl-desc">{node.desc}</div>
    </div>
  );
}

export function PathTimeline({
  nodes,
  tall = false,
}: {
  nodes: PathNode[];
  tall?: boolean;
}) {
  return (
    <div className={`path-tl-viz${tall ? " tall" : ""}`}>
      <style>{PATH_TIMELINE_CSS}</style>
      <div className="path-tl-line" />
      {nodes.map((node, i) => (
        <PathNodeView key={`${node.name}-${node.time}-${i}`} node={node} />
      ))}
    </div>
  );
}

const PATH_TIMELINE_CSS = `
.path-tl-viz {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  padding: 80px 20px 60px;
  margin-top: 10px;
  margin-bottom: 10px;
  min-height: 180px;
  overflow-x: auto;
}
.path-tl-viz.tall {
  min-height: 280px;
  padding: 120px 20px 60px;
}
.path-tl-line {
  position: absolute;
  left: 60px;
  right: 60px;
  top: 50%;
  transform: translateY(-50%);
  height: 2px;
  background: var(--border, #E2E8F0);
  z-index: 1;
}
.path-tl-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  flex: 1;
  min-width: 100px;
}
.path-tl-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  cursor: default;
  position: relative;
}
.path-tl-circle.success {
  background: #10B981 !important;
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3);
}
.path-tl-circle.citation {
  background: linear-gradient(135deg, #A855F7, #EC4899) !important;
  box-shadow: 0 0 10px rgba(168, 85, 247, 0.4);
  border: 2px solid var(--card, #fff);
}
.path-tl-stem {
  position: absolute;
  width: 1px;
  background-color: currentColor;
  opacity: 0.45;
}
.path-tl-stem.up {
  bottom: 36px;
  height: 28px;
}
.path-tl-stem.down {
  top: 36px;
  height: 18px;
}
.path-tl-citation-stem {
  position: absolute;
  bottom: 18px;
  width: 2px;
  opacity: 0.5;
  z-index: 1;
}
.path-tl-label-wrap {
  position: absolute;
  bottom: 68px;
  text-align: center;
  white-space: nowrap;
}
.path-tl-label {
  font-family: Sarabun, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: inherit;
}
.path-tl-label-badge {
  color: white;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: Sarabun, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  display: inline-block;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.path-tl-time {
  position: absolute;
  top: 46px;
  font-family: Sarabun, sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: inherit;
}
.path-tl-desc {
  position: absolute;
  top: 62px;
  font-family: Sarabun, sans-serif;
  font-size: 10px;
  font-weight: 500;
  color: var(--muted-foreground, #64748B);
  white-space: nowrap;
  text-align: center;
}
.path-tl-sale-badge {
  border: 1px solid var(--border, #E2E8F0);
  background: var(--card, #fff);
  color: var(--foreground, #121212);
  padding: 3px 10px;
  font-family: Sarabun, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  display: inline-block;
  border-radius: 2px;
}
`;
