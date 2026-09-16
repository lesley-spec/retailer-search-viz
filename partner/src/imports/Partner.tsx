import svgPaths from "./svg-egkz816wpo";
import imgPartnerProfilePicture from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgBrandProfilePicture from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgImage104 from "figma:asset/bc8e3e12bfb65a9373c79939025b3f991e4ac9a7.png";
import imgImage105 from "figma:asset/357639ddf3a2a16c1821d914a6280a2652fd0050.png";
import imgScreenShot20220413At4421 from "figma:asset/38e5800330805b4d55c9e0864c0522cba61ea0db.png";
import imgScreenShot20211027At11221 from "figma:asset/14681b7bc48bc1a6cd52c88f4081bc39085663b5.png";
import imgScreenShot20200916At205 from "figma:asset/17eea8fcb59e4546b9709eed339cda5c26a23ee2.png";
import { imgRectangle71 } from "./svg-ety2f";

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
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[9999px]" />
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
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#25282f] text-[14px] text-center">$4,435.00</p>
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
    <div className="absolute bg-[#edf1f9] content-stretch flex h-[64px] items-center justify-between left-0 px-[16px] right-0 top-0" data-name="VNext Desktop Top Nav">
      <LeftSide />
      <PartnerTopNavGroups />
      <RightSide />
    </div>
  );
}

function PartnerNav() {
  return (
    <div className="absolute bg-[#edf1f9] bottom-[-420px] left-0 top-0 w-[1440px]" data-name="Partner Nav">
      <VNextDesktopTopNav />
    </div>
  );
}

function Group() {
  return (
    <div className="relative shrink-0 size-[30px]">
      <div className="absolute inset-[-10%_-13.33%_-16.67%_-13.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 38">
          <g filter="url(#filter0_d_1_6347)" id="Group 88">
            <path clipRule="evenodd" d={svgPaths.p25e499c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Oval" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="38" id="filter0_d_1_6347" width="38" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="2" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_6347" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_6347" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function QuestionMark() {
  return (
    <div className="absolute left-[40px] size-[12px] top-0" data-name="question-mark">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="question-mark">
          <g id="question mark">
            <path d={svgPaths.p1bf6f680} fill="white" />
            <path d={svgPaths.p2179880} fill="white" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Help() {
  return (
    <div className="absolute bottom-[-400px] content-stretch flex gap-[10px] items-start right-[20px] shadow-[0px_1px_4px_0px_rgba(255,255,255,0)]" data-name="help">
      <Group />
      <QuestionMark />
    </div>
  );
}

function DeprecateTooltip() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="(DEPRECATE) tooltip">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="(DEPRECATE) tooltip">
          <path d={svgPaths.p190bed00} id="Vector" stroke="var(--stroke-0, #CACFD3)" />
          <g id="Vector_2">
            <path d={svgPaths.pe3aa640} fill="var(--fill-0, #25282F)" />
            <path d={svgPaths.p9ab200} fill="var(--fill-0, #25282F)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame123() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[23px] not-italic relative shrink-0 text-[#25282f] text-[18px]">Balance</p>
      <DeprecateTooltip />
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="arrow-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="arrow-right">
          <path clipRule="evenodd" d={svgPaths.p818d800} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame123 />
      <ArrowRight />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex h-[13px] items-center justify-end relative shrink-0">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[13px] not-italic opacity-99 relative shrink-0 text-[#818181] text-[10px]">Auto withdraw when $10,000.00 (25%)</p>
    </div>
  );
}

function Frame112() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[131px]">
      <p className="capitalize font-['Sarabun:Bold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#25282f] text-[24px]">$4,435.00</p>
      <Frame53 />
    </div>
  );
}

function Frame122() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
      <Frame75 />
      <Frame112 />
    </div>
  );
}

function Frame117() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame122 />
        </div>
      </div>
    </div>
  );
}

function VerticalSpacing() {
  return (
    <div className="h-[56px] relative shrink-0 w-px" data-name="Vertical spacing">
      <div className="absolute bg-[#cacfd3] inset-0" />
    </div>
  );
}

function DeprecateTooltip1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="(DEPRECATE) tooltip">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="(DEPRECATE) tooltip">
          <path d={svgPaths.p190bed00} id="Vector" stroke="var(--stroke-0, #CACFD3)" />
          <g id="Vector_2">
            <path d={svgPaths.pe3aa640} fill="var(--fill-0, #25282F)" />
            <path d={svgPaths.p9ab200} fill="var(--fill-0, #25282F)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame118() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Total Pending</p>
      <DeprecateTooltip1 />
    </div>
  );
}

function Frame120() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
      <Frame118 />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] w-full">
        <p className="leading-[19px] whitespace-pre-wrap">$1,412.50</p>
      </div>
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="arrow-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="arrow-right">
          <path clipRule="evenodd" d={svgPaths.p818d800} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame120 />
      <ArrowRight1 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative">
      <div className="content-stretch flex items-start p-[16px] relative w-full">
        <Frame26 />
      </div>
    </div>
  );
}

function VerticalSpacing1() {
  return (
    <div className="h-[56px] relative shrink-0 w-px" data-name="Vertical spacing">
      <div className="absolute bg-[#cacfd3] inset-0" />
    </div>
  );
}

function StageCoachPills() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[219.5px]" data-name="Stage coach pills">
      <VerticalSpacing />
      <Frame28 />
      <VerticalSpacing1 />
    </div>
  );
}

