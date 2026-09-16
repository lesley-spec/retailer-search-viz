import svgPaths from "./svg-fl971odfo2";
import imgPartnerProfilePicture from "figma:asset/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";

function PartnerProfilePicture() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Partner Profile Picture">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture} />
    </div>
  );
}

function PartnerAvatar() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
      <PartnerProfilePicture />
    </div>
  );
}

function ArrowDown() {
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

function IconContainer() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <ArrowDown />
    </div>
  );
}

function AccountName() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[16px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Account Name">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <PartnerAvatar />
      <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#121212] text-[16px]">Christine Chun</p>
      <IconContainer />
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Left side">
      <AccountName />
    </div>
  );
}

function Search() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Search">
          <path clipRule="evenodd" d={svgPaths.pb44c500} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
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
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Icon Button">
      <IconContainer1 />
    </div>
  );
}

function Message() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Message">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Message">
          <path clipRule="evenodd" d={svgPaths.p3c585300} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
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
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Icon Button">
      <IconContainer2 />
    </div>
  );
}

function Notification() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Notification">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Notification">
          <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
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
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Icon Button">
      <IconContainer3 />
    </div>
  );
}

function CreateALink() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="create-a-link">
      <div className="absolute inset-[0_0_-0.31%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.05">
          <g id="create-a-link">
            <path clipRule="evenodd" d={svgPaths.p1af717a0} fill="var(--fill-0, #121212)" fillRule="evenodd" id="link" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconContainer4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <CreateALink />
    </div>
  );
}

function TertiaryIconButton3() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Icon Button">
      <IconContainer4 />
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
    </div>
  );
}

function ArrowDown1() {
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

function IconContainer5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <ArrowDown1 />
    </div>
  );
}

function SpaciousStatusColorful() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center pl-[16px] pr-[12px] relative rounded-[9999px] shrink-0" data-name="Spacious Status/Colorful">
      <div aria-hidden="true" className="absolute border border-[#f77300] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#121212] text-[14px] text-center">$0.00</p>
      <IconContainer5 />
    </div>
  );
}

function PartnerAvatar1() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-name="Partner avatar">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[24px]">CC</p>
      </div>
    </div>
  );
}

function Count() {
  return (
    <div className="absolute bg-[#c8144a] content-stretch flex flex-col items-center justify-center px-[6px] right-[-4px] rounded-[9999px] size-[16px] top-[-4px]" data-name="Count">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-right text-white w-[6px]">
        <p className="leading-[13px] whitespace-pre-wrap">1</p>
      </div>
    </div>
  );
}

function Statuses() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Statuses">
      <SpaciousStatusColorful />
      <PartnerAvatar1 />
      <Count />
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-end relative shrink-0" data-name="Right Side">
      <IconButtonContainer />
      <Statuses />
    </div>
  );
}

function NavLabel() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0" data-name="Nav Label">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#818181] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Home</p>
      </div>
    </div>
  );
}

function NavTabs() {
  return (
    <div className="content-stretch flex flex-col h-[70px] items-start max-h-[70px] overflow-clip pt-[14px] px-[12px] relative shrink-0" data-name="Nav Tabs">
      <NavLabel />
    </div>
  );
}

function ArrowDown2() {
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

function IconContainer6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <ArrowDown2 />
    </div>
  );
}

function NavLabel1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0" data-name="Nav Label">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#818181] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Discover</p>
      </div>
      <IconContainer6 />
    </div>
  );
}

function NavTabs1() {
  return (
    <div className="content-stretch flex flex-col h-[70px] items-start max-h-[70px] overflow-clip pt-[14px] px-[12px] relative shrink-0" data-name="Nav Tabs">
      <NavLabel1 />
    </div>
  );
}

function ArrowDown3() {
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

function IconContainer7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <ArrowDown3 />
    </div>
  );
}

function NavLabel2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0" data-name="Nav Label">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#818181] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Content</p>
      </div>
      <IconContainer7 />
    </div>
  );
}

function NavTabs2() {
  return (
    <div className="content-stretch flex flex-col h-[70px] items-start max-h-[70px] overflow-clip pt-[14px] px-[12px] relative shrink-0" data-name="Nav Tabs">
      <NavLabel2 />
    </div>
  );
}

function ArrowDown4() {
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

function IconContainer8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="Icon Container">
      <ArrowDown4 />
    </div>
  );
}

function NavLabel3() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0" data-name="Nav Label">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Reports</p>
      </div>
      <IconContainer8 />
    </div>
  );
}

