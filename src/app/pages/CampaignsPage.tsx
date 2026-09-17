import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ReportSearchInput, ReportSelect } from "../components/ReportPageShell";
import { COMPLETED_CAMPAIGN_LISTING } from "./campaignReportData";
import { useProgram } from "../programContext";

import campaign1 from "../../assets/campaign-manager/campaign-1.jpg";
import campaign2 from "../../assets/campaign-manager/campaign-2.png";
import campaign3 from "../../assets/campaign-manager/campaign-3.png";
import campaign4 from "../../assets/campaign-manager/campaign-4.png";
import campaign5 from "../../assets/campaign-manager/campaign-5.png";
import iconInstagramLogo from "../../assets/campaign-manager/instagram-logo.svg";
import iconYoutube from "../../assets/campaign-manager/youtube.svg";
import iconTiktok from "../../assets/campaign-manager/tiktok.svg";
import iconWeb from "../../assets/campaign-manager/web.svg";
import iconFacebook from "../../assets/campaign-manager/facebook.svg";
import iconSortDown from "../../assets/campaign-manager/sort-down.svg";
import iconGrid from "../../assets/campaign-manager/grid-view.svg";
import iconList from "../../assets/campaign-manager/list-view.svg";
import iconMore from "../../assets/campaign-manager/more.svg";

type CampaignTab = "active" | "drafts" | "completed";
type Platform = "instagram" | "youtube" | "tiktok" | "web" | "facebook";
type ViewMode = "list" | "grid";

interface CampaignRow {
  id: string;
  name: string;
  image: string;
  platforms: Platform[];
  timeline: string;
  budgetSpent: number;
  budgetTotal: number;
  applied: number;
  invited: number;
  inNegotiation: number;
  hired: number;
  tasks: number;
  status: CampaignTab;
  partner: string;
  type: string;
  programId?: number;
}

const FALLBACK_IMAGES = [campaign1, campaign2, campaign3, campaign4, campaign5];

function fallbackImage(id: string) {
  const n = Number(id) || id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return FALLBACK_IMAGES[Math.abs(n) % FALLBACK_IMAGES.length];
}

function toPlatforms(raw: string[]): Platform[] {
  const allowed: Platform[] = ["instagram", "youtube", "tiktok", "web", "facebook"];
  const out = raw.filter((p): p is Platform => allowed.includes(p as Platform));
  return out.length ? out : ["instagram"];
}

const IG_GRADIENT =
  "linear-gradient(224.31deg, rgb(97, 10, 158) 2.67%, rgb(120, 48, 137) 20.39%, rgb(177, 5, 154) 37.79%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.27%, rgb(232, 73, 88) 80.65%, rgb(242, 123, 64) 91.22%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)";

const MOCK_CAMPAIGNS: CampaignRow[] = [
  {
    id: "c1",
    name: "Holiday Campaign",
    image: campaign1,
    platforms: ["youtube", "web"],
    timeline: "Evergreen",
    budgetSpent: 23600,
    budgetTotal: 45000,
    applied: 194,
    invited: 16,
    inNegotiation: 8,
    hired: 41,
    tasks: 156,
    status: "active",
    partner: "Creator Collective",
    type: "Always-on",
  },
  {
    id: "c2",
    name: "#Summer - Workout Outfit Trends",
    image: campaign2,
    platforms: ["instagram", "youtube", "tiktok"],
    timeline: "Evergreen",
    budgetSpent: 31200,
    budgetTotal: 45000,
    applied: 248,
    invited: 22,
    inNegotiation: 12,
    hired: 58,
    tasks: 203,
    status: "active",
    partner: "FitLife Media",
    type: "Seasonal",
  },
  {
    id: "c3",
    name: "Review Your Top Island Getaways",
    image: campaign3,
    platforms: ["web"],
    timeline: "Jul 25, 2022 - Sep 25, 2022",
    budgetSpent: 18940,
    budgetTotal: 32000,
    applied: 112,
    invited: 9,
    inNegotiation: 4,
    hired: 27,
    tasks: 98,
    status: "active",
    partner: "Travel Buzz",
    type: "Seasonal",
  },
  {
    id: "c4",
    name: "Back to School Essentials",
    image: campaign4,
    platforms: ["instagram", "tiktok", "youtube"],
    timeline: "Jul 25, 2022 - Sep 25, 2022",
    budgetSpent: 27450,
    budgetTotal: 50000,
    applied: 301,
    invited: 34,
    inNegotiation: 15,
    hired: 72,
    tasks: 241,
    status: "active",
    partner: "Campus Creators",
    type: "Seasonal",
  },
  {
    id: "c5",
    name: "Fall Layering Lookbook",
    image: campaign5,
    platforms: ["instagram", "tiktok"],
    timeline: "Draft",
    budgetSpent: 0,
    budgetTotal: 28000,
    applied: 0,
    invited: 0,
    inNegotiation: 0,
    hired: 0,
    tasks: 12,
    status: "drafts",
    partner: "Style Edit",
    type: "Seasonal",
  },
  {
    id: "c6",
    name: "Creator Seed — Q4 Brief",
    image: campaign1,
    platforms: ["youtube", "instagram"],
    timeline: "Draft",
    budgetSpent: 0,
    budgetTotal: 15000,
    applied: 0,
    invited: 4,
    inNegotiation: 0,
    hired: 0,
    tasks: 6,
    status: "drafts",
    partner: "Creator Collective",
    type: "Always-on",
  },
];