function DeprecateTooltip2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="(DEPRECATE) tooltip">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="(DEPRECATE) tooltip">
          <path d={svgPaths.p190bed00} id="Vector" stroke="var(--stroke-0, #CACFD3)" />
          <g id="Vector_2">
            <path d={svgPaths.pe3aa640} fill="var(--fill-0, #25282F)" />
            <path d={svgPaths.p9ab200} fill="var(--fill-0, #25282F)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame119() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Today’s Earnings</p>
      <DeprecateTooltip2 />
    </div>
  );
}

function Frame121() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
      <Frame119 />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] w-full">
        <p className="leading-[19px] whitespace-pre-wrap">$350.00</p>
      </div>
    </div>
  );
}

function ArrowRight2() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="arrow-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="arrow-right">
          <path clipRule="evenodd" d={svgPaths.p818d800} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame121 />
      <ArrowRight2 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative">
      <div className="content-stretch flex items-start p-[16px] relative w-full">
        <Frame27 />
      </div>
    </div>
  );
}

function VerticalSpacing2() {
  return (
    <div className="h-[56px] relative shrink-0 w-px" data-name="Vertical spacing">
      <div className="absolute bg-[#cacfd3] inset-0" />
    </div>
  );
}

function StageCoachPills1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Stage coach pills">
      <Frame29 />
      <VerticalSpacing2 />
    </div>
  );
}

function Frame116() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <StageCoachPills />
      <StageCoachPills1 />
    </div>
  );
}

function Frame93() {
  return (
    <div className="bg-white h-[197px] relative rounded-[8px] shrink-0 w-[436px]">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Frame117 />
        <Frame116 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] h-[23.794px] leading-[23px] relative shrink-0 text-[#25282f] text-[18px] w-full whitespace-pre-wrap">Link Generator</p>
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#606672] text-[14px] w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Start by searching a brand by name or pasting a URL.</p>
      </div>
    </div>
  );
}

function Search1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Search">
          <path clipRule="evenodd" d={svgPaths.pb44c500} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function VNextIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="VNext icon">
      <Search1 />
    </div>
  );
}

function IconContainer7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon container">
      <VNextIcon />
    </div>
  );
}

function SearchInput() {
  return (
    <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] py-[7px] relative rounded-[8px] shrink-0 w-[372px]" data-name="Search Input">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <IconContainer7 />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a7a7a7] text-[14px] whitespace-nowrap">
        <p className="leading-[19px]">Adidas or www.adidas.com</p>
      </div>
    </div>
  );
}

function Frame95() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <SearchInput />
    </div>
  );
}

function Alert() {
  return (
    <div className="bg-[#f0f1f3] max-w-[900px] relative rounded-[8px] shrink-0 w-full" data-name="Alert">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center max-w-[inherit] p-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[0px] text-[12px] whitespace-pre-wrap">
            <span className="font-['Sarabun:Bold',sans-serif] leading-[15px]">Tip:</span>
            <span className="leading-[15px]">{` Create `}</span>
            <span className="font-['Sarabun:Bold',sans-serif] leading-[15px]">Campaign Task</span>
            <span className="leading-[15px]">{` links by searching the brand’s name.`}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
        <Frame48 />
        <Frame95 />
        <Alert />
      </div>
    </div>
  );
}

function DashWidgetSearch() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[8px] shrink-0 w-[436px]" data-name="Dash Widget - Search">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Frame49 />
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-stretch flex font-['Sarabun:SemiBold',sans-serif] gap-[8px] items-center not-italic relative shrink-0 text-[#25282f] w-full">
      <p className="flex-[1_0_0] leading-[23px] min-h-px min-w-px relative text-[18px] whitespace-pre-wrap">Tasks</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid leading-[18px] relative shrink-0 text-[14px] underline">View All</p>
    </div>
  );
}

function PartnerAvatar2() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Partner avatar">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[24px]">VL</p>
      </div>
    </div>
  );
}

function Frame104() {
  return (
    <div className="content-stretch flex font-['Sarabun:Regular',sans-serif] gap-[8px] items-start leading-[19px] relative shrink-0 text-[#606672] text-[14px]">
      <p className="relative shrink-0">Jul 07, 2024</p>
      <p className="relative shrink-0">Reported by Violet Lee</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px]">Task name</p>
      <Frame104 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <PartnerAvatar2 />
      <Frame30 />
    </div>
  );
}

function VnextBadge() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">New</p>
      </div>
    </div>
  );
}

function CampaignBadge() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Campaign Badge">
      <VnextBadge />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[371.748px]">
      <Frame34 />
      <CampaignBadge />
    </div>
  );
}

function PartnerAvatar3() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Partner avatar">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[24px]">VL</p>
      </div>
    </div>
  );
}

function Frame105() {
  return (
    <div className="content-stretch flex font-['Sarabun:Regular',sans-serif] gap-[8px] items-start leading-[19px] relative shrink-0 text-[#606672] text-[14px]">
      <p className="relative shrink-0">Jul 07, 2024</p>
      <p className="relative shrink-0">Reported by Violet Lee</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px]">Task name</p>
      <Frame105 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <PartnerAvatar3 />
      <Frame31 />
    </div>
  );
}

function VnextBadge1() {
  return (
    <div className="bg-[#fff2cf] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#655521] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">In Progress</p>
      </div>
    </div>
  );
}

function CampaignBadge1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Campaign Badge">
      <VnextBadge1 />
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[371.748px]">
      <Frame35 />
      <CampaignBadge1 />
    </div>
  );
}

