import svgPaths from "./svg-izp0gmiicz";
import imgPartnerProfilePicture from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";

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
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center pl-[4px] pr-[16px] py-[5px] relative rounded-[9999px] shrink-0" data-name="Account Name">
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

function ArrowDown1() {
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
      <ArrowDown1 />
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
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center">$0.00</p>
      <Frame />
    </div>
  );
}

function PartnerAvatar1() {
  return (
    <div className="bg-[#8a959d] content-stretch flex flex-col items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Partner avatar">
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

function VNextDropdownIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown2 />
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
        <p className="leading-[19px] whitespace-pre-wrap">Discover</p>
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

function VNextDropdownIcon1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown3 />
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
        <p className="leading-[19px] whitespace-pre-wrap">Manage</p>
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
        <p className="leading-[19px] whitespace-pre-wrap">Links</p>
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

function VNextDropdownIcon2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
      <ArrowDown4 />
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
        <p className="leading-[19px] whitespace-pre-wrap">Insights</p>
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

function ArrowDown5() {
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
      <ArrowDown5 />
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
        <p className="leading-[19px] whitespace-pre-wrap">Tools</p>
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
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[4px] items-center justify-center left-1/2 px-[16px] py-[12px] top-[-1px]" data-name="Partner Top Nav Groups">
      <PartnerTopNavTabs />
      <PartnerTopNavTabs1 />
      <PartnerTopNavTabs2 />
      <PartnerTopNavTabs3 />
      <PartnerTopNavTabs4 />
    </div>
  );
}

function VNextDesktopTopNav() {
  return (
    <div className="absolute bg-[#edf1f9] content-stretch flex h-[70px] items-center justify-between left-0 px-[16px] right-0 top-0" data-name="VNext Desktop Top Nav">
      <LeftSide />
      <RightSide />
      <PartnerTopNavGroups />
    </div>
  );
}

function Top() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Top">
      <div className="capitalize flex flex-col font-['Sarabun:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[24px] whitespace-nowrap">
        <p className="leading-[33px]">{`Create Payment Request `}</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Label">
      <Top />
    </div>
  );
}

function X() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0001 12">
        <g id="X">
          <path clipRule="evenodd" d={svgPaths.p2d1a5700} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function VNextIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="VNext icon">
      <X />
    </div>
  );
}

function CloseButton() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[10px] items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Close button">
      <VNextIcon />
    </div>
  );
}

function FormHeader() {
  return (
    <div className="content-stretch flex gap-[8px] h-[51px] items-start relative shrink-0 w-full" data-name="Form Header">
      <Label />
      <CloseButton />
    </div>
  );
}

function FieldLabelOptional() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Field label + Optional">
      <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#121212] text-[16px]">Request from</p>
    </div>
  );
}

function SubFormHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="sub-form-header">
      <FieldLabelOptional />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content] whitespace-pre-wrap">Specify the Brand you requesting funds from.</p>
    </div>
  );
}

function ArrowDown6() {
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

function VNextIcon1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext icon">
      <ArrowDown6 />
    </div>
  );
}

function SelectInput() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-[246px]" data-name="Select Input">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#25282f] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-[18px] overflow-hidden">Adidas (123456)</p>
        </div>
        <VNextIcon1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start pb-[30px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-[0_0_-1px_0] pointer-events-none" />
      <SubFormHeader />
      <SelectInput />
    </div>
  );
}

function FieldLabelOptional1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Field label + Optional">
      <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#121212] text-[16px]">Amount</p>
    </div>
  );
}

function SubFormHeader1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="sub-form-header">
      <FieldLabelOptional1 />
    </div>
  );
}

function DollarSign() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="dollar-sign">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="dollar-sign">
          <path d={svgPaths.p17489e40} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <DollarSign />
    </div>
  );
}

function MoneyInput() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-[246px]" data-name="Money Input">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <IconContainer7 />
        <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#25282f] text-[14px]">USD</p>
        <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#25282f] text-[14px]">300.00</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <MoneyInput />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame11 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start pb-[30px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-[0_0_-1px_0] pointer-events-none" />
      <SubFormHeader1 />
      <Frame12 />
    </div>
  );
}

function FieldLabelOptional2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Field label + Optional">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#121212] text-[14px]">Program</p>
    </div>
  );
}