function NavTabs3() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] h-[70px] items-start max-h-[70px] overflow-clip pt-[14px] px-[12px] relative shrink-0" data-name="Nav Tabs">
      <NavLabel3 />
      <div className="bg-[#0077db] h-[4px] shrink-0 w-full" data-name="tab" />
    </div>
  );
}

function NavGroups() {
  return (
    <div className="-translate-x-1/2 absolute bottom-0 content-stretch flex items-center justify-center left-1/2 px-[20px] top-0" data-name="Nav Groups">
      <NavTabs />
      <NavTabs1 />
      <NavTabs2 />
      <NavTabs3 />
    </div>
  );
}

function VNextTopNav() {
  return (
    <div className="absolute bg-white content-stretch flex h-[70px] items-center justify-between left-0 px-[16px] right-0 top-0" data-name="VNext Top Nav">
      <div aria-hidden="true" className="absolute border-[#cacfd3] border-b border-solid inset-0 pointer-events-none" />
      <LeftSide />
      <RightSide />
      <NavGroups />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Title">
      <div className="capitalize flex flex-col font-['Sarabun:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[24px] whitespace-nowrap">
        <p className="leading-[33px]">Library</p>
      </div>
    </div>
  );
}

function SecondaryButton() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#121212] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#121212] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Manage Categories</p>
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Buttons">
      <SecondaryButton />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-between min-h-px min-w-px relative" data-name="Title">
      <Title1 />
      <Buttons />
    </div>
  );
}

function TableLayoutHeading() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full" data-name="Table Layout Heading">
      <Title />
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

function IconContainer9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon container">
      <VNextIcon />
    </div>
  );
}

function SearchInput() {
  return (
    <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] py-[7px] relative rounded-[8px] shrink-0 w-[246px]" data-name="Search Input">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <IconContainer9 />
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a7a7a7] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Search Name, Description</p>
      </div>
    </div>
  );
}

function Count1() {
  return (
    <div className="content-stretch flex font-['Sarabun:SemiBold',sans-serif] gap-[4px] items-center leading-[18px] not-italic relative shrink-0 text-[#0077db] text-[14px]" data-name="Count">
      <p className="relative shrink-0">·</p>
      <p className="relative shrink-0">2</p>
    </div>
  );
}

function FilterButton() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border-[#0077db] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0077db] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Categories</p>
      </div>
      <Count1 />
    </div>
  );
}

function FilterGroup() {
  return (
    <div className="content-start flex flex-wrap gap-[10px] items-start relative shrink-0 w-full" data-name="Filter Group">
      <SearchInput />
      <FilterButton />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function X() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.00012 8">
        <g id="X">
          <path clipRule="evenodd" d={svgPaths.p1823c000} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function VNextIcon1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[8px]" data-name="VNext icon">
      <X />
    </div>
  );
}

function CloseIconContainer() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="close icon container">
      <VNextIcon1 />
    </div>
  );
}

function Label() {
  return (
    <div className="bg-[#f0f0f0] content-stretch flex gap-[8px] h-[32px] items-center overflow-clip px-[16px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label1 />
      <CloseIconContainer />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">My Own Category</p>
      </div>
    </div>
  );
}

function X1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.00012 8">
        <g id="X">
          <path clipRule="evenodd" d={svgPaths.p1823c000} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function VNextIcon2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[8px]" data-name="VNext icon">
      <X1 />
    </div>
  );
}

function CloseIconContainer1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="close icon container">
      <VNextIcon2 />
    </div>
  );
}

function Label2() {
  return (
    <div className="bg-[#f0f0f0] content-stretch flex gap-[8px] h-[32px] items-center overflow-clip px-[16px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label3 />
      <CloseIconContainer1 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <Label />
      <Label2 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <FilterGroup />
      <Frame32 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative">
      <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#121212] text-[16px]">Favorited</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Frame35 />
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label4() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label5 />
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">+2</p>
      </div>
    </div>
  );
}

function Label6() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[24px] items-center justify-center overflow-clip py-[8px] relative rounded-[9999px] shrink-0 w-[32px]" data-name="Label">
      <Label7 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <Label4 />
      <Label6 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Performance by Brand</p>
      </div>
      <Frame31 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <Frame14 />
    </div>
  );
}

function HeartFilled() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="heart-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="heart-filled">
          <path d={svgPaths.pc48ae40} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame15 />
      <HeartFilled />
    </div>
  );
}

function Frame13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[10px] relative w-full">
          <Frame33 />
        </div>
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label8() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label9 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Performance by Day</p>
      </div>
      <Label8 />
    </div>
  );
}