function PartnerAvatar4() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Partner avatar">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[24px]">VL</p>
      </div>
    </div>
  );
}

function Frame106() {
  return (
    <div className="content-stretch flex font-['Sarabun:Regular',sans-serif] gap-[8px] items-start leading-[19px] relative shrink-0 text-[#606672] text-[14px]">
      <p className="relative shrink-0">Jul 07, 2024</p>
      <p className="relative shrink-0">Reported by Violet Lee</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px]">Task name</p>
      <Frame106 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <PartnerAvatar4 />
      <Frame32 />
    </div>
  );
}

function VnextBadge2() {
  return (
    <div className="bg-[#b6ffc9] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#275143] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Approved</p>
      </div>
    </div>
  );
}

function CampaignBadge2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Campaign Badge">
      <VnextBadge2 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[371.748px]">
      <Frame36 />
      <CampaignBadge2 />
    </div>
  );
}

function PartnerAvatar5() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Partner avatar">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[24px]">VL</p>
      </div>
    </div>
  );
}

function Frame107() {
  return (
    <div className="content-stretch flex font-['Sarabun:Regular',sans-serif] gap-[8px] items-start leading-[19px] relative shrink-0 text-[#606672] text-[14px]">
      <p className="relative shrink-0">Jul 07, 2024</p>
      <p className="relative shrink-0">Reported by Violet Lee</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px]">Task name</p>
      <Frame107 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <PartnerAvatar5 />
      <Frame33 />
    </div>
  );
}

function VnextBadge3() {
  return (
    <div className="bg-[#ffdedc] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#550d1e] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Rejected</p>
      </div>
    </div>
  );
}

function CampaignBadge3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Campaign Badge">
      <VnextBadge3 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[371.748px]">
      <Frame37 />
      <CampaignBadge3 />
    </div>
  );
}

function Tasks() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Tasks">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[32px] py-[24px] relative w-full">
        <Frame76 />
        <Frame38 />
        <Frame77 />
        <Frame78 />
        <Frame79 />
      </div>
    </div>
  );
}

function Frame99() {
  return (
    <div className="content-stretch flex font-['Sarabun:SemiBold',sans-serif] items-center justify-between relative shrink-0 w-full">
      <p className="leading-[20px] relative shrink-0 text-[#25282f] text-[16px]">Submit a lead</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid leading-[18px] relative shrink-0 text-[#1d66de] text-[14px] underline">View All</p>
    </div>
  );
}

function Frame100() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full">
      <Frame99 />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#606672] text-[14px] w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Quickly submit leads to your partners.</p>
      </div>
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
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-[294px]" data-name="Select Input">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px]">
          <p className="leading-[19px] whitespace-pre-wrap">Adidas</p>
        </div>
        <VNextIcon1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function PrimaryButton() {
  return (
    <div className="bg-[#1d66de] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">
        <p className="leading-[18px] whitespace-pre-wrap">Create</p>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
      <SelectInput />
      <PrimaryButton />
    </div>
  );
}

function SubmitALead() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Submit a lead">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[24px] relative w-full">
        <Frame100 />
        <Frame39 />
      </div>
    </div>
  );
}

function Frame108() {
  return (
    <div className="content-stretch flex font-['Sarabun:SemiBold',sans-serif] items-center justify-between not-italic relative shrink-0 w-full">
      <p className="leading-[23px] relative shrink-0 text-[#25282f] text-[18px]">Resources</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid leading-[18px] relative shrink-0 text-[#1d66de] text-[14px] underline">View All</p>
    </div>
  );
}

function Frame98() {
  return (
    <div className="col-1 content-stretch flex flex-col font-['Sarabun:SemiBold',sans-serif] gap-[8px] items-start leading-[18px] ml-0 mt-0 not-italic relative row-1 text-[#1d66de] text-[14px] underline w-[372px]">
      <p className="[text-decoration-skip-ink:none] decoration-solid min-w-full relative shrink-0 w-[min-content] whitespace-pre-wrap">Getting Started Videos</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid min-w-full relative shrink-0 w-[min-content] whitespace-pre-wrap">EPN Help Center</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid min-w-full relative shrink-0 w-[min-content] whitespace-pre-wrap">Network Status</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid min-w-full relative shrink-0 w-[min-content] whitespace-pre-wrap">Payment Calendar</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid min-w-full relative shrink-0 w-[min-content] whitespace-pre-wrap">Payment Process</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Apply for Special Business Model</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Network Agreement</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Privacy Notice</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Contact EPN Support</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full">
      <Frame98 />
    </div>
  );
}

function Resources() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Resources">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
        <Frame108 />
        <Group2 />
      </div>
    </div>
  );
}

function RightPanel() {
  return (
    <div className="h-full relative shrink-0 w-[468px]" data-name="Right Panel">
      <div className="content-stretch flex flex-col gap-[24px] items-center overflow-clip pl-[32px] pt-[32px] relative rounded-[inherit] size-full">
        <Frame93 />
        <DashWidgetSearch />
        <Tasks />
        <SubmitALead />
        <Resources />
      </div>
      <div aria-hidden="true" className="absolute border-[#e0e9f0] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ProgressBarCircle() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Progress bar circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <path d={svgPaths.p4373480} fill="var(--fill-0, #E0E9F0)" id="Progress circle" />
      </svg>
      <div className="absolute flex inset-0 items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-180 size-[32px]">
          <div className="relative size-full" data-name="Progress circle">
            <div className="absolute bottom-1/2 left-0 right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p36b9e580} fill="var(--fill-0, #1D66DE)" id="Progress circle" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Sarabun:Regular',sans-serif] leading-[13px] left-[calc(50%+0.5px)] not-italic text-[#25282f] text-[10px] text-center top-[calc(50%-7px)]">25%</p>
    </div>
  );
}

function SecondaryButton() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Return to Checklist</p>
      </div>
    </div>
  );
}

