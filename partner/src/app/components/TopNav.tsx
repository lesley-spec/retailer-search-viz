import { useState, useRef, useEffect, useMemo } from "react";
import { NavLink, useNavigate, useLocation } from "react-router";
import { ChevronDown } from "lucide-react";
import svgPaths from "../../imports/svg-egkz816wpo";
import imgPartnerProfilePicture from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import { AvatarMenu, ThemeSwitcher, ThemeBootstrap } from "./AvatarMenu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { useIsMobile } from "./ui/use-mobile";
import {
  AI_NARRATIVE_PIN,
  getPinnedNavReports,
  PINNED_NAV_EVENT,
} from "../pinnedNavReports";

const BASE_REPORT_ITEMS = [
  { label: "Overview", path: "/overview" },
  { label: "Earnings Drivers", path: "/reports/earnings-drivers" },
  { label: "Performance by Product", path: "/reports/performance-by-product" },
  { label: "Weekly Engagement Review", path: "/reports/weekly" },
  { label: "Executive Summary", path: "/reports/summary" },
  { label: "Trend Analysis", path: "/reports/trends" },
  { label: "Channel Breakdown", path: "/reports/breakdown" },
  { label: "Library", path: "/reports/library" },
  { label: "More Reports", path: "/reports/morereports" },
];

function useReportNavItems() {
  const [pinned, setPinned] = useState(() => getPinnedNavReports());

  useEffect(() => {
    const sync = () => setPinned(getPinnedNavReports());
    window.addEventListener(PINNED_NAV_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PINNED_NAV_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return useMemo(() => {
    const pinnedItems = pinned.map((p) => ({ label: p.label, path: p.path }));
    const hasBrandDash = pinnedItems.some((p) => p.path === AI_NARRATIVE_PIN.path);
    const extras = hasBrandDash
      ? pinnedItems
      : [{ label: AI_NARRATIVE_PIN.label, path: AI_NARRATIVE_PIN.path }, ...pinnedItems];
    const seen = new Set(BASE_REPORT_ITEMS.map((i) => i.path));
    const uniqueExtras = extras.filter((i) => {
      if (seen.has(i.path)) return false;
      seen.add(i.path);
      return true;
    });
    // Brand Dashboard + pinned sit above Library / More Reports for discoverability
    const head = BASE_REPORT_ITEMS.slice(0, -2);
    const tail = BASE_REPORT_ITEMS.slice(-2);
    return [...head, ...uniqueExtras, ...tail];
  }, [pinned]);
}
const FINANCE_ITEMS = [
  { label: "Balance", path: "/balance" },
  { label: "Pending", path: "/pending" },
  { label: "Earnings History", path: "/earnings-history" },
  { label: "Payment Requests", path: "/payments" },
  { label: "Invoices", path: "/invoices" },
  { label: "Action Inquiries", path: "/action-inquiries" },
  { label: "Pending Actions", path: "/pending-actions" },
];

const PRIMARY_NAV = [
  { label: "Home", path: "/", end: true },
  { label: "Discover", path: "/discover" },
  { label: "Manage", path: "/manage" },
  { label: "Links", path: "/links" },
  { label: "Tools", path: "/tools" },
];

function Logo() {
  return (
    <div className="h-[24px] shrink-0 w-[70px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.7856 24">
        <path clipRule="evenodd" d={svgPaths.p35e56a00} fill="var(--foreground)" fillRule="evenodd" />
        <path d={svgPaths.p2fe46d80} fill="var(--foreground)" />
        <path clipRule="evenodd" d={svgPaths.p16392940} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p19c43500} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p73b2b80} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p229ea180} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.pca7f500} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p35ed4790} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.pbce000} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p1fb00800} fill="var(--foreground)" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p38600b80} fill="var(--foreground)" fillRule="evenodd" />
        <path d={svgPaths.p1916f900} fill="#A9B4BD" />
        <path d={svgPaths.p18de9400} fill="var(--foreground)" />
        <path d={svgPaths.p2286c00} fill="#F5333F" />
      </svg>
    </div>
  );
}

const navTabBase =
  "flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] rounded-[var(--radius-button)] shrink-0 transition-colors cursor-pointer font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] leading-[18px]";
const navTabInactive =
  "bg-transparent text-[var(--color-navigation-nav-text-default)] hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)]";
const navTabActive =
  "bg-[var(--background-default)] text-[var(--color-navigation-nav-text-default)]";

function NavDropdownButton({ label, to, hasDropdown = true, end = false }: { label: string; to: string; hasDropdown?: boolean; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `${navTabBase} ${isActive ? navTabActive : navTabInactive}`
      }
    >
      <span>{label}</span>
      {hasDropdown && (
        <svg className="w-[10px] h-[6px] shrink-0" fill="none" viewBox="0 0 10 6">
          <path d={svgPaths.pc248880} fill="var(--color-navigation-nav-text-default)" />
        </svg>
      )}
    </NavLink>
  );
}

