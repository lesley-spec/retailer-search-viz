import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { FullWidthLayout } from "./components/FullWidthLayout";
import { MainContent } from "./components/MainContent";
import { DiscoverPage } from "./components/pages/DiscoverPage";
import { ManagePage } from "./components/pages/ManagePage";
import { LinksPage } from "./components/pages/LinksPage";
import { OverviewPage } from "./components/pages/OverviewPage";
import { EarningsDriversPage } from "./components/pages/EarningsDriversPage";
import { PerformanceByProductPage } from "./components/pages/PerformanceByProductPage";
import { ToolsPage } from "./components/pages/ToolsPage";
import { PaymentRequestsPage } from "./components/pages/PaymentRequestsPage";
import { CreatePaymentRequestPage } from "./components/pages/CreatePaymentRequestPage";
import { BalancePage } from "./components/pages/BalancePage";
import { PendingPage } from "./components/pages/PendingPage";
import { EarningsHistoryPage } from "./components/pages/EarningsHistoryPage";
import { InvoicesPage } from "./components/pages/InvoicesPage";
import { ActionInquiriesPage } from "./components/pages/ActionInquiriesPage";
import { PendingActionsPage } from "./components/pages/PendingActionsPage";
import { WeeklyReportPage } from "./components/pages/WeeklyReportPage";
import { LibraryPage } from "./components/pages/LibraryPage";
import { MoreReportsPage } from "./components/pages/MoreReportsPage";
import { AiNarrativeReportPage } from "./components/pages/AiNarrativeReportPage";
import { ExecutiveSummaryPage } from "./components/pages/ExecutiveSummaryPage";
import { TrendAnalysisPage } from "./components/pages/TrendAnalysisPage";
import { ChannelBreakdownPage } from "./components/pages/ChannelBreakdownPage";
import { ErrorBoundary } from "./components/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    ErrorBoundary: ErrorBoundary,
    children: [
      { index: true, Component: MainContent },
      { path: "discover", Component: DiscoverPage },
      { path: "manage", Component: ManagePage },
      { path: "links", Component: LinksPage },
      { path: "overview", Component: OverviewPage },
      { path: "tools", Component: ToolsPage },
      { path: "*", Component: MainContent },
    ],
  },
  {
    path: "/reports/earnings-drivers",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: EarningsDriversPage }],
  },
  {
    path: "/reports/performance-by-product",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: PerformanceByProductPage }],
  },
  {
    path: "/reports/weekly",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: WeeklyReportPage }],
  },
  {
    path: "/reports/library",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: LibraryPage }],
  },
  {
    path: "/reports/morereports",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: MoreReportsPage }],
  },
  {
    path: "/reports/brand-dashboard",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: AiNarrativeReportPage }],
  },
  {
    path: "/reports/summary",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: ExecutiveSummaryPage }],
  },
  {
    path: "/reports/trends",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: TrendAnalysisPage }],
  },
  {
    path: "/reports/breakdown",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: ChannelBreakdownPage }],
  },
  {
    path: "/payments",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [
      { index: true, Component: PaymentRequestsPage },
      { path: "create", Component: CreatePaymentRequestPage },
    ],
  },
  {
    path: "/balance",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: BalancePage }],
  },
  {
    path: "/pending",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: PendingPage }],
  },
  {
    path: "/earnings-history",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: EarningsHistoryPage }],
  },
  {
    path: "/invoices",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: InvoicesPage }],
  },
  {
    path: "/action-inquiries",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: ActionInquiriesPage }],
  },
  {
    path: "/pending-actions",
    Component: FullWidthLayout,
    ErrorBoundary: ErrorBoundary,
    children: [{ index: true, Component: PendingActionsPage }],
  },
]);