function Frame84() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <ProgressBarCircle />
      <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px] whitespace-pre-wrap">Complete your custom checklist</p>
      <SecondaryButton />
    </div>
  );
}

function Frame87() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Frame84 />
    </div>
  );
}

function Frame114() {
  return (
    <div className="h-[14px] relative shrink-0 w-[16px]">
      <div className="absolute inset-[-5.36%_-4.69%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 15.5">
          <g id="Frame 1000006196">
            <path d={svgPaths.p6495f00} fill="var(--fill-0, #1D66DE)" id="Vector" />
            <path d={svgPaths.p6d4a8a0} id="Vector_2" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p14f3ed00} id="Vector_3" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2c86880} id="Vector_4" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p127669c0} id="Vector_5" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p22d7fc80} id="Vector_6" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p3b277e0} id="Vector_7" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Applications() {
  return (
    <div className="bg-[#e6f3ff] content-stretch flex items-center justify-between p-[8px] relative rounded-[16px] shrink-0 size-[32px]" data-name="Applications">
      <Frame114 />
    </div>
  );
}

function Frame110() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px not-italic relative text-[#25282f] whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[16px] w-full">3 of your social accounts have been disconnected</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[14px] w-full">{`Content & insights from this property will no longer show up on your profile.`}</p>
    </div>
  );
}

function SecondaryButton1() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[19px] whitespace-pre-wrap">View Media Properties</p>
      </div>
    </div>
  );
}

function TripleDotsHorizontal() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="triple-dots-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="triple-dots-horizontal">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <TripleDotsHorizontal />
    </div>
  );
}

function TertiaryIconButton5() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer8 />
    </div>
  );
}

function Frame97() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <SecondaryButton1 />
      <TertiaryIconButton5 />
    </div>
  );
}

function Frame115() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Applications />
      <Frame110 />
      <Frame97 />
    </div>
  );
}

function Layer() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.996px] left-1/2 top-1/2 w-[16px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15.9957">
        <g clipPath="url(#clip0_1_6265)" id="Layer_1">
          <path d={svgPaths.p230f3500} fill="var(--fill-0, #1D66DE)" id="Vector" />
          <path d={svgPaths.p23e3f080} fill="var(--fill-0, #1D66DE)" id="Vector_2" />
          <path d={svgPaths.p2d5a1f00} fill="var(--fill-0, #1D66DE)" id="Vector_3" />
          <path d={svgPaths.p1ec37100} fill="var(--fill-0, #1D66DE)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_1_6265">
            <rect fill="white" height="15.9957" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
      <Layer />
    </div>
  );
}

function Invitations() {
  return (
    <div className="bg-[#e6f3ff] content-stretch flex items-center justify-between p-[8px] relative rounded-[16px] shrink-0 size-[32px]" data-name="Invitations">
      <Icon />
    </div>
  );
}

function SecondaryButton2() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[19px] whitespace-pre-wrap">View Program Invitations</p>
      </div>
    </div>
  );
}

function TripleDotsHorizontal1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="triple-dots-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="triple-dots-horizontal">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <TripleDotsHorizontal1 />
    </div>
  );
}

function TertiaryIconButton6() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer9 />
    </div>
  );
}

function Frame101() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <SecondaryButton2 />
      <TertiaryIconButton6 />
    </div>
  );
}

function Frame85() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative">
      <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px] whitespace-pre-wrap">Review 4 program invitations</p>
      <Frame101 />
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Invitations />
      <Frame85 />
    </div>
  );
}

function Layer1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.567px] left-1/2 top-1/2 w-[16px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15.5673">
        <g clipPath="url(#clip0_1_6397)" id="Layer_1">
          <path d={svgPaths.p173ed300} fill="var(--fill-0, #1D66DE)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_6397">
            <rect fill="white" height="15.5673" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
      <Layer1 />
    </div>
  );
}

function Proposal() {
  return (
    <div className="bg-[#e6f3ff] content-stretch flex items-center justify-between p-[8px] relative rounded-[16px] shrink-0 size-[32px]" data-name="Proposal">
      <Icon1 />
    </div>
  );
}

function SecondaryButton3() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[19px] whitespace-pre-wrap">View Program Proposals</p>
      </div>
    </div>
  );
}

function TripleDotsHorizontal2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="triple-dots-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="triple-dots-horizontal">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <TripleDotsHorizontal2 />
    </div>
  );
}

function TertiaryIconButton7() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer10 />
    </div>
  );
}

function Frame102() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <SecondaryButton3 />
      <TertiaryIconButton7 />
    </div>
  );
}

function Frame90() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative">
      <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px] whitespace-pre-wrap">Review 4 program proposals</p>
      <Frame102 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Proposal />
      <Frame90 />
    </div>
  );
}