function SubFormHeader2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="sub-form-header">
      <FieldLabelOptional2 />
    </div>
  );
}

function ArrowDown7() {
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

function VNextIcon2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext icon">
      <ArrowDown7 />
    </div>
  );
}

function SelectInput1() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-[246px]" data-name="Select Input">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#25282f] text-[0px] text-ellipsis whitespace-nowrap">
          <p className="overflow-hidden text-[14px]">
            <span className="leading-[18px]">{`Program 1 `}</span>
            <span className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic">(12345)</span>
          </p>
        </div>
        <VNextIcon2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <SubFormHeader2 />
      <SelectInput1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Frame7 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame16 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-[30px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <Frame17 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Transaction details</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#757575] text-[14px] w-[min-content] whitespace-pre-wrap">Specify a program to associate the payment request to.</p>
      <Frame13 />
    </div>
  );
}

function FieldLabelOptional3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Field label + Optional">
      <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#121212] text-[16px]">Requested payment date</p>
    </div>
  );
}

function SubFormHeader3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="sub-form-header">
      <FieldLabelOptional3 />
    </div>
  );
}

function VnextRadio() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="VNEXT Radio">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Radio">
          <path d={svgPaths.p1e6fe700} fill="var(--fill-0, white)" id="off copy 2" stroke="var(--stroke-0, #121212)" strokeWidth="1.5" />
          <path clipRule="evenodd" d={svgPaths.p252a5000} fill="var(--fill-0, #121212)" fillRule="evenodd" id="off copy 3" />
        </g>
      </svg>
    </div>
  );
}

function RadioInput() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Radio Input">
      <VnextRadio />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Specify payment date</p>
      </div>
    </div>
  );
}

function Calendar() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Calendar">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Calendar">
          <path d={svgPaths.p270c7100} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function VNextCalendarIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="VNext calendar icon">
      <Calendar />
    </div>
  );
}

function Date() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="Date">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[10px] relative size-full">
          <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#25282f] text-[14px]">Jun 06, 2025</p>
          <VNextCalendarIcon />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pl-[26px] relative w-full">
        <Date />
      </div>
    </div>
  );
}

function VnextRadio1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="VNEXT Radio">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="VNEXT Radio">
          <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Radio" r="7.25" stroke="var(--stroke-0, #757575)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function RadioInput1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Radio Input">
      <VnextRadio1 />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Pay immediately</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <RadioInput />
      <Frame2 />
      <RadioInput1 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start pb-[30px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-[0_0_-1px_0] pointer-events-none" />
      <SubFormHeader3 />
      <Frame1 />
    </div>
  );
}

function FieldLabelOptional4() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Field label + Optional">
      <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#121212] text-[16px]">Message</p>
    </div>
  );
}

function SubFormHeader4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="sub-form-header">
      <FieldLabelOptional4 />
    </div>
  );
}

function RichTextEditorIconsUndo() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/undo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/undo">
          <path d={svgPaths.p110c9f00} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsUndo />
    </div>
  );
}

function Buttons() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer8 />
    </div>
  );
}

function RichTextEditorIconsRedo() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/redo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/redo">
          <path d={svgPaths.p2d60df00} fill="var(--fill-0, #A7A7A7)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsRedo />
    </div>
  );
}

function Buttons1() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer9 />
    </div>
  );
}

function Separator() {
  return (
    <div className="h-full relative w-[32px]" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 2" stroke="var(--stroke-0, #CACFD3)" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ArrowDown8() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="arrow-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="arrow-down">
          <path clipRule="evenodd" d={svgPaths.p17277d00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function VNextIcon3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="VNext icon">
      <ArrowDown8 />
    </div>
  );
}

function SelectInput2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center overflow-clip px-[8px] py-[3px] relative rounded-[8px] shrink-0 w-[208px]" data-name="Select Input">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#121212] text-[14px]">
        <p className="leading-[18px] whitespace-pre-wrap">Font Family</p>
      </div>
      <VNextIcon3 />
    </div>
  );
}

function Separator1() {
  return (
    <div className="h-full relative w-[32px]" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 2" stroke="var(--stroke-0, #CACFD3)" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function RichTextEditorIconsFontSize() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/font-size">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/font-size">
          <g id="Vector">
            <path d={svgPaths.pd301200} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p328e0c00} fill="var(--fill-0, #121212)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsFontSize />
    </div>
  );
}

