import { useState, useRef, useEffect, useSyncExternalStore } from "react";
import {
  User,
  Settings,
  HelpCircle,
  LogOut,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

type Theme = "light" | "dark" | "system";

function getSystemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  const resolved = theme === "system" ? getSystemTheme() : theme;
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

function readTheme(): Theme {
  const stored = localStorage.getItem("theme") as Theme | null;
  return stored ?? "light";
}

let themeState: Theme = typeof window !== "undefined" ? readTheme() : "light";
const themeListeners = new Set<() => void>();

function getThemeSnapshot() {
  return themeState;
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => themeListeners.delete(listener);
}

function setThemeState(theme: Theme) {
  themeState = theme;
  localStorage.setItem("theme", theme);
  applyTheme(theme);
  themeListeners.forEach((l) => l());
}

/** Keeps document theme in sync; mount once near app root. */
export function ThemeBootstrap() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => "light" as Theme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (themeState === "system") applyTheme("system");
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return null;
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => "light" as Theme);

  const themeOptions: { value: Theme; icon: typeof Sun; label: string }[] = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Monitor, label: "System" },
  ];

  return (
    <div className="flex bg-muted rounded-button p-[3px] gap-[2px]">
      {themeOptions.map((opt) => {
        const isActive = theme === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setThemeState(opt.value)}
            className={`flex-1 flex items-center justify-center gap-[6px] py-[6px] px-[8px] rounded-button transition-colors cursor-pointer ${
              isActive
                ? "bg-card text-card-foreground shadow-[var(--elevation-sm)]"
                : "text-muted-foreground hover:text-card-foreground"
            }`}
          >
            <opt.icon className="size-[14px] shrink-0" />
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-sm)] leading-[14px]">
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function AvatarMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { icon: User, label: "My Account" },
    { icon: Settings, label: "Settings" },
    { icon: HelpCircle, label: "Help Center" },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="bg-[var(--background-overlay)] flex items-center justify-center rounded-full size-[40px] cursor-pointer hover:opacity-90 transition-opacity"
      >
        <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[var(--color-navigation-nav-text-default)] text-[length:var(--text-base)] leading-[24px]">
          C
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-[48px] w-[260px] bg-card rounded-[var(--radius)] border border-sidebar-border shadow-[var(--elevation-sm)] overflow-hidden z-50">
          <div className="px-[16px] py-[14px] border-b border-sidebar-border">
            <div className="flex items-center gap-[12px]">
              <div className="bg-[rgba(0,0,0,0.2)] flex items-center justify-center rounded-full size-[36px] shrink-0">
                <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-foreground text-[length:var(--text-base)]">
                  C
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-card-foreground text-[length:var(--text-base)] leading-[18px] truncate">
                  Christine Chun
                </p>
                <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-muted-foreground text-[length:var(--text-sm)] leading-[16px] truncate">
                  christine@example.com
                </p>
              </div>
            </div>
          </div>

          <div className="py-[4px]">
            {menuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                className="w-full flex items-center gap-[12px] px-[16px] py-[10px] text-left hover:bg-muted transition-colors cursor-pointer"
                onClick={() => setOpen(false)}
              >
                <item.icon className="size-[16px] text-muted-foreground shrink-0" />
                <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-card-foreground text-[length:var(--text-base)] leading-[18px]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <div className="border-t border-sidebar-border px-[16px] py-[12px]">
            <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-muted-foreground text-[length:var(--text-sm)] leading-[16px] mb-[8px]">
              Theme
            </p>
            <ThemeSwitcher />
          </div>

          <div className="border-t border-sidebar-border py-[4px]">
            <button
              type="button"
              className="w-full flex items-center gap-[12px] px-[16px] py-[10px] text-left hover:bg-muted transition-colors cursor-pointer"
              onClick={() => setOpen(false)}
            >
              <LogOut className="size-[16px] text-destructive-foreground shrink-0" />
              <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-destructive-foreground text-[length:var(--text-base)] leading-[18px]">
                Sign Out
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
