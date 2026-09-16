import svgPaths from "../../imports/svg-egkz816wpo";
import { useNavigate } from "react-router";
import { Star, FileText, TrendingUp, BarChart3, Layers, ArrowRight } from "lucide-react";
import imgBrandProfilePicture from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgImage104 from "figma:asset/bc8e3e12bfb65a9373c79939025b3f991e4ac9a7.png";
import imgImage105 from "figma:asset/357639ddf3a2a16c1821d914a6280a2652fd0050.png";
import imgScreenShot20220413At4421 from "figma:asset/38e5800330805b4d55c9e0864c0522cba61ea0db.png";
import imgScreenShot20211027At11221 from "figma:asset/14681b7bc48bc1a6cd52c88f4081bc39085663b5.png";
import imgScreenShot20200916At205 from "figma:asset/17eea8fcb59e4546b9709eed339cda5c26a23ee2.png";
import { SnapshotChart } from "./SnapshotChart";

/* ============ To Do List ============ */

function TodoItem({
  icon,
  title,
  subtitle,
  actionLabel,
  hasMenu = true,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  actionLabel: string;
  hasMenu?: boolean;
}) {
  return (
    <div className="flex gap-[12px] items-start sm:items-center w-full px-[16px]">
      {icon}
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[8px]">
        <div className="flex-1 min-w-0">
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground">{title}</p>
          {subtitle && <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-card-foreground">{subtitle}</p>}
        </div>
        <div className="flex gap-[8px] items-center shrink-0">
          <button className="bg-muted h-[32px] px-[12px] sm:px-[16px] rounded-full flex items-center border border-muted cursor-pointer hover:bg-sidebar-border transition-colors">
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] text-card-foreground whitespace-nowrap">{actionLabel}</span>
          </button>
          {hasMenu && (
            <button className="bg-card size-[32px] rounded-full flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
              <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--foreground)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--foreground)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--foreground)" fillRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProgressCircle() {
  return (
    <div className="relative size-[32px] shrink-0">
      <svg className="block size-full" fill="none" viewBox="0 0 32 32">
        <path d={svgPaths.p4373480} fill="var(--sidebar-border)" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="size-[32px] -scale-y-100 rotate-180">
          <div className="relative size-full">
            <div className="absolute bottom-1/2 left-0 right-1/2 top-0">
              <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p36b9e580} fill="var(--accent)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-['Sarabun',sans-serif] text-[10px] text-card-foreground">25%</span>
    </div>
  );
}

function BlueCircleIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-accent/10 flex items-center justify-center rounded-full size-[32px] shrink-0">
      {children}
    </div>
  );
}

