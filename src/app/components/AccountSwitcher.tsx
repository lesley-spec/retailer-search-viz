import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { useProgram, type WrapProgram } from "../programContext";
import { COMPLETED_CAMPAIGN_LISTING } from "../pages/campaignReportData";

function monogram(name: string) {
  const parts = name.replace(/,/g, "").trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function monogramColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  const hues = [210, 195, 160, 340, 25, 280, 145, 5];
  const hue = hues[Math.abs(hash) % hues.length];
  return `hsl(${hue} 42% 42%)`;
}

function campaignBelongsToProgram(campaignId: string | undefined, programId: number) {
  if (!campaignId) return false;
  return COMPLETED_CAMPAIGN_LISTING.some(
    (row) => row.id === campaignId && row.programId === programId,
  );
}

export function AccountSwitcher() {
  const navigate = useNavigate();
  const location = useLocation();
  const { programs, selectedProgram, setSelectedProgramId } = useProgram();
  const [open, setOpen] = useState(false);
  const [hoverAdvertiserId, setHoverAdvertiserId] = useState(selectedProgram.advertiserId);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setHoverAdvertiserId(selectedProgram.advertiserId);
  }, [open, selectedProgram.advertiserId]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const accounts = useMemo(() => {
    const map = new Map<number, { advertiserId: number; advertiserName: string; programs: WrapProgram[] }>();
    for (const p of programs) {
      const cur = map.get(p.advertiserId);
      if (cur) cur.programs.push(p);
      else map.set(p.advertiserId, {
        advertiserId: p.advertiserId,
        advertiserName: p.advertiserName,
        programs: [p],
      });
    }
    return [...map.values()];
  }, [programs]);

  const hoveredAccount =
    accounts.find((a) => a.advertiserId === hoverAdvertiserId) ?? accounts[0];

  const selectProgram = (programId: number) => {
    setSelectedProgramId(programId);
    setOpen(false);

    const wrapMatch = location.pathname.match(/^\/reports\/campaign-(wrap|performance)\/([^/]+)/);
    if (wrapMatch) {
      const campaignId = wrapMatch[2];
      if (!campaignBelongsToProgram(campaignId, programId)) {
        navigate("/campaigns", { replace: true, state: { tab: "completed", programSwitched: true } });
        return;
      }
    }

    /* Always refresh Campaign Manager listing when switching brands */
    if (location.pathname === "/campaigns" || location.pathname.startsWith("/campaigns/")) {
      navigate("/campaigns", { replace: true, state: { tab: "completed", programSwitched: true } });
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex max-w-[320px] items-center gap-2 rounded-full py-1 pl-1 pr-3 outline-none transition-opacity hover:opacity-90"
        style={{ background: "var(--card)" }}
      >
        <div
          className="flex size-8 shrink-0 items-center justify-center rounded-full font-['Sarabun',sans-serif] text-[12px] text-white"
          style={{
            background: monogramColor(selectedProgram.advertiserName),
            fontWeight: 600,
          }}
        >
          {monogram(selectedProgram.advertiserName)}
        </div>
        <div className="min-w-0 flex-1 text-left">
          <p
            className="truncate font-['Sarabun',sans-serif] text-[14px] leading-[18px]"
            style={{
              color: "var(--sidebar-foreground)",
              fontWeight: "var(--font-weight-medium)",
            }}
          >
            {selectedProgram.advertiserName}
          </p>
          <p
            className="truncate font-['Sarabun',sans-serif] text-[10px] leading-[13px]"
            style={{ color: "var(--muted-foreground)" }}
          >
            {selectedProgram.programName}
          </p>
        </div>
        <ChevronDown
          className="size-[14px] shrink-0 transition-transform"
          style={{
            color: "var(--sidebar-foreground)",
            transform: open ? "rotate(180deg)" : undefined,
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+8px)] z-50 flex overflow-hidden shadow-[var(--elevation-sm)]"
          style={{
            width: 520,
            maxWidth: "min(520px, calc(100vw - 24px))",
            borderRadius: "var(--radius)",
            border: "1px solid var(--border)",
            background: "var(--card)",
          }}
        >
          {/* Accounts (brands) */}
          <div className="flex w-[250px] shrink-0 flex-col" style={{ borderRight: "1px solid var(--border)" }}>
            <div
              className="px-[15px] py-2 font-['Sarabun',sans-serif] text-[14px] leading-[18px] text-foreground"
              style={{ fontWeight: 600, borderBottom: "1px solid var(--border)" }}
            >
              Accounts
            </div>
            <div className="max-h-[360px] overflow-y-auto">
              {accounts.map((account) => {
                const selected = account.advertiserId === selectedProgram.advertiserId;
                const hovered = account.advertiserId === hoveredAccount.advertiserId;
                return (
                  <button
                    key={account.advertiserId}
                    type="button"
                    className="flex w-full items-center gap-2 px-4 py-2 text-left transition-colors"
                    style={{
                      background: hovered || selected ? "var(--muted)" : "transparent",
                    }}
                    onMouseEnter={() => setHoverAdvertiserId(account.advertiserId)}
                    onFocus={() => setHoverAdvertiserId(account.advertiserId)}
                    onClick={() => {
                      const first = account.programs[0];
                      if (first) selectProgram(first.programId);
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <div
                        className="truncate font-['Sarabun',sans-serif] text-[14px] leading-[18px] text-foreground"
                        style={{ fontWeight: 600 }}
                      >
                        {account.advertiserName}
                      </div>
                      <div
                        className="font-['Sarabun',sans-serif] text-[13px] text-muted-foreground"
                      >
                        {account.advertiserId}
                      </div>
                    </div>
                    <ChevronRight className="size-3 shrink-0 text-muted-foreground" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Programs */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div
              className="px-[15px] py-2 font-['Sarabun',sans-serif] text-[14px] leading-[18px] text-foreground"
              style={{ fontWeight: 600, borderBottom: "1px solid var(--border)" }}
            >
              Programs
            </div>
            <div className="flex flex-1 flex-col pt-4">
              <div className="px-4 pb-2 font-['Sarabun',sans-serif] text-[8px] uppercase tracking-[0.4px] text-muted-foreground">
                Active
              </div>
              <div className="max-h-[280px] overflow-y-auto pb-2">
                {hoveredAccount.programs.map((program) => {
                  const active = program.programId === selectedProgram.programId;
                  return (
                    <button
                      key={program.programId}
                      type="button"
                      role="option"
                      aria-selected={active}
                      className="flex w-full items-center gap-3 px-4 py-2 text-left transition-colors"
                      style={{
                        background: active ? "var(--muted)" : "transparent",
                      }}
                      onClick={() => selectProgram(program.programId)}
                    >
                      <div className="min-w-0 flex-1">
                        <div
                          className="truncate font-['Sarabun',sans-serif] text-[14px] text-foreground"
                          style={{ fontWeight: 600 }}
                        >
                          {program.programName}
                        </div>
                        <div className="font-['Sarabun',sans-serif] text-[13px] text-muted-foreground">
                          {program.programId} · Creator · {program.completedCount} completed
                        </div>
                      </div>
                      {active && <Check className="size-4 shrink-0 text-foreground" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
