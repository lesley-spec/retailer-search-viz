import { useState } from "react";
import svgPaths from "./svg-fkxhvkfy11";
type VNextPrimaryProps = {
  className?: string;
  showCount?: boolean;
  state?: "Default";
  text?: string;
};

function VNextPrimary({ className, showCount = false, state = "Default", text = "Primary nav item" }: VNextPrimaryProps) {
  return (
    <div className={className || "bg-[#f9fbff] h-[40px] relative rounded-[9999px] w-[210px]"}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#25282f] text-[16px]">
            <p className="leading-[20px]">{text}</p>
          </div>
          {showCount && (
            <div className="bg-[#bf1044] min-w-[16px] relative rounded-[50px] shrink-0 size-[16px]" data-name="Count">
              <div className="flex flex-col items-center justify-center min-w-[inherit] size-full">
                <div className="content-stretch flex flex-col items-center justify-center min-w-[inherit] px-[4px] relative size-full">
                  <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">
                    <p className="leading-[10px]">1</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
type VNextSecondaryProps = {
  className?: string;
  expanded?: "False";
  showArrow?: boolean;
  showCount?: boolean;
  state?: "Default";
  text?: string;
};

function VNextSecondary({ className, expanded = "False", showArrow = true, showCount = false, state = "Default", text = "Secondary nav item" }: VNextSecondaryProps) {
  return (
    <div className={className || "bg-[#f9fbff] h-[32px] relative rounded-[9999px] w-[210px]"}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#25282f] text-[14px]">
              <p className="leading-[18px]">{text}</p>
            </div>
          </div>
          {showArrow && (
            <div className="absolute content-stretch flex items-end left-[16px] pt-px top-[11px]" data-name="Arrow container">
              <div className="relative shrink-0 size-[10px]" data-name="Icon">
                <div className="content-stretch flex items-start relative size-full">
                  <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-right">
                    <div className="absolute inset-[0_20%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" height="9.99985" preserveAspectRatio="none" viewBox="0 0 5.99985 9.99985" width="5.99985">
                        <path d={svgPaths.p404bc00} fill="#25282F" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {showCount && (
            <div className="bg-[#bf1044] min-w-[16px] relative rounded-[50px] shrink-0 size-[16px]" data-name="Count">
              <div className="flex flex-col items-center justify-center min-w-[inherit] size-full">
                <div className="content-stretch flex flex-col items-center justify-center min-w-[inherit] px-[4px] relative size-full">
                  <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">
                    <p className="leading-[10px]">1</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
type ComplianceProps = {
  className?: string;
  states?: "Default";
};

function Compliance({ className, states = "Default" }: ComplianceProps) {
  return (
    <div className={className || "relative w-[220px]"}>
      <div className="content-stretch flex flex-col items-start relative size-full">
        <div className="bg-[#f9fbff] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#25282f] text-[14px]">
                  <p className="leading-[18px]">Compliance</p>
                </div>
              </div>
              <div className="absolute content-stretch flex items-end left-[16px] pt-px top-[11px]" data-name="Arrow container">
                <div className="relative shrink-0 size-[10px]" data-name="Icon">
                  <div className="content-stretch flex items-start relative size-full">
                    <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-right">
                      <div className="absolute inset-[0_20%]" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" height="9.99985" preserveAspectRatio="none" viewBox="0 0 5.99985 9.99985" width="5.99985">
                          <path d={svgPaths.p404bc00} fill="#25282F" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
type PerformancesProps = {
  className?: string;
  states?: "Default";
};

function Performances({ className, states = "Default" }: PerformancesProps) {
  return (
    <div className={className || "relative w-[220px]"}>
      <div className="content-stretch flex flex-col items-start relative size-full">
        <div className="bg-[#f9fbff] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#25282f] text-[14px]">
                  <p className="leading-[18px]">Performances</p>
                </div>
              </div>
              <div className="absolute content-stretch flex items-end left-[16px] pt-px top-[11px]" data-name="Arrow container">
                <div className="relative shrink-0 size-[10px]" data-name="Icon">
                  <div className="content-stretch flex items-start relative size-full">
                    <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-right">
                      <div className="absolute inset-[0_20%]" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" height="9.99985" preserveAspectRatio="none" viewBox="0 0 5.99985 9.99985" width="5.99985">
                          <path d={svgPaths.p404bc00} fill="#25282F" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplianceNotFilled({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-name="Compliance-not filled">
      <div className="absolute inset-[0_9.39%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 19.4939 24" width="19.4939">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p43dd800} fill="#25282F" fillRule="evenodd" id="Vector_2" />
            <path clipRule="evenodd" d={svgPaths.p1a90b280} fill="#25282F" fillRule="evenodd" id="Vector_3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function OptimizeNotFilled({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-name="Optimize-not filled">
      <div className="absolute inset-[21.2%_32.95%_24.77%_32.32%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="12.969" preserveAspectRatio="none" viewBox="0 0 8.3345 12.969" width="8.3345">
          <path clipRule="evenodd" d={svgPaths.pc98af00} fill="#25282F" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
      <div className="absolute flex inset-[18.36%_2.28%_0.64%_18.67%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(2.27968cqw,97.8319cqh)] rotate-[-1.3deg] w-[hypot(97.7203cqw,-2.16809cqh)]">
          <div className="relative size-full" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" height="19.0248" preserveAspectRatio="none" viewBox="0 0 18.5427 19.0248" width="18.5427">
              <path d={svgPaths.p28a0c200} fill="#25282F" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute inset-[0.11%_19.93%_21.61%_3.35%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="18.7887" preserveAspectRatio="none" viewBox="0 0 18.4139 18.7887" width="18.4139">
          <path d={svgPaths.p30aba500} fill="#25282F" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function DiscoverNotFilled({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-name="Discover-not filled">
      <div className="absolute inset-[3.32%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="22.4055" preserveAspectRatio="none" viewBox="0 0 22.4055 22.4055" width="22.4055">
          <path clipRule="evenodd" d={svgPaths.p1caa5b80} fill="#25282F" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[25.74%_24.54%_23.85%_24.35%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="12.0968" preserveAspectRatio="none" viewBox="0 0 12.2673 12.0968" width="12.2673">
          <path clipRule="evenodd" d={svgPaths.p126a4680} fill="#25282F" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[45.83%_45.84%_45.83%_45.83%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="2" preserveAspectRatio="none" viewBox="0 0 2 2" width="2">
          <path d={svgPaths.p83f7d00} fill="#25282F" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function IconContainer({ onClick }: { onClick?: () => void }) {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px] cursor-pointer hover:bg-black/10 transition-colors"
      data-name="Icon container"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
    >
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="absolute inset-[9.38%_5.21%_9.37%_5.21%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16.25" preserveAspectRatio="none" viewBox="0 0 17.9167 16.25" width="17.9167">
            <g id="Vector">
              <path d={svgPaths.p3c856200} fill="#25282F" />
              <path d={svgPaths.p37ac9c80} fill="#25282F" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[8px] px-[20px] relative size-full">
          <div className="h-px opacity-20 relative shrink-0 w-[20px]" data-name="separator">
            <div className="absolute inset-[1px_0_0_0]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 20 1" width="20">
                  <line id="Line 2" stroke="#606672" x2="20" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconContainer1() {
  return (
    <div className="bg-[#d6ebff] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Engage-filled">
            <div className="absolute inset-[19.04%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="12.3833" preserveAspectRatio="none" viewBox="0 0 20 12.3833" width="20">
                <path d={svgPaths.p19d483c0} fill="#1D66DE" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <DiscoverNotFilled className="flex-[1_0_0] h-full min-w-px relative" />
        </div>
      </div>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <OptimizeNotFilled className="flex-[1_0_0] h-full min-w-px overflow-clip relative" />
        </div>
      </div>
    </div>
  );
}

function IconContainer4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <ComplianceNotFilled className="flex-[1_0_0] h-full min-w-px relative" />
        </div>
      </div>
    </div>
  );
}

function Vector() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[24px] left-1/2 overflow-clip top-1/2 w-[22.65px]" data-name="Vector">
      <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 22.65 24" width="22.65">
        <g id="Layer_1-2">
          <path d={svgPaths.p35084b00} fill="#25282F" id="Vector" />
          <path d={svgPaths.p14aaad70} fill="#25282F" id="Vector_2" />
          <path d={svgPaths.p9a2eb00} fill="#25282F" id="Vector_3" />
          <path d={svgPaths.pe092080} fill="#25282F" id="Vector_4" />
          <path d={svgPaths.p3eecc100} fill="#25282F" id="Vector_5" />
          <path d={svgPaths.p360c5a80} fill="#25282F" id="Vector_6" />
          <path d={svgPaths.p199c6d80} fill="#25282F" id="Vector_7" />
          <path d={svgPaths.p1aaa8280} fill="#25282F" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Insights-not filled">
            <Vector />
          </div>
        </div>
      </div>
    </div>
  );
}

function Products() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Products">
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer1 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="font-['Sarabun:Bold',sans-serif] leading-[13px]">Engage</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer2 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Discover</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer3 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Optimize</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer4 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Protect</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer5 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top({ onToggle }: { onToggle?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px relative" data-name="Top">
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer onClick={onToggle} />
          </div>
        </div>
      </div>
      <Frame />
      <Products />
    </div>
  );
}

function Secondary() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-name="secondary">
      <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Reports" />
      <Performances className="relative shrink-0 w-full" />
      <Compliance className="relative shrink-0 w-full" />
      <VNextSecondary className="bg-[#f9fbff] h-[32px] relative rounded-[9999px] shrink-0 w-full" showArrow={false} text="Data Lab" />
      <VNextSecondary className="bg-[#f9fbff] h-[32px] relative rounded-[9999px] shrink-0 w-full" showArrow={false} text="Saved" />
      <VNextSecondary className="bg-[#f9fbff] h-[32px] relative rounded-[9999px] shrink-0 w-full" showArrow={false} text="Scheduled" />
      <VNextSecondary className="bg-[#f9fbff] h-[32px] relative rounded-[9999px] shrink-0 w-full" showArrow={false} text="More Reports" />
    </div>
  );
}

function Items() {
  return (
    <div className="bg-[#f9fbff] h-full relative rounded-tl-[16px] shrink-0 w-[252px]" data-name="Items">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center p-[12px] relative size-full">
          <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Dashboard" />
          <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Partners" />
          <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Campaign Manager" />
          <Secondary />
          <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Transactions" />
          <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Content" />
          <VNextPrimary className="bg-[#f9fbff] h-[40px] relative rounded-[9999px] shrink-0 w-full" text="Contracts" />
        </div>
      </div>
    </div>
  );
}

function SecondarySideNav({ visible }: { visible: boolean }) {
  return (
    <div
      className="content-stretch flex h-full items-center relative shrink-0 overflow-hidden"
      data-name="Secondary side nav"
      style={{ width: visible ? 252 : 0, opacity: visible ? 1 : 0, transition: "width 0.25s ease, opacity 0.15s ease" }}
    >
      <Items />
    </div>
  );
}

export default function VNextSideNav() {
  const [sideNavOpen, setSideNavOpen] = useState(true);

  return (
    <div className="bg-[#edf1f9] relative size-full" data-name="VNext Side Nav">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center relative size-full">
          <div className="bg-[#edf1f9] h-full relative shrink-0" data-name="Side Nav / Products">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col items-start relative size-full">
                <Top onToggle={() => setSideNavOpen((v) => !v)} />
              </div>
            </div>
          </div>
          <SecondarySideNav visible={sideNavOpen} />
        </div>
      </div>
    </div>
  );
}