import { Outlet } from "react-router";
import { TopNav } from "./TopNav";

export function FullWidthLayout() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <TopNav />
      <div className="flex-1 overflow-y-auto min-w-0 bg-card">
        <Outlet />
      </div>
    </div>
  );
}