function Frame89() {
  return (
    <div className="relative shrink-0 size-[32px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame 5635">
          <circle cx="16" cy="16" fill="var(--fill-0, #E6F3FF)" id="Ellipse 353" r="16" />
          <g id="Frame 5703">
            <path d={svgPaths.p3dd339f0} fill="var(--fill-0, #1D66DE)" id="Vector (Stroke)" stroke="var(--stroke-0, #1D66DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.2" />
            <g id="Group">
              <path d={svgPaths.pf5d7180} fill="var(--fill-0, #1D66DE)" id="Vector" stroke="var(--stroke-0, #1D66DE)" strokeWidth="0.2" />
            </g>
            <g id="Group_2">
              <path d={svgPaths.p359d0f00} fill="var(--fill-0, #1D66DE)" id="Vector_2" stroke="var(--stroke-0, #1D66DE)" strokeWidth="0.2" />
            </g>
            <g id="Group_3">
              <path d={svgPaths.p3ad8fdd0} fill="var(--fill-0, #1D66DE)" id="Vector_3" stroke="var(--stroke-0, #1D66DE)" strokeWidth="0.2" />
            </g>
            <g id="Group_4">
              <path d={svgPaths.p3de4d900} fill="var(--fill-0, #1D66DE)" id="Vector_4" stroke="var(--stroke-0, #1D66DE)" strokeWidth="0.2" />
            </g>
            <g id="Group_5">
              <path d={svgPaths.p229b2280} fill="var(--fill-0, #1D66DE)" id="Vector_5" stroke="var(--stroke-0, #1D66DE)" strokeWidth="0.2" />
            </g>
            <g id="Group_6">
              <path d={svgPaths.p3a7e1e00} fill="var(--fill-0, #1D66DE)" id="Vector_6" stroke="var(--stroke-0, #1D66DE)" strokeWidth="0.2" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

function SecondaryButton4() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[19px] whitespace-pre-wrap">View Action Inquiries</p>
      </div>
    </div>
  );
}

function TripleDotsHorizontal3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="triple-dots-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="triple-dots-horizontal">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <TripleDotsHorizontal3 />
    </div>
  );
}

function TertiaryIconButton8() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer11 />
    </div>
  );
}

function Frame109() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <SecondaryButton4 />
      <TertiaryIconButton8 />
    </div>
  );
}

function Frame91() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative">
      <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px] whitespace-pre-wrap">Review 4 broken links</p>
      <Frame109 />
    </div>
  );
}

function Frame86() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame89 />
      <Frame91 />
    </div>
  );
}

function BrandProfilePicture() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgBrandProfilePicture} />
    </div>
  );
}

function SquareBrandAvatar() {
  return (
    <div className="bg-white relative rounded-[9999px] shrink-0 size-[32px]" data-name="Square Brand Avatar">
      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <BrandProfilePicture />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f2f3f4] border-solid inset-0 pointer-events-none rounded-[9999px]" />
    </div>
  );
}

function Frame111() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px not-italic relative text-[#25282f] whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[16px] w-full">Adidas + 5 brands approved you</p>
      <p className="font-['Sarabun:Regular',sans-serif] h-[20px] leading-[19px] relative shrink-0 text-[14px] w-full">Create a link to start promoting.</p>
    </div>
  );
}

function SecondaryButton5() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[19px] whitespace-pre-wrap">Create a Link</p>
      </div>
    </div>
  );
}

function TripleDotsHorizontal4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="triple-dots-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="triple-dots-horizontal">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--fill-0, #25282F)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <TripleDotsHorizontal4 />
    </div>
  );
}

function TertiaryIconButton9() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer12 />
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <SecondaryButton5 />
      <TertiaryIconButton9 />
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <SquareBrandAvatar />
      <Frame111 />
      <Frame96 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start pt-[16px] relative rounded-[8px] shrink-0 w-full">
      <Frame87 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-[849px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="bg-[#e0e9f0] h-[849px] w-px" />
        </div>
      </div>
      <Frame115 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-full">
          <div className="bg-[#e0e9f0] h-[844px] w-full" />
        </div>
      </div>
      <Frame82 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-[849px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="bg-[#e0e9f0] h-[849px] w-px" />
        </div>
      </div>
      <Frame83 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-full">
          <div className="bg-[#e0e9f0] h-[844px] w-full" />
        </div>
      </div>
      <Frame86 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-[849px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="bg-[#e0e9f0] h-[849px] w-px" />
        </div>
      </div>
      <Frame88 />
    </div>
  );
}

function Status() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="status">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[23px] not-italic relative shrink-0 text-[#25282f] text-[18px] w-full whitespace-pre-wrap">To do list</p>
      <Frame50 />
    </div>
  );
}

function Campaigns() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Campaigns">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <Status />
      </div>
    </div>
  );
}

function Frame113() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#25282f] w-[398px] whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[23px] relative shrink-0 text-[18px] w-full">Upgrade to Trackonomics Essential</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[14px] w-full">Grow your entire affiliate channel in one platform</p>
    </div>
  );
}

function PrimaryButton1() {
  return (
    <div className="bg-[#1d66de] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">
        <p className="leading-[18px] whitespace-pre-wrap">Learn More</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="header">
      <Frame113 />
      <PrimaryButton1 />
    </div>
  );
}

function CreateALink() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="create-a-link">
      <div className="absolute inset-[0_0_-0.31%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.05">
          <g id="create-a-link">
            <path clipRule="evenodd" d={svgPaths.p1af717a0} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconContainer13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <CreateALink />
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-white content-stretch flex items-center p-[8px] relative rounded-[999px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <IconContainer13 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px] w-full">Multi-Network Link Generation</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#606672] text-[14px] w-full">Stop wasting time logging into networks. Get all links at once and save time.</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
      <Frame22 />
      <Frame8 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#f9fbff] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
        <Frame43 />
      </div>
    </div>
  );
}