function NavDropdownWithMenu({ label, items, basePaths }: { label: string; items: { label: string; path: string }[]; basePaths: string[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = basePaths.some((bp) => location.pathname.startsWith(bp));

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`${navTabBase} ${isActive ? navTabActive : navTabInactive}`}
      >
        <span>{label}</span>
        <svg className="w-[10px] h-[6px] shrink-0" fill="none" viewBox="0 0 10 6">
          <path d={svgPaths.pc248880} fill="var(--color-navigation-nav-text-default)" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 top-[44px] bg-card rounded-[var(--radius)] border border-sidebar-border shadow-[var(--elevation-sm)] overflow-hidden z-50 w-[220px]">
          {items.map((item) => (
            <button
              key={item.path}
              className="w-full text-left px-[16px] py-[10px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground hover:bg-muted transition-colors cursor-pointer"
              onClick={() => {
                setOpen(false);
                navigate(item.path);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function IconButton({ children, size = 40 }: { children: React.ReactNode; size?: number }) {
  return (
    <button
      type="button"
      className="flex items-center justify-center rounded-[var(--radius-button)] bg-transparent hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)] transition-colors cursor-pointer text-[var(--color-navigation-nav-icon-default)]"
      style={{ width: size, height: size, minWidth: size }}
    >
      {children}
    </button>
  );
}

function HamburgerIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16" aria-hidden>
      <path d="M0 2.5h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M0 8h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M0 13.5h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MobileNavLink({
  label,
  path,
  end,
  onNavigate,
}: {
  label: string;
  path: string;
  end?: boolean;
  onNavigate: () => void;
}) {
  return (
    <NavLink
      to={path}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `block w-full rounded-[var(--radius)] px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] leading-[18px] transition-colors ${
          isActive
            ? "bg-[var(--background-default)] text-[var(--color-navigation-nav-text-default)]"
            : "text-[var(--color-navigation-nav-text-default)] hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)]"
        }`
      }
    >
      {label}
    </NavLink>
  );
}

function MobileNavSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reportItems = useReportNavItems();
  const [reportsOpen, setReportsOpen] = useState(
    location.pathname.startsWith("/overview") || location.pathname.startsWith("/reports"),
  );
  const [financeOpen, setFinanceOpen] = useState(false);

  const close = () => onOpenChange(false);

  const go = (path: string) => {
    close();
    navigate(path);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="bg-[var(--top-nav-background-default)] p-0 gap-0 w-[min(100%,320px)] sm:max-w-[320px]">
        <SheetHeader className="border-b border-[var(--border)] px-[16px] py-[16px] pr-[48px]">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">Primary navigation and account</SheetDescription>
          <div className="flex items-center gap-[12px]">
            <div className="size-[40px] rounded-full overflow-hidden shrink-0 border border-[var(--border)]">
              <img alt="Profile" className="size-full object-cover" src={imgPartnerProfilePicture} />
            </div>
            <div className="min-w-0">
              <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-[var(--color-navigation-nav-text-default)] truncate">
                Christine Chun
              </p>
              <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] leading-[16px] text-muted-foreground truncate">
                christine@example.com
              </p>
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-[8px] py-[12px]">
          <nav className="flex flex-col gap-[2px]">
            {PRIMARY_NAV.slice(0, 2).map((item) => (
              <MobileNavLink key={item.path} {...item} onNavigate={close} />
            ))}

            <div>
              <button
                type="button"
                onClick={() => setReportsOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-[var(--radius)] px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] leading-[18px] text-[var(--color-navigation-nav-text-default)] hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)] transition-colors cursor-pointer"
              >
                Reports
                <ChevronDown className={`size-[16px] transition-transform ${reportsOpen ? "rotate-180" : ""}`} />
              </button>
              {reportsOpen && (
                <div className="ml-[8px] flex flex-col gap-[2px] border-l border-[var(--border)] pl-[8px]">
                  {reportItems.map((item) => (
                    <MobileNavLink key={item.path} label={item.label} path={item.path} onNavigate={close} />
                  ))}
                </div>
              )}
            </div>

            {PRIMARY_NAV.slice(2).map((item) => (
              <MobileNavLink key={item.path} {...item} onNavigate={close} />
            ))}
          </nav>

          <div className="mt-[16px] border-t border-[var(--border)] pt-[12px]">
            <button
              type="button"
              onClick={() => setFinanceOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-[var(--radius)] px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] leading-[18px] text-[var(--color-navigation-nav-text-default)] hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)] transition-colors cursor-pointer"
            >
              <span>
                Finance <span className="text-muted-foreground font-[number:var(--font-weight-normal)]">$4,435.00</span>
              </span>
              <ChevronDown className={`size-[16px] transition-transform ${financeOpen ? "rotate-180" : ""}`} />
            </button>
            {financeOpen && (
              <div className="ml-[8px] flex flex-col gap-[2px] border-l border-[var(--border)] pl-[8px]">
                {FINANCE_ITEMS.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    className="w-full text-left rounded-[var(--radius)] px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-[var(--color-navigation-nav-text-default)] hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)] transition-colors cursor-pointer"
                    onClick={() => go(item.path)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-[var(--border)] px-[16px] py-[16px]">
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-muted-foreground text-[length:var(--text-sm)] leading-[16px] mb-[8px]">
            Theme
          </p>
          <ThemeSwitcher />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function MobileTopNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-[var(--top-nav-background-default)] flex items-center justify-between p-[16px] shrink-0 z-50">
        <div className="flex gap-[8px] items-center shrink-0">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex items-center justify-center size-[32px] min-w-[32px] rounded-[var(--radius-button)] bg-transparent hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)] transition-colors cursor-pointer text-[var(--color-navigation-nav-icon-default)]"
          >
            <HamburgerIcon />
          </button>
          <Logo />
        </div>
        <div className="flex gap-[8px] items-center shrink-0">
          <IconButton size={32}>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.pb44c500} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton size={32}>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 14.0488">
              <path clipRule="evenodd" d={svgPaths.p25c3e930} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton size={32}>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton size={32}>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p22921500} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
        </div>
      </header>
      <MobileNavSheet open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}

