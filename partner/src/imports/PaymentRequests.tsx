import svgPaths from "./svg-cg0j7df4ji";
import imgPartnerProfilePicture from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgBrandProfilePicture from "figma:asset/0bbc9f2815bba129c675053e13d50767bfb45b6f.png";

function Logo() {
  return (
    <div className="h-[24px] relative shrink-0 w-[69.786px]" data-name="Logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.7856 24">
        <g id="Logo">
          <path clipRule="evenodd" d={svgPaths.p35e56a00} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p2fe46d80} fill="var(--fill-0, black)" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p16392940} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p19c43500} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p73b2b80} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p229ea180} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.pca7f500} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_7" />
          <path clipRule="evenodd" d={svgPaths.p35ed4790} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_8" />
          <path clipRule="evenodd" d={svgPaths.pbce000} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_9" />
          <path clipRule="evenodd" d={svgPaths.p1fb00800} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_10" />
          <path clipRule="evenodd" d={svgPaths.p38600b80} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_11" />
          <path d={svgPaths.p2fe46d80} fill="var(--fill-0, black)" id="Vector_12" />
          <path clipRule="evenodd" d={svgPaths.p16392940} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_13" />
          <path clipRule="evenodd" d={svgPaths.p19c43500} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_14" />
          <path clipRule="evenodd" d={svgPaths.p73b2b80} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_15" />
          <path clipRule="evenodd" d={svgPaths.p1fb00800} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_16" />
          <path clipRule="evenodd" d={svgPaths.p38600b80} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_17" />
          <path d={svgPaths.p1916f900} fill="var(--fill-0, #A9B4BD)" id="Vector_18" />
          <path d={svgPaths.p18de9400} fill="var(--fill-0, black)" id="Vector_19" />
          <path d={svgPaths.p2286c00} fill="var(--fill-0, #F5333F)" id="Vector_20" />
        </g>
      </svg>
    </div>
  );
}

function PartnerProfilePicture() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Partner Profile Picture">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture} />
    </div>
  );
}

function PartnerAvatar() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Partner avatar">
      <PartnerProfilePicture />
    </div>
  );
}

function ArrowDown() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="arrow-down">
          <path d={svgPaths.p382bad00} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="Icon Container">
      <ArrowDown />
    </div>
  );
}

function AccountName() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center max-w-[289px] pl-[4px] pr-[16px] py-[5px] relative rounded-[9999px] shrink-0" data-name="Account Name">
      <PartnerAvatar />
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center">Christine Chun</p>
      <IconContainer />
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Left side">
      <Logo />
      <AccountName />
    </div>
  );
}

function ArrowDown1() {
  return (
    <div className="aspect-[12/12] flex-[1_0_0] min-h-px min-w-px relative" data-name="arrow-down">
      <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
          <path d={svgPaths.pc248880} fill="var(--fill-0, #25282F)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function VNextDropdownIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown1 />
    </div>
  );
}

function DropdownIconContainer() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <VNextDropdownIcon />
    </div>
  );
}

function TertiaryButton() {
  return (
    <div className="bg-[#edf1f9] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Discover</p>
      </div>
      <DropdownIconContainer />
    </div>
  );
}

function PartnerTopNavTabs() {
  return (
    <div className="content-stretch flex flex-col items-start max-h-[70px] overflow-clip relative shrink-0" data-name="Partner Top Nav Tabs">
      <TertiaryButton />
    </div>
  );
}

function ArrowDown2() {
  return (
    <div className="aspect-[12/12] flex-[1_0_0] min-h-px min-w-px relative" data-name="arrow-down">
      <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
          <path d={svgPaths.pc248880} fill="var(--fill-0, #25282F)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function VNextDropdownIcon1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown2 />
    </div>
  );
}

function DropdownIconContainer1() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <VNextDropdownIcon1 />
    </div>
  );
}

function TertiaryButton1() {
  return (
    <div className="bg-[#edf1f9] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Manage</p>
      </div>
      <DropdownIconContainer1 />
    </div>
  );
}

function PartnerTopNavTabs1() {
  return (
    <div className="content-stretch flex flex-col items-start max-h-[70px] overflow-clip relative shrink-0" data-name="Partner Top Nav Tabs">
      <TertiaryButton1 />
    </div>
  );
}

function TertiaryButton2() {
  return (
    <div className="bg-[#edf1f9] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Links</p>
      </div>
    </div>
  );
}

function PartnerTopNavTabs2() {
  return (
    <div className="content-stretch flex flex-col items-start max-h-[70px] overflow-clip relative shrink-0" data-name="Partner Top Nav Tabs">
      <TertiaryButton2 />
    </div>
  );
}

function ArrowDown3() {
  return (
    <div className="aspect-[12/12] flex-[1_0_0] min-h-px min-w-px relative" data-name="arrow-down">
      <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
          <path d={svgPaths.pc248880} fill="var(--fill-0, #25282F)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function VNextDropdownIcon2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown3 />
    </div>
  );
}