function BarChart() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Bar-chart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_6239)" id="Bar-chart">
          <path d={svgPaths.p2c340226} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_6239">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconContainer14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <BarChart />
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-white content-stretch flex items-center p-[8px] relative rounded-[999px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <IconContainer14 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px] w-full">Cross Network Reporting</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#606672] text-[14px] w-full">See performance across all brands and all networks in one intuitive dashboard.</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
      <Frame23 />
      <Frame9 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#f9fbff] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
        <Frame44 />
      </div>
    </div>
  );
}

function Filter() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="filter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="filter">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p3f033e00} fill="#121212" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p71c8400} fill="#121212" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p1017fb80} fill="#121212" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <Filter />
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-white content-stretch flex items-center p-[8px] relative rounded-[999px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <IconContainer15 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px] w-full">Fully Custom Report Builder</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#606672] text-[14px] w-full">{`Measure partner ROI at each touchpoint along the buyer's journey.`}</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
      <Frame24 />
      <Frame10 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-[#f9fbff] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
        <Frame45 />
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Home">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Home">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p3c83d80} fill="var(--fill-0, #121212)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3773d1f0} fill="var(--fill-0, #121212)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer16() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <Home />
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-white content-stretch flex items-center p-[8px] relative rounded-[999px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <IconContainer16 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[20px] relative shrink-0 text-[#25282f] text-[16px] w-full">All Your Data In One Place</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#606672] text-[14px] w-full">Connect with a network of vetted and verified creators.</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
      <Frame25 />
      <Frame11 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-[#f9fbff] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
        <Frame47 />
      </div>
    </div>
  );
}

function CallOuts() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="call outs">
      <Frame40 />
      <Frame41 />
      <Frame42 />
      <Frame46 />
    </div>
  );
}

function TrxUpgrade() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[8px] shrink-0 w-[911px]" data-name="TRX upgrade" style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 221, 100, 0) 0%, rgba(255, 221, 100, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border-2 border-[#ffdd64] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Header />
      <CallOuts />
    </div>
  );
}

function Frame92() {
  return (
    <div className="content-stretch flex items-center justify-between not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] h-full leading-[23px] min-h-px min-w-px relative text-[#25282f] text-[18px]">Brands to work with instantly</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Sarabun:Regular',sans-serif] leading-[18px] relative shrink-0 text-[14px] text-black underline w-[50.925px]">View All</p>
    </div>
  );
}

function VnextBadge4() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Pre-approved</p>
      </div>
    </div>
  );
}

function DiscoverBadge() {
  return (
    <div className="col-1 content-stretch flex items-start ml-[8.83px] mt-[8.84px] relative row-1" data-name="Discover Badge">
      <VnextBadge4 />
    </div>
  );
}

function Group9() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white border border-[#e0e9f0] border-solid col-1 ml-0 mt-0 rounded-[8px] row-1 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2" />
      <div className="col-1 ml-[8.83px] mt-[8.84px] relative row-1 size-[141.333px]" data-name="image 104">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage104} />
      </div>
      <DiscoverBadge />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[19px] relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] relative shrink-0 text-[#25282f] w-full">By Humankind</p>
      <p className="font-['Sarabun:Regular',sans-serif] relative shrink-0 text-[#606672] w-full">Travel</p>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-[14px] w-full whitespace-pre-wrap">
      <Frame12 />
      <p className="font-['Sarabun:Regular',sans-serif] h-[21px] leading-[24px] relative shrink-0 text-[#25282f] w-[144.8px]">Earn up to 10%</p>
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[159px]">
      <Group9 />
      <Frame57 />
    </div>
  );
}

function VnextBadge5() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Pre-approved</p>
      </div>
    </div>
  );
}

function DiscoverBadge1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Discover Badge">
      <VnextBadge5 />
    </div>
  );
}

function Badge() {
  return (
    <div className="col-1 content-stretch flex flex-col h-[26.5px] items-start ml-[10.21px] mt-[9.03px] relative rounded-[9999px] row-1 w-[94.936px]" data-name="Badge">
      <DiscoverBadge1 />
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white border border-[#e0e9f0] border-solid col-1 ml-0 mt-0 rounded-[8px] row-1 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2" />
      <div className="col-1 h-[141.333px] ml-[16.37px] mt-[8.84px] relative row-1 w-[125.231px]" data-name="image 105">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage105} />
      </div>
      <Badge />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[19px] relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] relative shrink-0 text-[#25282f] w-full">Olynvolt</p>
      <p className="font-['Sarabun:Regular',sans-serif] relative shrink-0 text-[#606672] w-full">Health and Fitness</p>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-[14px] w-full whitespace-pre-wrap">
      <Frame13 />
      <p className="font-['Sarabun:Regular',sans-serif] h-[21px] leading-[24px] relative shrink-0 text-[#25282f] w-[144.8px]">Earn up to 5%</p>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[159px]">
      <Group3 />
      <Frame58 />
    </div>
  );
}

function Group5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[calc(50%-70.67px)] mt-[calc(50%-50.79px)] place-items-start relative row-1">
      <div className="col-1 h-[102.323px] ml-0 mt-0 relative row-1 w-[141.333px]" data-name="Screen Shot 2022-04-13 at 4.42 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[133.43%] left-[-20.82%] max-w-none top-[-11.18%] w-[147.77%]" src={imgScreenShot20220413At4421} />
        </div>
      </div>
    </div>
  );
}