function HeartFilled1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="heart-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="heart-filled">
          <path d={svgPaths.pc48ae40} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame19 />
      <HeartFilled1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[10px] relative w-full">
          <Frame17 />
        </div>
      </div>
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label10() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label11 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Performance by Post</p>
      </div>
      <Label10 />
    </div>
  );
}

function HeartFilled2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="heart-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="heart-filled">
          <path d={svgPaths.pc48ae40} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame22 />
      <HeartFilled2 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[10px] relative w-full">
          <Frame21 />
        </div>
      </div>
    </div>
  );
}

function Label13() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label12() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label13 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Benchmark Report</p>
      </div>
      <Label12 />
    </div>
  );
}

function HeartFilled3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="heart-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="heart-filled">
          <path d={svgPaths.pc48ae40} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame25 />
      <HeartFilled3 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[10px] relative w-full">
          <Frame24 />
        </div>
      </div>
    </div>
  );
}

function Label15() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label14() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label15 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Invoices by Brand</p>
      </div>
      <Label14 />
    </div>
  );
}

function HeartFilled4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="heart-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="heart-filled">
          <path d={svgPaths.pc48ae40} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame28 />
      <HeartFilled4 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[10px] relative w-full">
          <Frame27 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[15px] items-center overflow-clip relative shrink-0 w-[1060px]">
      <Frame13 />
      <Frame16 />
      <Frame20 />
      <Frame23 />
      <Frame26 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Frame4 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start ml-0 mt-0 relative row-1 w-[1376px]">
      <Frame36 />
      <Frame18 />
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full">
      <Frame29 />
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
        <p className="leading-[18px]">Select All</p>
      </div>
    </div>
  );
}

function LeftSide1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Left side">
      <CheckboxInput />
      <p className="font-['Avenir_Next:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#121212] text-[14px]">|</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#121212] text-[14px]">234 reports</p>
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

function IconContainer10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <ShowHide />
    </div>
  );
}

function TertiaryIconButton4() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer10 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <TertiaryIconButton4 />
    </div>
  );
}

function RightSide1() {
  return (
    <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0" data-name="Right side">
      <Frame5 />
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

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Name</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[19]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Action Listing based on Clearing Date</p>
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[18]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Action Listing for a Paystub</p>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Action Lookup by Action OID</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Advanced Action Listing - Custom Permissions</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Advertiser Contact List</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Call Conversion Listing</p>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Call Funnel Report</p>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Call Listing</p>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Campaign Performance by Post</p>
    </div>
  );
}

function TableCell8() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Cash Flow History LIsting</p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Alexander’s Report</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container10 />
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
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Description</p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[20]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame10 />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Shows listing of each action at the individual SKU level.</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[19]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container11 />
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Displays data for each individual action that has been credited...</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[18]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container12 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">-</p>
    </div>
  );
}

function TableCell13() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Weekly Dashboard</p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container14 />
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Show list of all Media Partners who have an active relationship...</p>
    </div>
  );
}

function TableCell15() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container15 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Displays details for all ads that have ever been created.</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">I dont like descriptions</p>
    </div>
  );
}

function TableCell17() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Your text goes here</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Shows multiple views of performance for your campaign.</p>
    </div>
  );
}

function TableCell19() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis">Shows a listing of all cash flows within the account.</p>
    </div>
  );
}

function TableCell20() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Some Description</p>
    </div>
  );
}

function TableCell21() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container21 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[180px]" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Your text goes here</p>
    </div>
  );
}

function TableCell22() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function TableColumn1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading1 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
      <TableCell21 />
      <TableCell22 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Categories</p>
    </div>
  );
}

function Heading2() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[26]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame11 />
        </div>
      </div>
    </div>
  );
}

function Label17() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Listing</p>
      </div>
    </div>
  );
}

function Label16() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label17 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label16 />
    </div>
  );
}

function Labels() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[25]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function Label19() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Listing</p>
      </div>
    </div>
  );
}

function Label18() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label19 />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label18 />
    </div>
  );
}

function Labels1() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[24]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container24 />
        </div>
      </div>
    </div>
  );
}

function Label21() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Listing</p>
      </div>
    </div>
  );
}

function Label20() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label21 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label20 />
    </div>
  );
}

function Labels2() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[23]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container25 />
        </div>
      </div>
    </div>
  );
}

function Label23() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label22() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label23 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label22 />
    </div>
  );
}

function Labels3() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[22]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container26 />
        </div>
      </div>
    </div>
  );
}