const COMPLETED_FROM_WRAP: CampaignRow[] = COMPLETED_CAMPAIGN_LISTING.map((row) => ({
  id: row.id,
  name: row.name,
  image: row.image || fallbackImage(row.id),
  platforms: toPlatforms(row.platforms),
  timeline: row.timeline,
  budgetSpent: row.budgetSpent,
  budgetTotal: row.budgetTotal,
  applied: row.applied,
  invited: row.invited,
  inNegotiation: row.inNegotiation,
  hired: row.hired,
  tasks: row.tasks,
  status: "completed" as const,
  partner: row.partner,
  type: row.type,
  programId: row.programId,
}));

const MOCK_AND_COMPLETED: CampaignRow[] = [...MOCK_CAMPAIGNS, ...COMPLETED_FROM_WRAP];

const TABS: { id: CampaignTab; label: string }[] = [
  { id: "active", label: "Active" },
  { id: "drafts", label: "Drafts" },
  { id: "completed", label: "Completed" },
];

const ACTIVE_ROW_MENU = [
  "Edit",
  "Manage Payments",
  "Pause New Applications",
  "Copy Invite Link",
  "Complete",
  "Duplicate",
];

const COMPLETED_ROW_MENU = [
  "Duplicate",
  "Download Assets",
  "Archive",
];

function fmtMoney(v: number) {
  return "$" + v.toLocaleString("en-US");
}