function DesktopTopNav() {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const reportItems = useReportNavItems();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-[var(--top-nav-background-default)] h-[64px] flex items-center justify-between px-[16px] shrink-0 z-50">
      <div className="flex gap-[16px] items-center shrink-0">
        <Logo />
        <div className="bg-[var(--background-default)] flex gap-[8px] h-[40px] items-center pl-[4px] pr-[16px] py-[5px] rounded-full border border-[var(--border)]">
          <div className="size-[32px] rounded-full overflow-hidden shrink-0">
            <img alt="Profile" className="size-full object-cover" src={imgPartnerProfilePicture} />
          </div>
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] leading-[18px] text-[var(--color-navigation-nav-text-default)] text-[length:var(--text-base)]">Christine Chun</span>
          <svg className="w-[10px] h-[10px] shrink-0" fill="none" viewBox="0 0 10 10">
            <path d={svgPaths.p382bad00} fill="var(--color-navigation-nav-icon-default)" />
          </svg>
        </div>
      </div>

      <div className="flex-1 flex items-center px-[8px] py-[12px] min-w-0">
        <div className="flex gap-[4px] items-center">
          <NavDropdownButton label="Home" to="/" end hasDropdown={false} />
          <NavDropdownButton label="Discover" to="/discover" />
          <NavDropdownWithMenu
            label="Reports"
            basePaths={["/overview", "/reports"]}
            items={reportItems}
          />
          <NavDropdownButton label="Manage" to="/manage" />
          <NavDropdownButton label="Links" to="/links" hasDropdown={false} />
          <NavDropdownButton label="Tools" to="/tools" />
        </div>
      </div>

      <div className="flex gap-[16px] items-center shrink-0 justify-end">
        <div className="flex gap-[8px] items-center">
          <IconButton>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.pb44c500} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 14.0488">
              <path clipRule="evenodd" d={svgPaths.p25c3e930} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16.1667 14.8333">
              <path clipRule="evenodd" d={svgPaths.p1adfb900} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
          <IconButton>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p22921500} fill="currentColor" fillRule="evenodd" />
            </svg>
          </IconButton>
        </div>

        <div className="flex gap-[8px] items-center">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-[var(--background-default)] flex gap-[8px] h-[40px] items-center pl-[16px] pr-[12px] rounded-[var(--radius-button)] cursor-pointer hover:bg-[var(--color-navigation-navigation-partner-top-nav-partner-tab-hover)] transition-colors"
            >
              <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] leading-[18px] text-[var(--color-navigation-nav-text-default)] text-[length:var(--text-base)]">$4,435.00</span>
              <svg className="w-[10px] h-[10px]" fill="none" viewBox="0 0 10 10">
                <path d={svgPaths.p382bad00} fill="var(--color-navigation-nav-icon-default)" />
              </svg>
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-[48px] bg-card rounded-[var(--radius)] border border-sidebar-border shadow-[var(--elevation-sm)] overflow-hidden z-50 w-[200px]">
                {FINANCE_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="w-full text-left px-[16px] py-[10px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground hover:bg-muted transition-colors cursor-pointer"
                    onClick={() => {
                      setShowDropdown(false);
                      navigate(item.path);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <AvatarMenu />
        </div>
      </div>
    </header>
  );
}

export function TopNav() {
  const isMobile = useIsMobile();

  return (
    <>
      <ThemeBootstrap />
      {isMobile ? <MobileTopNav /> : <DesktopTopNav />}
    </>
  );
}