function ArrowTinyDown() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="arrow-tiny-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="arrow-tiny-down">
          <path d="M6 10.5L0 4.5H12L6 10.5Z" fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <ArrowTinyDown />
    </div>
  );
}

function Buttons2() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center min-w-[32px] px-[8px] relative rounded-[9999px] shrink-0" data-name="Buttons">
      <IconContainer10 />
      <IconContainer11 />
    </div>
  );
}

function RichTextEditorIconsBold() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/bold">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/bold">
          <path clipRule="evenodd" d={svgPaths.p17b7e00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsBold />
    </div>
  );
}

function Buttons3() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer12 />
    </div>
  );
}

function RichTextEditorIconsMoreTextOptions() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/more-text-options">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/more-text-options">
          <path d={svgPaths.p33e29900} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsMoreTextOptions />
    </div>
  );
}

function Buttons4() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer13 />
    </div>
  );
}

function Separator2() {
  return (
    <div className="h-full relative w-[32px]" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 2" stroke="var(--stroke-0, #CACFD3)" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function RichTextEditorIconsAlign() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/align">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/align">
          <g id="Vector">
            <path d={svgPaths.p2935d600} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p878ff80} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p401080} fill="var(--fill-0, #121212)" />
            <path d="M1 2H15.05V3.71429H1V2Z" fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p3f8b3180} fill="var(--fill-0, #121212)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsAlign />
    </div>
  );
}

function Buttons5() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer14 />
    </div>
  );
}

function RichTextEditorIconsNumberList() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/number-list">
      <div className="absolute inset-[0_-0.93%_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1494 16">
          <g id="Rich Text Editor Icons/number-list">
            <g id="Vector">
              <path d={svgPaths.p84f4c80} fill="var(--fill-0, #121212)" />
              <path d={svgPaths.p110fd900} fill="var(--fill-0, #121212)" />
              <path d={svgPaths.p30eb0a00} fill="var(--fill-0, #121212)" />
              <path d={svgPaths.p61ff400} fill="var(--fill-0, #121212)" />
              <path d={svgPaths.p2f4373f2} fill="var(--fill-0, #121212)" />
              <path d={svgPaths.p999b200} fill="var(--fill-0, #121212)" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconContainer15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsNumberList />
    </div>
  );
}

function Buttons6() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer15 />
    </div>
  );
}

function RichTextEditorIconsBulletList() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/bullet-list">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.005 16">
        <g id="Rich Text Editor Icons/bullet-list">
          <g id="Vector">
            <path d={svgPaths.p2f761400} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p27f70880} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p368bec80} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p3c65c300} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.pff90170} fill="var(--fill-0, #121212)" />
            <path d={svgPaths.p13e840} fill="var(--fill-0, #121212)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer16() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsBulletList />
    </div>
  );
}

function Buttons7() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer16 />
    </div>
  );
}

function RichTextEditorIconsMoreParagraphOptions() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/more-paragraph-options">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/more-paragraph-options">
          <path d={svgPaths.p1a011c00} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer17() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsMoreParagraphOptions />
    </div>
  );
}

function Buttons8() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer17 />
    </div>
  );
}

function Separator3() {
  return (
    <div className="h-full relative w-[32px]" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 2" stroke="var(--stroke-0, #CACFD3)" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function RichTextEditorIconsInsertImage() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Rich Text Editor Icons/insert-image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Rich Text Editor Icons/insert-image">
          <path d={svgPaths.p327f400} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer18() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <RichTextEditorIconsInsertImage />
    </div>
  );
}

function Buttons9() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Buttons">
      <IconContainer18 />
    </div>
  );
}

function Menu() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Menu">
      <Buttons />
      <Buttons1 />
      <div className="flex flex-row items-center self-stretch">
        <div className="flex h-full items-center justify-center relative shrink-0 w-px" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none h-full">
            <Separator />
          </div>
        </div>
      </div>
      <SelectInput2 />
      <div className="flex flex-row items-center self-stretch">
        <div className="flex h-full items-center justify-center relative shrink-0 w-px" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none h-full">
            <Separator1 />
          </div>
        </div>
      </div>
      <Buttons2 />
      <Buttons3 />
      <Buttons4 />
      <div className="flex flex-row items-center self-stretch">
        <div className="flex h-full items-center justify-center relative shrink-0 w-px" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none h-full">
            <Separator2 />
          </div>
        </div>
      </div>
      <Buttons5 />
      <Buttons6 />
      <Buttons7 />
      <Buttons8 />
      <div className="flex flex-row items-center self-stretch">
        <div className="flex h-full items-center justify-center relative shrink-0 w-px" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none h-full">
            <Separator3 />
          </div>
        </div>
      </div>
      <Buttons9 />
    </div>
  );
}