function RowHoverActions({
  campaignId,
  status,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}: {
  campaignId: string;
  status: CampaignTab;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}) {
  const navigate = useNavigate();
  const isCompleted = status === "completed";
  const menuItems = isCompleted ? COMPLETED_ROW_MENU : ACTIVE_ROW_MENU;

  return (
    <div
      className={`absolute inset-y-0 right-0 z-10 flex items-center justify-end gap-[8px] px-[8px] transition-opacity ${
        menuOpen
          ? "opacity-100"
          : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"
      }`}
      style={{
        background:
          "linear-gradient(to left, var(--card) 45%, color-mix(in srgb, var(--card) 0%, transparent) 100%)",
        minWidth: isCompleted ? "354px" : "280px",
      }}
    >
      {isCompleted ? (
        <>
          <Button
            size="sm"
            className="h-[32px] rounded-button px-[16px]"
            onClick={() => navigate(`/reports/campaign-performance/${campaignId}`)}
          >
            View Performance
          </Button>
          <button
            type="button"
            className="inline-flex h-[32px] min-w-[65px] items-center justify-center rounded-button px-[16px] font-['Sarabun',sans-serif] text-foreground hover:bg-muted"
            style={{ fontSize: "14px", fontWeight: 600, lineHeight: "18px" }}
            onClick={() => navigate(`/reports/campaign-wrap/${campaignId}`)}
          >
            View Wrap Report
          </button>
        </>
      ) : (
        <Button
          size="sm"
          className="h-[32px] rounded-button px-[16px]"
          onClick={() => navigate(`/reports/campaign-performance/${campaignId}`)}
        >
          Manage Campaign
        </Button>
      )}
      <div className="relative">
        <button
          type="button"
          aria-label="More actions"
          className="inline-flex size-[32px] items-center justify-center rounded-button border border-border bg-muted hover:bg-muted/80"
          onClick={onToggleMenu}
        >
          <img src={iconMore} alt="" className="size-[16px] dark:invert" />
        </button>
        {menuOpen && (
          <div
            className="absolute right-0 top-[36px] z-20 min-w-[200px] overflow-hidden bg-card py-[8px] shadow-[var(--elevation-sm)]"
            style={{
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
            }}
          >
            {menuItems.map((item) => (
              <button
                key={item}
                type="button"
                className="block w-full px-[16px] py-[8px] text-left font-['Sarabun',sans-serif] text-foreground hover:bg-muted"
                style={{ fontSize: "var(--text-base)", fontWeight: 400 }}
                onClick={onCloseMenu}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PlatformIcon({ platform }: { platform: Platform }) {
  if (platform === "instagram") {
    return (
      <span
        title="Instagram"
        className="relative inline-flex size-[16px] shrink-0 items-center justify-center overflow-hidden rounded-[2px]"
        style={{ backgroundImage: IG_GRADIENT }}
      >
        <img src={iconInstagramLogo} alt="" className="size-[10px]" />
      </span>
    );
  }
  if (platform === "tiktok") {
    return (
      <span
        title="TikTok"
        className="inline-flex size-[16px] shrink-0 items-center justify-center overflow-hidden rounded-[2px] bg-black"
      >
        <img src={iconTiktok} alt="" className="size-[10px]" />
      </span>
    );
  }
  const src =
    platform === "youtube"
      ? iconYoutube
      : platform === "web"
        ? iconWeb
        : iconFacebook;
  return (
    <img
      src={src}
      alt={platform}
      title={platform}
      className="size-[16px] shrink-0 rounded-[2px]"
    />
  );
}

function PlatformIcons({ platforms }: { platforms: Platform[] }) {
  return (
    <div className="flex items-center gap-[2px]">
      {platforms.map((p) => (
        <PlatformIcon key={p} platform={p} />
      ))}
    </div>
  );
}

function BudgetCell({ spent, total }: { spent: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((spent / total) * 100)) : 0;
  return (
    <div className="flex w-[120px] flex-col gap-[4px]">
      <div
        className="h-[8px] w-full overflow-hidden rounded-full"
        style={{ background: "color-mix(in srgb, var(--foreground) 12%, transparent)" }}
      >
        <div
          className="h-full rounded-full bg-button-primary"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        className="font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: "var(--text-sm)", fontWeight: 400, lineHeight: "15px" }}
      >
        {fmtMoney(spent)} of {fmtMoney(total)}
      </span>
    </div>
  );
}

export function CampaignsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedProgram } = useProgram();
  const [tab, setTab] = useState<CampaignTab>("completed");
  const [search, setSearch] = useState("");
  const [partnerFilter, setPartnerFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  /* When account switcher changes brand, land on Completed for that program */
  useEffect(() => {
    const state = location.state as { tab?: CampaignTab; programSwitched?: boolean } | null;
    if (state?.tab) setTab(state.tab);
    if (state?.programSwitched) {
      setSearch("");
      setPartnerFilter("all");
      setStatusFilter("all");
      setTypeFilter("all");
      setMenuOpenId(null);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    setTab("completed");
    setSearch("");
    setPartnerFilter("all");
    setMenuOpenId(null);
  }, [selectedProgram.programId]);

  const allCampaigns = useMemo(() => {
    return MOCK_AND_COMPLETED.filter((c) => {
      if (c.status !== "completed") return true;
      return c.programId === selectedProgram.programId;
    });
  }, [selectedProgram.programId]);

  const partners = useMemo(
    () => ["all", ...Array.from(new Set(allCampaigns.map((c) => c.partner))).sort()],
    [allCampaigns],
  );
  const types = useMemo(
    () => ["all", ...Array.from(new Set(allCampaigns.map((c) => c.type))).sort()],
    [allCampaigns],
  );

  const filtered = useMemo(() => {
    return allCampaigns.filter((c) => {
      if (c.status !== tab) return false;
      const q = search.trim().toLowerCase();
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.partner.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (partnerFilter !== "all" && c.partner !== partnerFilter) return false;
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (typeFilter !== "all" && c.type !== typeFilter) return false;
      return true;
    });
  }, [allCampaigns, tab, search, partnerFilter, statusFilter, typeFilter]);

  /* Reset partner filter when switching programs if it no longer applies */
  useEffect(() => {
    if (partnerFilter !== "all" && !partners.includes(partnerFilter)) {
      setPartnerFilter("all");
    }
  }, [partners, partnerFilter]);

  const clearFilters = () => {
    setSearch("");
    setPartnerFilter("all");
    setStatusFilter("all");
    setTypeFilter("all");
  };

  const hasFilters =
    search || partnerFilter !== "all" || statusFilter !== "all" || typeFilter !== "all";

  return (
    <div className="flex w-full flex-col gap-[24px] px-[32px] py-[32px]">
      {/* Header */}
      <div className="flex w-full items-center justify-between gap-[16px]">
        <div className="min-w-0">
          <h1
            className="text-foreground font-['Sarabun',sans-serif]"
            style={{ fontWeight: 700, fontSize: "26px", lineHeight: "33px" }}
          >
            Campaign Manager
          </h1>
          <p
            className="mt-[4px] truncate font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-base)" }}
          >
            {selectedProgram.advertiserName} · {selectedProgram.programName} ·{" "}
            {selectedProgram.completedCount} completed ad campaigns
          </p>
        </div>
        <Button className="h-[40px] min-w-[140px] rounded-button px-[16px]">
          Create Campaign
        </Button>
      </div>

      {/* Active / Drafts / Completed */}
      <div className="flex w-full justify-center">
        <div
          className="inline-flex h-[40px] items-center gap-[4px] rounded-full p-[4px]"
          style={{
            background: "color-mix(in srgb, var(--foreground) 8%, var(--background))",
            width: "min(589px, 100%)",
          }}
          role="tablist"
          aria-label="Campaign status"
        >
          {TABS.map((t) => {
            const selected = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setTab(t.id);
                  setMenuOpenId(null);
                }}
                className={`flex h-[32px] flex-1 items-center justify-center rounded-full px-[24px] font-['Sarabun',sans-serif] transition-colors ${
                  selected
                    ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontSize: "14px", fontWeight: 600, lineHeight: "18px" }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="flex w-full flex-wrap items-center gap-[12px]">
        <ReportSearchInput
          value={search}
          onChange={setSearch}
          placeholder="Partner name"
          width="240px"
        />
        <ReportSelect
          value={partnerFilter}
          onChange={setPartnerFilter}
          options={partners.map((p) => ({
            value: p,
            label: p === "all" ? "Partner" : p,
          }))}
        />
        <ReportSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: "all", label: "Status" },
            { value: "active", label: "Active" },
            { value: "drafts", label: "Drafts" },
            { value: "completed", label: "Completed" },
          ]}
        />
        <ReportSelect
          value={typeFilter}
          onChange={setTypeFilter}
          options={types.map((t) => ({
            value: t,
            label: t === "all" ? "Type" : t,
          }))}
        />
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-['Sarabun',sans-serif] text-accent hover:underline"
            style={{ fontSize: "var(--text-base)", fontWeight: 600 }}
          >
            Clear All
          </button>
        )}
      </div>

      {/* Table actions */}
      <div className="flex w-full items-center justify-between">
        <span
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "var(--text-sm)", fontWeight: 400 }}
        >
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            className="inline-flex h-[40px] items-center gap-[8px] px-[16px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "var(--radius-button)",
              border: "1px solid var(--filter-button-border)",
              background: "var(--filter-button-bg)",
              color: "var(--filter-button-fg)",
              fontSize: "14px",
              fontWeight: 600,
              lineHeight: "18px",
            }}
          >
            Most Recent
            <img src={iconSortDown} alt="" className="size-[12px] dark:invert" />
          </button>
          <div className="flex items-center overflow-hidden rounded-[8px] border border-border">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={`inline-flex size-[32px] items-center justify-center ${
                viewMode === "grid" ? "bg-muted" : "bg-card"
              }`}
            >
              <img src={iconGrid} alt="" className="size-[16px] dark:invert" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={`inline-flex size-[32px] items-center justify-center border-l border-border ${
                viewMode === "list" ? "bg-muted" : "bg-card"
              }`}
            >
              <img src={iconList} alt="" className="size-[16px] dark:invert" />
            </button>
          </div>
        </div>
      </div>

      {/* Listing */}
      {viewMode === "list" ? (
        <div
          className="w-full overflow-x-auto"
        >
          <table className="w-full min-w-[1100px] border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {[
                  "Name",
                  "Social Platforms",
                  "Timeline",
                  "Budget Spent",
                  "Applied",
                  "Invited",
                  "In Negotiation",
                  "Hired",
                  "Tasks",
                  "",
                ].map((label) => (
                  <th
                    key={label || "actions"}
                    className="px-[8px] py-[12px] text-left font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{
                      fontWeight: 600,
                      fontSize: "var(--text-sm)",
                      lineHeight: "1.4",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={10}
                    className="px-[16px] py-[40px] text-center font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: "var(--text-base)" }}
                  >
                    No campaigns in {TABS.find((t) => t.id === tab)?.label}.
                  </td>
                </tr>
              )}
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  className="group relative"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <td className="px-[8px] py-[9px]">
                    <div className="flex items-center gap-[8px]">
                      <img
                        src={row.image}
                        alt=""
                        className="size-[64px] shrink-0 rounded-[8px] object-cover"
                        onError={(e) => {
                          e.currentTarget.src = fallbackImage(row.id);
                        }}
                      />
                      <span
                        className="font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: "var(--text-base)", fontWeight: 600, lineHeight: "1.4" }}
                      >
                        {row.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-[8px] py-[9px]">
                    <PlatformIcons platforms={row.platforms} />
                  </td>
                  <td
                    className="px-[8px] py-[9px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: "var(--text-base)", fontWeight: 400, whiteSpace: "nowrap" }}
                  >
                    {row.timeline}
                  </td>
                  <td className="px-[8px] py-[9px]">
                    <BudgetCell spent={row.budgetSpent} total={row.budgetTotal} />
                  </td>
                  {(
                    [
                      row.applied,
                      row.invited,
                      row.inNegotiation,
                      row.hired,
                      row.tasks,
                    ] as number[]
                  ).map((n, i) => (
                    <td
                      key={i}
                      className="px-[8px] py-[9px] font-['Sarabun',sans-serif] text-foreground"
                      style={{ fontSize: "var(--text-base)", fontWeight: 400 }}
                    >
                      {n.toLocaleString("en-US")}
                    </td>
                  ))}
                  <td className="relative w-[48px] p-0 align-middle">
                    <RowHoverActions
                      campaignId={row.id}
                      status={row.status}
                      menuOpen={menuOpenId === row.id}
                      onToggleMenu={() =>
                        setMenuOpenId((id) => (id === row.id ? null : row.id))
                      }
                      onCloseMenu={() => setMenuOpenId(null)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid w-full grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-3">
          {filtered.length === 0 && (
            <p
              className="col-span-full py-[40px] text-center font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-base)" }}
            >
              No campaigns in {TABS.find((t) => t.id === tab)?.label}.
            </p>
          )}
          {filtered.map((row) => (
            <div
              key={row.id}
              className="flex flex-col gap-[12px] overflow-hidden bg-card p-[16px]"
              style={{ borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
            >
              <img
                src={row.image}
                alt=""
                className="h-[140px] w-full rounded-[8px] object-cover"
                onError={(e) => {
                  e.currentTarget.src = fallbackImage(row.id);
                }}
              />
              <div className="flex items-start justify-between gap-[8px]">
                <span
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "var(--text-base)", fontWeight: 600, lineHeight: "1.4" }}
                >
                  {row.name}
                </span>
                <PlatformIcons platforms={row.platforms} />
              </div>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)" }}
              >
                {row.timeline}
              </span>
              <BudgetCell spent={row.budgetSpent} total={row.budgetTotal} />
              {row.status === "completed" ? (
                <div className="mt-auto flex flex-col gap-[8px]">
                  <Button
                    size="sm"
                    className="h-[32px] w-full rounded-button"
                    onClick={() => navigate(`/reports/campaign-performance/${row.id}`)}
                  >
                    View Performance
                  </Button>
                  <button
                    type="button"
                    className="inline-flex h-[32px] w-full items-center justify-center rounded-button font-['Sarabun',sans-serif] text-foreground hover:bg-muted"
                    style={{ fontSize: "14px", fontWeight: 600 }}
                    onClick={() => navigate(`/reports/campaign-wrap/${row.id}`)}
                  >
                    View Wrap Report
                  </button>
                </div>
              ) : (
                <Button
                  size="sm"
                  className="mt-auto h-[32px] w-full rounded-button"
                  onClick={() => navigate(`/reports/campaign-performance/${row.id}`)}
                >
                  Manage Campaign
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