function TodoList() {
  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full">
      <div className="p-[16px] sm:p-[32px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground mb-[8px]">To do list</p>

        <div className="bg-card rounded-[var(--radius)] flex flex-col gap-[16px] pt-[16px]">
          {/* Complete checklist */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-[8px] px-[16px]">
            <div className="flex items-center gap-[8px] flex-1 min-w-0">
              <ProgressCircle />
              <p className="flex-1 font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground">Complete your custom checklist</p>
            </div>
            <button className="bg-muted h-[32px] px-[12px] sm:px-[16px] rounded-full flex items-center border border-muted cursor-pointer hover:bg-sidebar-border transition-colors self-start sm:self-auto">
              <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] text-card-foreground whitespace-nowrap">Return to Checklist</span>
            </button>
          </div>

          <div className="h-px bg-sidebar-border w-full" />

          {/* Social accounts disconnected */}
          <TodoItem
            icon={
              <BlueCircleIcon>
                <svg className="size-[16px]" fill="none" viewBox="0 0 17.5 15.5">
                  <path d={svgPaths.p6495f00} fill="var(--accent)" />
                  <path d={svgPaths.p6d4a8a0} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d={svgPaths.p14f3ed00} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d={svgPaths.p2c86880} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d={svgPaths.p127669c0} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d={svgPaths.p22d7fc80} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d={svgPaths.p3b277e0} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </BlueCircleIcon>
            }
            title="3 of your social accounts have been disconnected"
            subtitle="Content & insights from this property will no longer show up on your profile."
            actionLabel="View Media Properties"
          />

          <div className="h-px bg-sidebar-border w-full" />

          {/* Program invitations */}
          <TodoItem
            icon={
              <BlueCircleIcon>
                <svg className="size-[16px]" fill="none" viewBox="0 0 16 15.9957">
                  <g clipPath="url(#clip_inv)">
                    <path d={svgPaths.p230f3500} fill="var(--accent)" />
                    <path d={svgPaths.p23e3f080} fill="var(--accent)" />
                    <path d={svgPaths.p2d5a1f00} fill="var(--accent)" />
                    <path d={svgPaths.p1ec37100} fill="var(--accent)" />
                  </g>
                  <defs>
                    <clipPath id="clip_inv">
                      <rect fill="white" height="15.9957" width="16" />
                    </clipPath>
                  </defs>
                </svg>
              </BlueCircleIcon>
            }
            title="Review 4 program invitations"
            actionLabel="View Program Invitations"
          />

          <div className="h-px bg-sidebar-border w-full" />

          {/* Program proposals */}
          <TodoItem
            icon={
              <BlueCircleIcon>
                <svg className="size-[16px]" fill="none" viewBox="0 0 16 15.5673">
                  <g clipPath="url(#clip_prop)">
                    <path d={svgPaths.p173ed300} fill="var(--accent)" />
                  </g>
                  <defs>
                    <clipPath id="clip_prop">
                      <rect fill="white" height="15.5673" width="16" />
                    </clipPath>
                  </defs>
                </svg>
              </BlueCircleIcon>
            }
            title="Review 4 program proposals"
            actionLabel="View Program Proposals"
          />

          <div className="h-px bg-sidebar-border w-full" />

          {/* Broken links */}
          <TodoItem
            icon={
              <div className="shrink-0 size-[32px]">
                <svg className="block size-full" fill="none" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" fill="var(--accent)" fillOpacity="0.1" r="16" />
                  <path d={svgPaths.p3dd339f0} fill="var(--accent)" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.2" />
                  <path d={svgPaths.pf5d7180} fill="var(--accent)" stroke="var(--accent)" strokeWidth="0.2" />
                  <path d={svgPaths.p359d0f00} fill="var(--accent)" stroke="var(--accent)" strokeWidth="0.2" />
                  <path d={svgPaths.p3ad8fdd0} fill="var(--accent)" stroke="var(--accent)" strokeWidth="0.2" />
                  <path d={svgPaths.p3de4d900} fill="var(--accent)" stroke="var(--accent)" strokeWidth="0.2" />
                  <path d={svgPaths.p229b2280} fill="var(--accent)" stroke="var(--accent)" strokeWidth="0.2" />
                  <path d={svgPaths.p3a7e1e00} fill="var(--accent)" stroke="var(--accent)" strokeWidth="0.2" />
                </svg>
              </div>
            }
            title="Review 4 broken links"
            actionLabel="View Action Inquiries"
          />

          <div className="h-px bg-sidebar-border w-full" />

          {/* Brands approved */}
          <div className="flex flex-col sm:flex-row gap-[12px] sm:items-center w-full px-[16px] pb-[4px]">
            <div className="flex gap-[12px] items-center flex-1 min-w-0">
              <div className="bg-card rounded-full size-[32px] border border-sidebar-border overflow-hidden flex items-center shrink-0">
                <img alt="Brand" className="size-full object-contain" src={imgBrandProfilePicture} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground">Adidas + 5 brands approved you</p>
                <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-card-foreground">Create a link to start promoting.</p>
              </div>
            </div>
            <div className="flex gap-[8px] items-center shrink-0">
              <button className="bg-muted h-[32px] px-[12px] sm:px-[16px] rounded-full flex items-center border border-muted cursor-pointer hover:bg-sidebar-border transition-colors">
                <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] text-card-foreground whitespace-nowrap">Create a Link</span>
              </button>
              <button className="bg-card size-[32px] rounded-full flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
                <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                  <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--foreground)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--foreground)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--foreground)" fillRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ Upgrade Banner ============ */

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-background flex-1 min-w-[200px] sm:min-w-0 rounded-[var(--radius)] p-[16px]">
      <div className="bg-card size-[32px] rounded-full flex items-center justify-center border border-sidebar-border mb-[8px]">
        {icon}
      </div>
      <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground mb-[4px]">{title}</p>
      <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-muted-foreground">{description}</p>
    </div>
  );
}

