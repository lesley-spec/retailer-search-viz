import svgPaths from "../../imports/svg-egkz816wpo";
import { useLocation } from "react-router";

function BalanceCard() {
  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full">
      {/* Top section */}
      <div className="p-[24px] border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-[8px]">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground">Balance</span>
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path d={svgPaths.p190bed00} stroke="var(--sidebar-border)" />
              <path d={svgPaths.pe3aa640} fill="var(--foreground)" />
              <path d={svgPaths.p9ab200} fill="var(--foreground)" />
            </svg>
          </div>
          <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
            <path clipRule="evenodd" d={svgPaths.p818d800} fill="var(--foreground)" fillRule="evenodd" />
          </svg>
        </div>
        <p className="font-['Sarabun',sans-serif] font-[700] text-[24px] leading-[33px] text-card-foreground">$4,435.00</p>
        <p className="font-['Sarabun',sans-serif] text-[10px] leading-[13px] text-muted-foreground">Auto withdraw when $10,000.00 (25%)</p>
      </div>

      {/* Bottom section */}
      <div className="flex">
        {/* Total Pending */}
        <div className="flex-1 p-[16px] border-r border-sidebar-border">
          <div className="flex items-center gap-[8px] mb-[4px]">
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[19px] text-card-foreground">Total Pending</span>
            <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
              <path d={svgPaths.p190bed00} stroke="var(--sidebar-border)" />
              <path d={svgPaths.pe3aa640} fill="var(--foreground)" />
              <path d={svgPaths.p9ab200} fill="var(--foreground)" />
            </svg>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-card-foreground">$1,412.50</span>
            <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
              <path clipRule="evenodd" d={svgPaths.p818d800} fill="var(--foreground)" fillRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Today's Earnings */}
        <div className="flex-1 p-[16px]">
          <div className="flex items-center gap-[8px] mb-[4px]">
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[19px] text-card-foreground">Today's Earnings</span>
            <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
              <path d={svgPaths.p190bed00} stroke="var(--sidebar-border)" />
              <path d={svgPaths.pe3aa640} fill="var(--foreground)" />
              <path d={svgPaths.p9ab200} fill="var(--foreground)" />
            </svg>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-card-foreground">$350.00</span>
            <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
              <path clipRule="evenodd" d={svgPaths.p818d800} fill="var(--foreground)" fillRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function LinkGenerator() {
  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full p-[32px]">
      <div className="flex flex-col gap-[4px] mb-[16px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground">Link Generator</p>
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-muted-foreground">Start by searching a brand by name or pasting a URL.</p>
      </div>

      <div className="flex gap-[8px] h-[40px] items-center px-[8px] py-[7px] rounded-[var(--radius)] border border-sidebar-border mb-[16px]">
        <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.pb44c500} fill="var(--foreground)" fillRule="evenodd" />
        </svg>
        <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground">Adidas or www.adidas.com</span>
      </div>

      <div className="bg-muted rounded-[var(--radius)] p-[8px]">
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] leading-[15px] text-card-foreground">
          <span className="font-[700]">Tip:</span>{" "}
          Create <span className="font-[700]">Campaign Task</span> links by searching the brand's name.
        </p>
      </div>
    </div>
  );
}

function TaskItem({ initials, name, date, reporter, status, statusColor, statusBg }: {
  initials: string;
  name: string;
  date: string;
  reporter: string;
  status: string;
  statusColor: string;
  statusBg: string;
}) {
  return (
    <div className="flex gap-[8px] items-center w-full">
      <div className="flex-1 flex gap-[8px] items-center min-w-0">
        <div className="bg-muted flex items-center justify-center rounded-[var(--radius)] size-[40px] shrink-0">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] text-foreground">{initials}</span>
        </div>
        <div className="flex flex-col gap-[4px] min-w-0">
          <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[16px] leading-[20px] text-card-foreground">{name}</p>
          <div className="flex gap-[8px] items-start">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-muted-foreground">{date}</span>
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-muted-foreground">Reported by {reporter}</span>
          </div>
        </div>
      </div>
      <div className="flex h-[24px] items-center justify-center px-[8px] rounded-[4px] shrink-0" style={{ backgroundColor: statusBg }}>
        <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-sm)] leading-[15px]" style={{ color: statusColor }}>{status}</span>
      </div>
    </div>
  );
}