function VnextBadge6() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Pre-approved</p>
      </div>
    </div>
  );
}

function DiscoverBadge2() {
  return (
    <div className="col-1 content-stretch flex items-start ml-[10.18px] mt-[8.84px] relative row-1" data-name="Discover Badge">
      <VnextBadge6 />
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white border border-[#e0e9f0] border-solid col-1 ml-0 mt-0 rounded-[8px] row-1 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2" />
      <div className="col-1 h-[127.441px] ml-[25.93px] mt-[29.29px] relative row-1 w-[112.922px]" data-name="image 105">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage105} />
      </div>
      <Group5 />
      <DiscoverBadge2 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[19px] relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] relative shrink-0 text-[#25282f] w-full">Adidas</p>
      <p className="font-['Sarabun:Regular',sans-serif] relative shrink-0 text-[#606672] w-full">Health and Fitness</p>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-[14px] w-full whitespace-pre-wrap">
      <Frame14 />
      <p className="font-['Sarabun:Regular',sans-serif] h-[21px] leading-[24px] relative shrink-0 text-[#25282f] w-[144.8px]">Earn up to 5%</p>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[159px]">
      <Group4 />
      <Frame59 />
    </div>
  );
}

function VnextBadge7() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Pre-approved</p>
      </div>
    </div>
  );
}

function DiscoverBadge3() {
  return (
    <div className="col-1 content-stretch flex items-start ml-[10.06px] mt-[8.83px] relative row-1" data-name="Discover Badge">
      <VnextBadge7 />
    </div>
  );
}

function Group6() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white border border-[#e0e9f0] border-solid col-1 ml-0 mt-0 rounded-[8px] row-1 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2" />
      <DiscoverBadge3 />
      <div className="col-1 h-[33.861px] ml-[8.83px] mt-[62.94px] relative row-1 w-[141.333px]" data-name="Screen Shot 2021-10-27 at 11.22 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[235.23%] left-[-21.12%] max-w-none top-[-68.12%] w-[137.76%]" src={imgScreenShot20211027At11221} />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[19px] relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] relative shrink-0 text-[#25282f] w-full">Boldbody</p>
      <p className="font-['Sarabun:Regular',sans-serif] relative shrink-0 text-[#606672] w-full">Health</p>
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-[14px] w-full whitespace-pre-wrap">
      <Frame15 />
      <p className="font-['Sarabun:Regular',sans-serif] h-[21px] leading-[24px] relative shrink-0 text-[#25282f] w-full">Earn $250</p>
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[159px]">
      <Group6 />
      <Frame60 />
    </div>
  );
}