function UpgradeBanner() {
  return (
    <div className="rounded-[var(--radius)] border-2 border-[#ffdd64] p-[16px] sm:p-[24px] bg-card w-full">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-[16px] mb-[24px]">
        <div className="max-w-[400px]">
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground mb-[4px]">Upgrade to Trackonomics Essential</p>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-card-foreground">Grow your entire affiliate channel in one platform</p>
        </div>
        <button className="bg-accent h-[40px] px-[16px] rounded-full flex items-center cursor-pointer hover:opacity-90 transition-opacity shrink-0 self-start">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] text-accent-foreground">Learn More</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-[16px] overflow-x-auto">
        <FeatureCard
          icon={
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16.05">
              <path clipRule="evenodd" d={svgPaths.p1af717a0} fill="var(--foreground)" fillRule="evenodd" />
            </svg>
          }
          title="Multi-Network Link Generation"
          description="Stop wasting time logging into networks. Get all links at once and save time."
        />
        <FeatureCard
          icon={
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <g clipPath="url(#clip_bar)">
                <path d={svgPaths.p2c340226} fill="var(--foreground)" />
              </g>
              <defs>
                <clipPath id="clip_bar">
                  <rect fill="white" height="16" width="16" />
                </clipPath>
              </defs>
            </svg>
          }
          title="Cross Network Reporting"
          description="See performance across all brands and all networks in one intuitive dashboard."
        />
        <FeatureCard
          icon={
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p3f033e00} fill="var(--foreground)" fillRule="evenodd" />
              <path clipRule="evenodd" d={svgPaths.p71c8400} fill="var(--foreground)" fillRule="evenodd" />
              <path clipRule="evenodd" d={svgPaths.p1017fb80} fill="var(--foreground)" fillRule="evenodd" />
            </svg>
          }
          title="Fully Custom Report Builder"
          description="Measure partner ROI at each touchpoint along the buyer's journey."
        />
        <FeatureCard
          icon={
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p3c83d80} fill="var(--foreground)" fillRule="evenodd" />
              <path clipRule="evenodd" d={svgPaths.p3773d1f0} fill="var(--foreground)" fillRule="evenodd" />
            </svg>
          }
          title="All Your Data In One Place"
          description="Connect with a network of vetted and verified creators."
        />
      </div>
    </div>
  );
}

/* ============ Brands Section ============ */

function BrandCard({ image, badge, name, category, earning }: {
  image: React.ReactNode;
  badge: string;
  name: string;
  category: string;
  earning: string;
}) {
  return (
    <div className="flex flex-col gap-[8px] items-start w-[159px] shrink-0">
      <div className="relative bg-card rounded-[var(--radius)] border border-sidebar-border size-[159px] overflow-hidden">
        {image}
        <div className="absolute top-[9px] left-[9px] bg-muted h-[24px] px-[8px] rounded-[4px] flex items-center z-[1]">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-sm)] leading-[15px] text-foreground">{badge}</span>
        </div>
      </div>
      <div className="flex flex-col gap-[12px] w-full">
        <div>
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[19px] text-card-foreground">{name}</p>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-muted-foreground">{category}</p>
        </div>
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[24px] text-card-foreground">{earning}</p>
      </div>
    </div>
  );
}

function BrandsSection() {
  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full p-[16px] sm:p-[24px]">
      <div className="flex items-center justify-between gap-[8px] mb-[16px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground">Brands to work with instantly</p>
        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[18px] text-foreground underline cursor-pointer shrink-0">View All</span>
      </div>

      <div className="flex gap-[16px] overflow-x-auto pb-[4px]">
        <BrandCard
          image={<img alt="By Humankind" className="absolute inset-0 w-full h-full object-cover" src={imgImage104} />}
          badge="Pre-approved"
          name="By Humankind"
          category="Travel"
          earning="Earn up to 10%"
        />
        <BrandCard
          image={<img alt="Olynvolt" className="absolute inset-0 w-full h-full object-cover" src={imgImage105} />}
          badge="Pre-approved"
          name="Olynvolt"
          category="Health and Fitness"
          earning="Earn up to 5%"
        />
        <BrandCard
          image={<img alt="Adidas" className="absolute inset-0 w-full h-full object-contain" src={imgScreenShot20220413At4421} />}
          badge="Pre-approved"
          name="Adidas"
          category="Health and Fitness"
          earning="Earn up to 5%"
        />
        <BrandCard
          image={<img alt="Boldbody" className="absolute inset-0 w-full h-full object-contain" src={imgScreenShot20211027At11221} />}
          badge="Pre-approved"
          name="Boldbody"
          category="Health"
          earning="Earn $250"
        />
        <BrandCard
          image={<img alt="1 Up Nutrition" className="absolute inset-0 w-full h-full object-cover" src={imgScreenShot20200916At205} />}
          badge="Pre-approved"
          name="1 Up Nutrition"
          category="Health"
          earning="Earn $250"
        />
      </div>
    </div>
  );
}

/* ============ Ads Section ============ */

function AdCard({ title, type, time }: { title: string; type: string; time: string }) {
  return (
    <div className="flex flex-col gap-[8px] items-center w-[159px] shrink-0">
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border size-[159px]" />
      <div className="flex flex-col gap-[12px] w-full">
        <div>
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[19px] text-card-foreground truncate">{title}</p>
          <p className="font-['Sarabun',sans-serif] text-[13px] text-muted-foreground">{type}</p>
        </div>
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-card-foreground">{time}</p>
      </div>
    </div>
  );
}

