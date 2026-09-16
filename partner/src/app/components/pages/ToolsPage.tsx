import { Link2, Code, Globe, Layers, FileText, Zap, Settings, BookOpen } from "lucide-react";

const tools = [
  {
    icon: <Link2 className="size-[20px] text-accent" />,
    title: "Deep Link Generator",
    description: "Create deep links that direct users to specific pages within a brand's app or website for higher conversion rates.",
    action: "Generate Link",
    status: "Available",
  },
  {
    icon: <Layers className="size-[20px] text-accent" />,
    title: "Batch Link Creator",
    description: "Upload a CSV or paste multiple URLs to generate tracking links in bulk. Save time on large campaigns.",
    action: "Create Batch",
    status: "Available",
  },
  {
    icon: <Code className="size-[20px] text-accent" />,
    title: "API Access",
    description: "Access the partner API to programmatically create links, pull reports, and manage your account.",
    action: "View Docs",
    status: "Available",
  },
  {
    icon: <Globe className="size-[20px] text-accent" />,
    title: "Browser Extension",
    description: "Install our Chrome extension to generate affiliate links directly from any brand's website as you browse.",
    action: "Install",
    status: "Available",
  },
  {
    icon: <FileText className="size-[20px] text-accent" />,
    title: "Report Builder",
    description: "Build custom reports with the metrics that matter most. Schedule automated delivery to your inbox.",
    action: "Build Report",
    status: "Pro",
  },
  {
    icon: <Zap className="size-[20px] text-accent" />,
    title: "Smart Recommendations",
    description: "Get AI-powered brand recommendations based on your audience, niche, and past performance data.",
    action: "View Suggestions",
    status: "Beta",
  },
  {
    icon: <Settings className="size-[20px] text-accent" />,
    title: "Postback Manager",
    description: "Set up server-to-server postbacks to track conversions with your own analytics or attribution platform.",
    action: "Configure",
    status: "Available",
  },
  {
    icon: <BookOpen className="size-[20px] text-accent" />,
    title: "Content Monetization",
    description: "Automatically convert brand mentions in your content into affiliate links with our content tools.",
    action: "Get Started",
    status: "Available",
  },
];

function ToolCard({
  icon,
  title,
  description,
  action,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: string;
  status: string;
}) {
  return (
    <div className="bg-card rounded-lg border border-sidebar-border p-[24px] flex flex-col justify-between hover:shadow-sm transition-shadow">
      <div>
        <div className="flex items-start justify-between mb-[16px]">
          <div className="bg-accent/10 size-[40px] rounded-lg flex items-center justify-center">
            {icon}
          </div>
          {status !== "Available" && (
            <span
              className={`inline-flex items-center h-[22px] px-[8px] rounded-[4px] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] ${
                status === "Pro"
                  ? "bg-[#fff2cf] text-[#655521]"
                  : "bg-accent/10 text-accent"
              }`}
            >
              {status}
            </span>
          )}
        </div>
        <h4 className="text-card-foreground mb-[8px]">{title}</h4>
        <p className="text-muted-foreground mb-[20px]">{description}</p>
      </div>
      <button className="self-start bg-muted text-card-foreground h-[36px] px-[16px] rounded-button flex items-center cursor-pointer hover:bg-sidebar-border transition-colors">
        <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">{action}</span>
      </button>
    </div>
  );
}

export function ToolsPage() {
  return (
    <div className="flex flex-col gap-[24px] p-[32px] w-[90%] mx-auto">
      {/* Header */}
      <div>
        <h3 className="text-card-foreground mb-[4px]">Partner Tools</h3>
        <p className="text-muted-foreground">Utilities and integrations to help you grow your affiliate earnings</p>
      </div>

      {/* Quick actions bar */}
      <div className="bg-card rounded-lg border border-sidebar-border p-[20px] flex items-center gap-[16px]">
        <p className="text-card-foreground font-[number:var(--font-weight-medium)] shrink-0">Quick Actions:</p>
        <div className="flex gap-[8px] flex-wrap">
          {["Generate a Link", "Check Broken Links", "View API Key", "Download Reports"].map((qa) => (
            <button
              key={qa}
              className="h-[32px] px-[14px] rounded-button bg-muted text-card-foreground text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] cursor-pointer hover:bg-sidebar-border transition-colors"
            >
              {qa}
            </button>
          ))}
        </div>
      </div>

      {/* Tools grid */}
      <div className="grid grid-cols-2 gap-[16px]">
        {tools.map((tool) => (
          <ToolCard key={tool.title} {...tool} />
        ))}
      </div>
    </div>
  );
}