function Separator4() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 608 1">
            <line id="Line 2" stroke="var(--stroke-0, #CACFD3)" x2="608" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="flex flex-row justify-end size-full">
        <div className="content-stretch flex gap-[8px] items-start justify-end pl-[8px] pr-[4px] py-[8px] relative size-full">
          <div className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] whitespace-pre-wrap">
            <p className="mb-0">{`Hi `}</p>
            <p className="mb-0">&nbsp;</p>
            <p className="mb-0">I deserve a bonus of $300.00.</p>
            <p className="mb-0">&nbsp;</p>
            <p>
              Thanks,
              <br aria-hidden="true" />
              <br aria-hidden="true" />
              Christine Chun
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextArea() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-end min-h-px min-w-px overflow-clip relative rounded-[8px] w-full" data-name="Text Area">
      <Content1 />
    </div>
  );
}

function RichTextEditor() {
  return (
    <div className="bg-white h-[191px] relative rounded-[8px] shrink-0 w-[616px]" data-name="Rich Text Editor">
      <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[4px] relative rounded-[inherit] size-full">
        <Menu />
        <Separator4 />
        <TextArea />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <RichTextEditor />
    </div>
  );
}

function FieldLabelOptional5() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Field label + Optional">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#121212] text-[14px]">Attachments</p>
    </div>
  );
}

function SubFormHeader5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="sub-form-header">
      <FieldLabelOptional5 />
    </div>
  );
}

function SecondaryButton() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[19px] whitespace-pre-wrap">Choose File</p>
      </div>
    </div>
  );
}

function FileInput() {
  return (
    <div className="content-stretch flex gap-[10px] h-[30px] items-center relative shrink-0" data-name="File Input">
      <SecondaryButton />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#757575] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">{`or drag & drop file`}</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Icon">
      <div className="bg-[#cacfd3] col-1 ml-0 mt-0 rounded-[4px] row-1 size-[30px]" />
      <p className="col-1 font-['Mulish:Regular',sans-serif] font-normal leading-[24px] ml-[6px] mt-[3px] relative row-1 text-[9px] text-white">PDF</p>
    </div>
  );
}

function XMarkInvert() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="x-mark-invert">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="x-mark-invert">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p1caec100} fill="#CACFD3" fillRule="evenodd" />
            <path d={svgPaths.p28336d00} fill="var(--fill-0, white)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer19() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <XMarkInvert />
    </div>
  );
}

function FileInput1() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-[266px]" data-name="File Input">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[8px] py-[4px] relative rounded-[inherit] size-full">
        <Icon />
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#121212] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-[18px] overflow-hidden">Christine_Chun_TemplateTerms.pdf</p>
        </div>
        <IconContainer19 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <FileInput1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <SubFormHeader5 />
      <FileInput />
      <Frame10 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Frame9 />
      <Frame5 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start pb-[30px] relative shrink-0 w-full">
      <SubFormHeader4 />
      <Frame8 />
    </div>
  );
}

function Content() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative w-full">
        <FormHeader />
        <Frame3 />
        <Frame6 />
        <Frame14 />
        <Frame15 />
        <Frame4 />
      </div>
    </div>
  );
}

function PrimaryButton() {
  return (
    <div className="bg-[#1d66de] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">
        <p className="leading-[19px] whitespace-pre-wrap">Request $500.00</p>
      </div>
    </div>
  );
}

function FormFooter() {
  return (
    <div className="bg-white relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Form Footer">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-solid border-t inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[32px] py-[12px] relative w-full">
          <PrimaryButton />
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 min-h-[857px] top-[70px] w-[1440px]" data-name="Form">
      <Content />
      <FormFooter />
    </div>
  );
}

export default function PaymentRequests() {
  return (
    <div className="bg-white relative size-full" data-name="Payment Requests">
      <VNextDesktopTopNav />
      <Form />
    </div>
  );
}