function Label25() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label24() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label25 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label24 />
    </div>
  );
}

function Labels4() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[21]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container27 />
        </div>
      </div>
    </div>
  );
}

function Label27() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label26() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label26 />
    </div>
  );
}

function Labels5() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[20]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function Label29() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label28() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label29 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label28 />
    </div>
  );
}

function Labels6() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[19]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Label31() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Call</p>
      </div>
    </div>
  );
}

function Label30() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label31 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label30 />
    </div>
  );
}

function Labels7() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[18]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container30 />
        </div>
      </div>
    </div>
  );
}

function Label33() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label32() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label33 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label32 />
    </div>
  );
}

function Labels8() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[17]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container31 />
        </div>
      </div>
    </div>
  );
}

function Label35() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Performance</p>
      </div>
    </div>
  );
}

function Label34() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label35 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label34 />
    </div>
  );
}

function Labels9() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[16]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container32 />
        </div>
      </div>
    </div>
  );
}

function Label37() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Listing</p>
      </div>
    </div>
  );
}

function Label36() {
  return (
    <div className="bg-[#f2f3f4] content-stretch flex gap-[8px] h-[24px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Label">
      <Label37 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-name="Container">
      <Label36 />
    </div>
  );
}

function Labels10() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[15]" data-name="Labels">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function Numeric() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[14]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">Listing</p>
        </div>
      </div>
    </div>
  );
}

function Numeric1() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[13]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">Listing</p>
        </div>
      </div>
    </div>
  );
}

function Numeric2() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[12]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">{`Built `}</p>
        </div>
      </div>
    </div>
  );
}

function Numeric3() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[11]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">Built</p>
        </div>
      </div>
    </div>
  );
}

function Numeric4() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[10]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">Performance</p>
        </div>
      </div>
    </div>
  );
}

function Numeric5() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[9]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">Listing</p>
        </div>
      </div>
    </div>
  );
}

function Numeric6() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Numeric">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center justify-end px-[8px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[15px] min-h-px min-w-[65px] not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">Built</p>
        </div>
      </div>
    </div>
  );
}

function TableColumn2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading2 />
      <Labels />
      <Labels1 />
      <Labels2 />
      <Labels3 />
      <Labels4 />
      <Labels5 />
      <Labels6 />
      <Labels7 />
      <Labels8 />
      <Labels9 />
      <Labels10 />
      <Numeric />
      <Numeric1 />
      <Numeric2 />
      <Numeric3 />
      <Numeric4 />
      <Numeric5 />
      <Numeric6 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Pinned</p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[20]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame12 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled />
    </div>
  );
}

function Status() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[19]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status1 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled1 />
    </div>
  );
}

function Status2() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[18]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status3 />
        </div>
      </div>
    </div>
  );
}

function Delete() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="delete">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="delete">
          <path clipRule="evenodd" d={svgPaths.p1caec100} fill="var(--fill-0, #CACFD3)" fillRule="evenodd" id="off copy 5" />
          <path d={svgPaths.p28336d00} fill="var(--fill-0, white)" id="Combined Shape" />
        </g>
      </svg>
    </div>
  );
}

function Status5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <Delete />
    </div>
  );
}

function Status4() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[17]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status5 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled2 />
    </div>
  );
}

function Status6() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[16]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status7 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled3 />
    </div>
  );
}

function Status8() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[15]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status9 />
        </div>
      </div>
    </div>
  );
}

function Delete1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="delete">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="delete">
          <path clipRule="evenodd" d={svgPaths.p1caec100} fill="var(--fill-0, #CACFD3)" fillRule="evenodd" id="off copy 5" />
          <path d={svgPaths.p28336d00} fill="var(--fill-0, white)" id="Combined Shape" />
        </g>
      </svg>
    </div>
  );
}

function Status11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <Delete1 />
    </div>
  );
}

function Status10() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[14]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status11 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status13() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled4 />
    </div>
  );
}

function Status12() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[13]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status13 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled5 />
    </div>
  );
}

function Status14() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[12]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status15 />
        </div>
      </div>
    </div>
  );
}

function Delete2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="delete">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="delete">
          <path clipRule="evenodd" d={svgPaths.p1caec100} fill="var(--fill-0, #CACFD3)" fillRule="evenodd" id="off copy 5" />
          <path d={svgPaths.p28336d00} fill="var(--fill-0, white)" id="Combined Shape" />
        </g>
      </svg>
    </div>
  );
}

function Status17() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <Delete2 />
    </div>
  );
}

