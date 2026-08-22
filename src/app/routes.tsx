import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { DashboardView } from "./components/DashboardView";
import { ReportPage } from "./components/ReportPage";
import { SkeletonPage } from "./components/SkeletonPage";
import { PersonasPage } from "./components/PersonasPage";
import { WireframePage } from "./components/WireframePage";
import VNextSideNavPage from "./components/VNextSideNavPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: DashboardView },
      { path: "report", Component: ReportPage },
      { path: "skeleton", Component: SkeletonPage },
      { path: "personas", Component: PersonasPage },
      { path: "wireframe", Component: WireframePage },
      { path: "sidenav", Component: VNextSideNavPage },
    ],
  },
]);