function Group1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[3.58px] mt-[7.76px] place-items-start relative row-1">
      <div className="col-1 h-[121.082px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.688px_-7.761px] mask-size-[120.303px_136.176px] ml-[0.11px] mt-0 rounded-[4.422px] row-1 w-[112.943px]" style={{ maskImage: `url('${imgRectangle71}')` }} />
      <div className="col-1 h-[54.455px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.582px_-41.281px] mask-size-[120.303px_136.176px] ml-0 mt-[33.52px] relative rounded-[4.422px] row-1 w-[112.943px]" data-name="Screen Shot 2020-09-16 at 2.05" style={{ maskImage: `url('${imgRectangle71}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4.422px] size-full" src={imgScreenShot20200916At205} />
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[19.68px] mt-[22.71px] place-items-start relative row-1" data-name="Mask Group">
      <Group1 />
    </div>
  );
}

function VnextBadge8() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex h-[24px] items-center justify-center px-[8px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Pre-approved</p>
      </div>
    </div>
  );
}

function DiscoverBadge4() {
  return (
    <div className="col-1 content-stretch flex items-start ml-[10.48px] mt-[8.84px] relative row-1" data-name="Discover Badge">
      <VnextBadge8 />
    </div>
  );
}

function Group8() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <div className="bg-white border border-[#e0e9f0] border-solid col-1 ml-0 mt-0 rounded-[8px] row-1 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2" />
      <MaskGroup />
      <DiscoverBadge4 />
    </div>
  );
}

function Group7() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Group8 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[19px] relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] relative shrink-0 text-[#25282f] w-full">1 Up Nutrition</p>
      <p className="font-['Sarabun:Regular',sans-serif] relative shrink-0 text-[#606672] w-full">Health</p>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-[14px] w-full whitespace-pre-wrap">
      <Frame16 />
      <p className="font-['Sarabun:Regular',sans-serif] h-[21px] leading-[24px] relative shrink-0 text-[#25282f] w-full">Earn $250</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[159px]">
      <Group7 />
      <Frame61 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full">
      <Frame62 />
      <Frame63 />
      <Frame64 />
      <Frame65 />
      <Frame66 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <Frame92 />
        <Frame51 />
      </div>
    </div>
  );
}

function Frame103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame56 />
    </div>
  );
}

function Frame94() {
  return (
    <div className="content-stretch flex items-center justify-between not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] h-full leading-[23px] min-h-px min-w-px relative text-[#25282f] text-[18px]">Find an ad to promote</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Sarabun:Regular',sans-serif] leading-[18px] relative shrink-0 text-[14px] text-black underline w-[50.925px]">View All</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] min-w-full relative shrink-0 text-[#25282f] text-[14px] w-[min-content] whitespace-pre-wrap">TechCrunch Article</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#606672] text-[13px]">Sponsored text</p>
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full">
      <Frame17 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#25282f] text-[14px]">9 month(s) 19 hour(s) ago</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[159px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2">
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame68 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] min-w-full overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis w-[min-content] whitespace-nowrap">Ecommerce Store Creative</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#606672] text-[13px]">Image</p>
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full">
      <Frame18 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#25282f] text-[14px]">9 month(s) 19 hour(s) ago</p>
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[159px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2">
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame70 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] min-w-full relative shrink-0 text-[#25282f] text-[14px] w-[min-content] whitespace-pre-wrap">Live rates at checkout</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#606672] text-[13px]">Image</p>
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full">
      <Frame19 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#25282f] text-[14px]">9 month(s) 19 hour(s) ago</p>
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[159px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2">
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame72 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] min-w-full overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis w-[min-content] whitespace-nowrap">Sync your orders in seconds</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#606672] text-[13px]">Image</p>
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full">
      <Frame20 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#25282f] text-[14px]">9 month(s) 19 hour(s) ago</p>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[159px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2">
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame74 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[19px] min-w-full overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis w-[min-content] whitespace-nowrap">Ship world wide</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#606672] text-[13px]">Image</p>
    </div>
  );
}

function Frame81() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full">
      <Frame21 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#25282f] text-[14px]">9 month(s) 19 hour(s) ago</p>
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[159px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[159px]" data-name="Screen Shot 2021-04-26 at 9.47 2">
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame81 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full">
      <Frame67 />
      <Frame69 />
      <Frame71 />
      <Frame73 />
      <Frame80 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <Frame94 />
        <Frame52 />
      </div>
    </div>
  );
}

function Ad() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[908px]" data-name="ad">
      <Frame55 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center p-[32px] relative size-full">
          <Campaigns />
          <TrxUpgrade />
          <Frame103 />
          <Ad />
        </div>
      </div>
    </div>
  );
}

function LeftPanel() {
  return (
    <div className="absolute bg-[#f9fbff] bottom-[-420px] content-stretch flex items-start justify-center left-0 top-[70px] w-[1440px]" data-name="Left Panel">
      <RightPanel />
      <Frame54 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Balance</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame1 />
    </div>
  );
}

function SingleSelect1() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center min-h-[40px] px-[16px] py-[8px] relative shrink-0" data-name="Single Select">
      <Content />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Pending</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame2 />
    </div>
  );
}

function SingleSelect2() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center min-h-[40px] px-[16px] py-[8px] relative shrink-0" data-name="Single Select">
      <Content1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Earnings History</p>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame3 />
    </div>
  );
}

function SingleSelect3() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center min-h-[40px] px-[16px] py-[8px] relative shrink-0" data-name="Single Select">
      <Content2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-[51px]">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Payment Requests</p>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame4 />
    </div>
  );
}

function SingleSelect4() {
  return (
    <div className="bg-[#fbfbfb] min-h-[40px] relative shrink-0 w-full" data-name="Single Select">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Content3 />
        </div>
      </div>
    </div>
  );
}

function MouseFinger() {
  return (
    <div className="absolute inset-[0_6.58%_0_0]" data-name="Mouse/Finger">
      <div className="absolute inset-[-14.29%_-22.94%_-28.57%_-22.94%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0794 20">
          <g id="Mouse/Finger">
            <g filter="url(#filter0_d_1_6225)" id="Pointer">
              <mask fill="black" height="16" id="path-1-outside-1_1_6225" maskUnits="userSpaceOnUse" width="16" x="2.00005" y="1">
                <rect fill="white" height="16" width="16" x="2.00005" y="1" />
                <path clipRule="evenodd" d={svgPaths.p3fd1cb80} fillRule="evenodd" />
              </mask>
              <path clipRule="evenodd" d={svgPaths.p3fd1cb80} fill="var(--fill-0, white)" fillRule="evenodd" />
              <path d={svgPaths.p196bd8c0} fill="var(--stroke-0, #25282F)" mask="url(#path-1-outside-1_1_6225)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="20" id="filter0_d_1_6225" width="19.0794" x="-1.19209e-07" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.251076 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_6225" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_6225" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function PointerFinger() {
  return (
    <div className="absolute left-0 size-[14px] top-[160px]" data-name="pointer-finger">
      <MouseFinger />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Invoices</p>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame5 />
    </div>
  );
}

function SingleSelect5() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center min-h-[40px] px-[16px] py-[8px] relative shrink-0" data-name="Single Select">
      <Content4 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Action Inquiries</p>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame6 />
    </div>
  );
}

function SingleSelect6() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center min-h-[40px] px-[16px] py-[8px] relative shrink-0" data-name="Single Select">
      <Content5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Pending Actions</p>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame7 />
    </div>
  );
}

function SingleSelect7() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center min-h-[40px] px-[16px] py-[8px] relative shrink-0" data-name="Single Select">
      <Content6 />
    </div>
  );
}

function SingleSelect() {
  return (
    <div className="absolute bg-white left-[1232px] rounded-[8px] top-[52px] w-[144px]" data-name="Single Select">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <SingleSelect1 />
        <SingleSelect2 />
        <SingleSelect3 />
        <SingleSelect4 />
        <PointerFinger />
        <SingleSelect5 />
        <SingleSelect6 />
        <SingleSelect7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_4px_0px_rgba(255,255,255,0)]" />
    </div>
  );
}

export default function Partner() {
  return (
    <div className="bg-white relative size-full" data-name="Partner">
      <PartnerNav />
      <Help />
      <LeftPanel />
      <SingleSelect />
    </div>
  );
}