function DropdownIconContainer2() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <VNextDropdownIcon2 />
    </div>
  );
}

function TertiaryButton3() {
  return (
    <div className="bg-[#edf1f9] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Insights</p>
      </div>
      <DropdownIconContainer2 />
    </div>
  );
}

function PartnerTopNavTabs3() {
  return (
    <div className="content-stretch flex flex-col items-start max-h-[70px] overflow-clip relative shrink-0" data-name="Partner Top Nav Tabs">
      <TertiaryButton3 />
    </div>
  );
}

function ArrowDown4() {
  return (
    <div className="aspect-[12/12] flex-[1_0_0] min-h-px min-w-px relative" data-name="arrow-down">
      <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
          <path d={svgPaths.pc248880} fill="var(--fill-0, #25282F)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function VNextDropdownIcon3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown4 />
    </div>
  );
}

function DropdownIconContainer3() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <VNextDropdownIcon3 />
    </div>
  );
}

function TertiaryButton4() {
  return (
    <div className="bg-[#edf1f9] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Tools</p>
      </div>
      <DropdownIconContainer3 />
    </div>
  );
}

function PartnerTopNavTabs4() {
  return (
    <div className="content-stretch flex flex-col items-start max-h-[70px] overflow-clip relative shrink-0" data-name="Partner Top Nav Tabs">
      <TertiaryButton4 />
    </div>
  );
}

function PartnerTopNavGroups() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Partner Top Nav Groups">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center px-[8px] py-[12px] relative w-full">
          <PartnerTopNavTabs />
          <PartnerTopNavTabs1 />
          <PartnerTopNavTabs2 />
          <PartnerTopNavTabs3 />
          <PartnerTopNavTabs4 />
        </div>
      </div>
    </div>
  );
}

function Search() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Search">
          <path clipRule="evenodd" d={svgPaths.pb44c500} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <Search />
    </div>
  );
}

function TertiaryIconButton() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
      <IconContainer1 />
    </div>
  );
}

function Message() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Message">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[14.049px] left-1/2 top-[calc(50%+0.02px)] w-[16px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 14.0488">
          <path clipRule="evenodd" d={svgPaths.p25c3e930} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <Message />
    </div>
  );
}

function TertiaryIconButton1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
      <IconContainer2 />
    </div>
  );
}

function Notification() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Notification">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
      </svg>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <Notification />
    </div>
  );
}

function TertiaryIconButton2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
      <IconContainer3 />
    </div>
  );
}

function TaskManager() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="task-manager">
      <div className="absolute inset-[5.73%_-0.52%_1.56%_-0.52%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1667 14.8333">
          <path clipRule="evenodd" d={svgPaths.p1adfb900} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function IconContainer4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <TaskManager />
    </div>
  );
}

function TertiaryIconButton3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
      <IconContainer4 />
    </div>
  );
}

function NavHelp() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Nav-help">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path clipRule="evenodd" d={svgPaths.p22921500} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
      </svg>
    </div>
  );
}

function IconContainer5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <NavHelp />
    </div>
  );
}

function TertiaryIconButton4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
      <IconContainer5 />
    </div>
  );
}

function IconButtonContainer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Icon Button Container">
      <TertiaryIconButton />
      <TertiaryIconButton1 />
      <TertiaryIconButton2 />
      <TertiaryIconButton3 />
      <TertiaryIconButton4 />
    </div>
  );
}

function ArrowDown5() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="arrow-down">
          <path d={svgPaths.p382bad00} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="Icon Container">
      <ArrowDown5 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0">
      <IconContainer6 />
    </div>
  );
}

function SpaciousStatusFinanceWidget() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center pl-[16px] pr-[12px] relative rounded-[9999px] shrink-0" data-name="Spacious Status (finance widget)">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center">$0.00</p>
      <Frame />
    </div>
  );
}

function PartnerAvatar1() {
  return (
    <div className="bg-[rgba(0,0,0,0.2)] content-stretch flex flex-col items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Partner avatar">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[24px]">C</p>
      </div>
    </div>
  );
}

function Statuses() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Statuses">
      <SpaciousStatusFinanceWidget />
      <PartnerAvatar1 />
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="Right Side">
      <IconButtonContainer />
      <Statuses />
    </div>
  );
}

function VNextDesktopTopNav() {
  return (
    <div className="absolute bg-[#edf1f9] content-stretch flex h-[70px] items-center justify-between left-0 px-[16px] right-0 top-0" data-name="VNext Desktop Top Nav">
      <LeftSide />
      <PartnerTopNavGroups />
      <RightSide />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Title">
      <div className="capitalize flex flex-col font-['Sarabun:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[24px] whitespace-nowrap">
        <p className="leading-[33px]">Payment Requests</p>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Title">
      <Title1 />
    </div>
  );
}