function Status16() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[11]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status17 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status19() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled6 />
    </div>
  );
}

function Status18() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[10]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status19 />
        </div>
      </div>
    </div>
  );
}

function ApproveFilled7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Approve-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Approve-filled">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #121212)" fillRule="evenodd" id="Oval 4 Copy 6" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector 9 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Status21() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <ApproveFilled7 />
    </div>
  );
}

function Status20() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[9]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status21 />
        </div>
      </div>
    </div>
  );
}

function Delete3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="delete">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="delete">
          <path clipRule="evenodd" d={svgPaths.p1caec100} fill="var(--fill-0, #CACFD3)" fillRule="evenodd" id="off copy 5" />
          <path d={svgPaths.p28336d00} fill="var(--fill-0, white)" id="Combined Shape" />
        </g>
      </svg>
    </div>
  );
}

function Status23() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="status">
      <Delete3 />
    </div>
  );
}

function Status22() {
  return (
    <div className="bg-white h-[54px] relative shrink-0 w-full z-[8]" data-name="Status">
      <div aria-hidden="true" className="absolute border-[#f2f3f4] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[8px] py-[16px] relative size-full">
          <Status23 />
        </div>
      </div>
    </div>
  );
}

function TableColumn3() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative shrink-0 w-[81px]" data-name="Table Column">
      <Heading3 />
      <Status />
      <Status2 />
      <Status4 />
      <Status6 />
      <Status8 />
      <Status10 />
      <Status12 />
      <Status14 />
      <Status16 />
      <Status18 />
      <Status20 />
      <Status22 />
    </div>
  );
}

function PrimaryButton() {
  return (
    <div className="bg-[#121212] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">
        <p className="leading-[18px] whitespace-pre-wrap">View</p>
      </div>
    </div>
  );
}

function TripleDotsHorizontal() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="triple-dots-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="triple-dots-horizontal">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p2f8c8800} fill="var(--fill-0, #121212)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p938e400} fill="var(--fill-0, #121212)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p3c3700} fill="var(--fill-0, #121212)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconContainer11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <TripleDotsHorizontal />
    </div>
  );
}

function SecondaryIconButton() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Secondary Icon Button">
      <div aria-hidden="true" className="absolute border border-[#121212] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <IconContainer11 />
    </div>
  );
}

function RowHoverActions() {
  return (
    <div className="absolute bg-gradient-to-l content-stretch flex from-[45.509%] from-white gap-[8px] h-[53px] items-center justify-end left-[1018px] min-w-[350px] px-[8px] py-[16px] to-[102.39%] to-[rgba(255,255,255,0)] top-[40px]" data-name="Row Hover Actions">
      <PrimaryButton />
      <SecondaryIconButton />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-[51px]">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Add to category</p>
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
    <div className="bg-[#fbfbfb] min-h-[40px] relative shrink-0 w-full" data-name="Single Select">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Content />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Pin to nav</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame />
    </div>
  );
}

function SingleSelect2() {
  return (
    <div className="bg-white min-h-[40px] relative shrink-0 w-full" data-name="Single Select">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Content1 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Saves</p>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame2 />
    </div>
  );
}

function SingleSelect3() {
  return (
    <div className="bg-white min-h-[40px] relative shrink-0 w-full" data-name="Single Select">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Content2 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Schedules</p>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Content">
      <Frame3 />
    </div>
  );
}

function SingleSelect4() {
  return (
    <div className="bg-white min-h-[40px] relative shrink-0 w-full" data-name="Single Select">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Content3 />
        </div>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[8px] shrink-0 w-full" data-name="List">
      <SingleSelect1 />
      <SingleSelect2 />
      <SingleSelect3 />
      <SingleSelect4 />
    </div>
  );
}

function SingleSelect() {
  return (
    <div className="absolute bg-white left-[1224px] rounded-[8px] top-[83px] w-[136px]" data-name="Single Select">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <List />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_4px_0px_#cacfd3]" />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full">
      <TableColumn />
      <TableColumn1 />
      <TableColumn2 />
      <TableColumn3 />
      <RowHoverActions />
      <SingleSelect />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <TableActions />
      <Frame7 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame30 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[829px] items-start left-0 p-[32px] top-[70px] w-[1440px]">
      <TableLayoutHeading />
      <Frame34 />
      <Group />
      <Frame8 />
    </div>
  );
}

export default function Library() {
  return (
    <div className="bg-white relative size-full" data-name="Library">
      <VNextTopNav />
      <Frame6 />
    </div>
  );
}