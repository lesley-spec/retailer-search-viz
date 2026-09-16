import { Outlet, useLocation } from "react-router";
import { TopNav } from "./TopNav";
import { Sidebar } from "./Sidebar";
import { useIsMobile } from "./ui/use-mobile";

export function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col h-screen bg-background">
      <TopNav />
      <div
        className={`flex flex-1 overflow-y-auto gap-[16px] md:gap-[24px] ${
          isMobile ? "flex-col" : "flex-row"
        }`}
      >
        {isHome && !isMobile && <Sidebar />}
        <div className="flex-1 min-w-0 bg-background">
          <div className="w-full">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}