function AdsSection() {
  const ads = [
    { title: "TechCrunch Article", type: "Sponsored text", time: "9 month(s) 19 hour(s) ago" },
    { title: "Ecommerce Store Creative", type: "Image", time: "9 month(s) 19 hour(s) ago" },
    { title: "Live rates at checkout", type: "Image", time: "9 month(s) 19 hour(s) ago" },
    { title: "Sync your orders in seconds", type: "Image", time: "9 month(s) 19 hour(s) ago" },
    { title: "Ship world wide", type: "Image", time: "9 month(s) 19 hour(s) ago" },
  ];

  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full p-[16px] sm:p-[24px]">
      <div className="flex items-center justify-between gap-[8px] mb-[16px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground">Find an ad to promote</p>
        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[18px] text-foreground underline cursor-pointer shrink-0">View All</span>
      </div>

      <div className="flex gap-[16px] overflow-x-auto pb-[4px]">
        {ads.map((ad) => (
          <AdCard key={ad.title} {...ad} />
        ))}
      </div>
    </div>
  );
}

/* ============ Favorited Reports ============ */

const favoritedReports = [
  {
    name: "Weekly Engagement Review",
    description: "Track your weekly performance across brands, products, and content types.",
    path: "/reports/weekly",
    icon: FileText,
    lastViewed: "2 hours ago",
    metric: "$14.7K",
    metricLabel: "Earnings this week",
  },
  {
    name: "Executive Summary",
    description: "High-level overview of earnings, clicks, conversions, and program performance.",
    path: "/reports/summary",
    icon: Layers,
    lastViewed: "1 day ago",
    metric: "$14,494",
    metricLabel: "Total earnings",
  },
  {
    name: "Trend Analysis",
    description: "Identify patterns and trends in your affiliate performance over time.",
    path: "/reports/trends",
    icon: TrendingUp,
    lastViewed: "3 days ago",
    metric: "+23.1%",
    metricLabel: "Earnings growth",
  },
  {
    name: "Channel Breakdown",
    description: "Analyze earnings and conversions across all your active programs.",
    path: "/reports/breakdown",
    icon: BarChart3,
    lastViewed: "5 days ago",
    metric: "8",
    metricLabel: "Active programs",
  },
];

function FavoritedReportCard({
  report,
  onClick,
}: {
  report: typeof favoritedReports[0];
  onClick: () => void;
}) {
  const Icon = report.icon;
  return (
    <div
      onClick={onClick}
      className="flex-1 min-w-[min(100%,260px)] sm:min-w-[200px] bg-card rounded-[var(--radius)] border border-sidebar-border p-[20px] flex flex-col gap-[16px] cursor-pointer hover:border-muted-foreground transition-colors group"
    >
      {/* Icon + Star */}
      <div className="flex items-center justify-between">
        <div className="size-[40px] rounded-[var(--radius)] bg-accent/10 flex items-center justify-center shrink-0">
          <Icon className="size-[18px] text-accent" />
        </div>
        <Star className="size-[14px] text-accent fill-accent" />
      </div>

      {/* Title + description */}
      <div className="flex flex-col gap-[4px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground group-hover:text-accent transition-colors">
          {report.name}
        </p>
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] text-muted-foreground leading-[1.4]">
          {report.description}
        </p>
      </div>

      {/* Metric */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[20px] text-card-foreground leading-[1.2]">
            {report.metric}
          </span>
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] text-muted-foreground">
            {report.metricLabel}
          </span>
        </div>
        <div className="size-[30px] rounded-full bg-muted flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
          <ArrowRight className="size-[14px]" />
        </div>
      </div>

      {/* Last viewed */}
      <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] text-muted-foreground">
        Viewed {report.lastViewed}
      </span>
    </div>
  );
}

function FavoritedReportsSection() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between gap-[8px] mb-[16px]">
        <div className="flex items-center gap-[8px] min-w-0">
          <Star className="size-[16px] text-accent fill-accent shrink-0" />
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground">
            Favorited Reports
          </p>
        </div>
        <span
          className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[18px] text-foreground underline cursor-pointer hover:text-accent transition-colors shrink-0"
          onClick={() => navigate("/reports/library")}
        >
          View All Reports
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-[16px]">
        {favoritedReports.map((report) => (
          <FavoritedReportCard
            key={report.path}
            report={report}
            onClick={() => navigate(report.path)}
          />
        ))}
      </div>
    </div>
  );
}

/* ============ Main Content ============ */

export function MainContent() {
  return (
    <div className="flex flex-col gap-[16px] sm:gap-[24px] pt-[16px] sm:pt-[32px] px-[16px] md:px-0 md:pr-[32px] pb-[32px] min-w-0">
      <TodoList />
      <div className="min-w-0 w-full overflow-x-auto">
        <SnapshotChart />
      </div>
      <FavoritedReportsSection />
      <UpgradeBanner />
      <BrandsSection />
      <AdsSection />
    </div>
  );
}