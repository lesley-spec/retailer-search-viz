import { Outlet, useNavigate, useLocation } from "react-router";

const VIEWS = [
  { path: "/", label: "Dashboard" },
  { path: "/report", label: "Report" },
  { path: "/skeleton", label: "Skeleton" },
  { path: "/personas", label: "Personas" },
  { path: "/wireframe", label: "Wireframe" },
];

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <div style={{
        position: "fixed", top: 12, left: "50%", transform: "translateX(-50%)",
        zIndex: 9999, display: "flex", gap: 4,
        background: "rgba(18,19,22,0.85)", backdropFilter: "blur(8px)",
        borderRadius: 9999, padding: "4px 6px",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
      }}>
        {VIEWS.map(({ path, label }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              style={{
                padding: "5px 14px", borderRadius: 9999, border: "none", cursor: "pointer",
                fontFamily: "Sarabun, sans-serif", fontSize: 12, fontWeight: 600,
                background: active ? "#625DF5" : "none",
                color: active ? "#fff" : "rgba(255,255,255,0.5)",
                transition: "all 0.15s",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
      <Outlet />
    </>
  );
}