function TasksWidget() {
  const tasks = [
    { initials: "VL", name: "Task name", date: "Jul 07, 2024", reporter: "Violet Lee", status: "New", statusColor: "#121212", statusBg: "#f2f3f4" },
    { initials: "VL", name: "Task name", date: "Jul 07, 2024", reporter: "Violet Lee", status: "In Progress", statusColor: "#655521", statusBg: "#fff2cf" },
    { initials: "VL", name: "Task name", date: "Jul 07, 2024", reporter: "Violet Lee", status: "Approved", statusColor: "#275143", statusBg: "#b6ffc9" },
    { initials: "VL", name: "Task name", date: "Jul 07, 2024", reporter: "Violet Lee", status: "Rejected", statusColor: "#550d1e", statusBg: "#ffdedc" },
  ];

  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full">
      <div className="flex flex-col gap-[16px] px-[32px] py-[24px]">
        <div className="flex items-center justify-between font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)]">
          <span className="text-[18px] leading-[23px] text-card-foreground">Tasks</span>
          <span className="text-[length:var(--text-base)] leading-[18px] text-card-foreground underline cursor-pointer">View All</span>
        </div>
        {tasks.map((task, index) => (
          <TaskItem key={index} {...task} />
        ))}
      </div>
    </div>
  );
}

function SubmitLead() {
  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full p-[24px]">
      <div className="flex flex-col gap-[4px] mb-[12px]">
        <div className="flex items-center justify-between font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)]">
          <span className="text-[16px] leading-[20px] text-card-foreground">Submit a lead</span>
          <span className="text-[length:var(--text-base)] leading-[18px] text-accent underline cursor-pointer">View All</span>
        </div>
        <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] leading-[19px] text-muted-foreground">Quickly submit leads to your partners.</p>
      </div>
      <div className="flex gap-[12px] items-start">
        <div className="h-[40px] flex-1 rounded-[var(--radius)] border border-border flex items-center justify-between px-[12px]">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">Adidas</span>
          <svg className="size-[10px]" fill="none" viewBox="0 0 10 10">
            <path d={svgPaths.p382bad00} fill="var(--foreground)" />
          </svg>
        </div>
        <button className="bg-accent h-[40px] px-[16px] rounded-full flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] text-accent-foreground">Create</span>
        </button>
      </div>
    </div>
  );
}

function Resources() {
  const links = [
    "Getting Started Videos",
    "EPN Help Center",
    "Network Status",
    "Payment Calendar",
    "Payment Process",
    "Apply for Special Business Model",
    "Network Agreement",
    "Privacy Notice",
    "Contact EPN Support",
  ];

  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full p-[32px]">
      <div className="flex items-center justify-between font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] mb-[16px]">
        <span className="text-[18px] leading-[23px] text-card-foreground">Resources</span>
        <span className="text-[length:var(--text-base)] leading-[18px] text-accent underline cursor-pointer">View All</span>
      </div>
      <div className="flex flex-col gap-[8px]">
        {links.map((link) => (
          <a key={link} href="#" className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-accent underline hover:opacity-80 transition-opacity">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Sidebar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="w-[436px] shrink-0 bg-[var(--background-default)]">
      {isHome && (
        <div className="flex flex-col gap-[24px] pt-[32px] pb-[32px] pl-[32px] bg-[var(--background-default)]">
          <BalanceCard />
          <LinkGenerator />
          <TasksWidget />
          <SubmitLead />
          <Resources />
        </div>
      )}
    </div>
  );
}