function PrimaryButton() {
  return (
    <div className="bg-[#1d66de] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">
        <p className="leading-[19px] whitespace-pre-wrap">Create Payment Request</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[30px] items-start relative shrink-0 w-full">
      <Title />
      <PrimaryButton />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Frame10 />
    </div>
  );
}

function FilterButton() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Month</p>
      </div>
    </div>
  );
}

function FilterButton1() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Brand</p>
      </div>
    </div>
  );
}

function FilterButton2() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Type</p>
      </div>
    </div>
  );
}

function FilterButton3() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Status</p>
      </div>
    </div>
  );
}

function TertiaryButton5() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">{`Clear All `}</p>
      </div>
    </div>
  );
}

function FilterGroup() {
  return (
    <div className="content-start flex flex-wrap gap-[10px] items-start relative shrink-0 w-full" data-name="Filter Group">
      <FilterButton />
      <FilterButton1 />
      <FilterButton2 />
      <FilterButton3 />
      <TertiaryButton5 />
    </div>
  );
}

function VnextCheckbox() {
  return (
    <div className="relative rounded-[3px] shrink-0 size-[16px]" data-name="VNEXT Checkbox">
      <div aria-hidden="true" className="absolute border-[#818181] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function CheckboxInput() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Checkbox Input">
      <VnextCheckbox />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Select all</p>
      </div>
    </div>
  );
}

function LeftSide1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Left side">
      <CheckboxInput />
      <p className="font-['Avenir_Next:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#121212] text-[14px]">|</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#121212] text-[14px]">1 rows</p>
    </div>
  );
}

function ShowHide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Show / Hide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Show / Hide">
          <path clipRule="evenodd" d={svgPaths.p367c6700} fill="var(--fill-0, #121212)" fillRule="evenodd" id="table" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <ShowHide />
    </div>
  );
}

function TertiaryIconButton5() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer7 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <TertiaryIconButton5 />
    </div>
  );
}

function RightSide1() {
  return (
    <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0" data-name="Right side">
      <Frame1 />
    </div>
  );
}

function TableActions() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Table Actions">
      <LeftSide1 />
      <RightSide1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Brand</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[9]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[103.59%] left-0 max-w-none top-[-1.92%] w-[103.32%]" src={imgBrandProfilePicture} />
      </div>
    </div>
  );
}

function SquareBrandAvatar() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[24px]" data-name="Square Brand Avatar">
      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <BrandProfilePicture />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[12px] text-ellipsis w-full whitespace-nowrap">Marriot Bonvoy</p>
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[16px] relative size-full">
          <SquareBrandAvatar />
          <Container />
        </div>
      </div>
    </div>
  );
}

function TableColumn() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading />
      <TableCell />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Type</p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[11]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[12px] text-ellipsis w-full whitespace-nowrap">New Payment Sent</p>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[7]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function TableColumn1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading1 />
      <TableCell1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Created on</p>
    </div>
  );
}

function Heading2() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[11]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame4 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[12px] text-ellipsis w-full whitespace-nowrap">Jun 4, 2025</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function TableColumn2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading2 />
      <TableCell2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Due On</p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[11]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[12px] text-ellipsis w-full whitespace-nowrap">Jun 6, 2025</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function TableColumn3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading3 />
      <TableCell3 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Amount</p>
    </div>
  );
}

function Heading4() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[11]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[12px] text-ellipsis w-full whitespace-nowrap">$100.00</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function TableColumn4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading4 />
      <TableCell4 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Payment Status</p>
    </div>
  );
}

function Heading5() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[11]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[12px] text-ellipsis w-full whitespace-nowrap">Transferred</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function TableColumn5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading5 />
      <TableCell5 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Status</p>
    </div>
  );
}

function Heading6() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[9]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function VnextBadge() {
  return (
    <div className="bg-[#b6ffc9] content-stretch flex gap-[4px] h-[24px] items-center justify-center px-[12px] relative rounded-[9999px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#275143] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Approved</p>
      </div>
    </div>
  );
}

function FinanceBadge() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Finance Badge">
      <VnextBadge />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <FinanceBadge />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function TableColumn6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading6 />
      <TableCell6 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <TableColumn />
      <TableColumn1 />
      <TableColumn2 />
      <TableColumn3 />
      <TableColumn4 />
      <TableColumn5 />
      <TableColumn6 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[30px] h-[730px] items-start left-0 p-[32px] top-[70px] w-[1440px]">
      <Frame11 />
      <FilterGroup />
      <TableActions />
      <Frame12 />
    </div>
  );
}

export default function PaymentRequests() {
  return (
    <div className="bg-white relative size-full" data-name="Payment Requests">
      <VNextDesktopTopNav />
      <Frame9 />
    </div>
  );
}