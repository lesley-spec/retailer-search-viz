import svgPaths from "./svg-q2ymakwh5z";
import imgBrandProfilePicture from "figma:asset/ac897f2eb90ecab6a193a67e0bbd154c7e3e6c16.png";
import imgBrandProfilePicture1 from "figma:asset/684255e97e08fe62dfb69a000e903f2385a584f0.png";
import imgBrandProfilePicture2 from "figma:asset/0bbc9f2815bba129c675053e13d50767bfb45b6f.png";
import imgImage3 from "figma:asset/ad84e8d3e08091c1abfe29765c8094196d7178e9.png";
import imgBrandProfilePicture3 from "figma:asset/d64be3f6265366d3453ee91705bc5f6323b597eb.png";
import imgBrandProfilePicture4 from "figma:asset/30bd71415efb146be7a8a3d3219eef30a5618a9c.png";
import imgBrandProfilePicture5 from "figma:asset/be6833c64a9dc18f0f73cbbfee14f4b77975ea92.png";
import imgBrandProfilePicture6 from "figma:asset/745614204c9e9f277127897b2b8f0cc61905fd4f.png";
import imgBrandProfilePicture7 from "figma:asset/cb09757f78c868f7d44f7c5876895ec38e8fa4e4.png";
import imgBrandProfilePicture8 from "figma:asset/9096dd1b23622e62e6949b4fa189666a6a07163a.png";
import imgBrandProfilePicture9 from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgImage1 from "figma:asset/090037047b47fcf269ea477dca5c009bdd760a12.png";
import imgImage2 from "figma:asset/05ab10512292e03072fa57155ce0bc63883f34e0.png";
import imgBrandProfilePicture10 from "figma:asset/9f4083ba509f2a3e13ca43a495ba645f275afb2a.png";
import imgBrandProfilePicture11 from "figma:asset/28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgImage4 from "figma:asset/327d089160f66808215b90ac78abe70fb39f753d.png";

function SecondaryButton() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282f] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">Manage Vanity Links</p>
      </div>
    </div>
  );
}

function PrimaryButton() {
  return (
    <div className="bg-[#14b1f7] content-stretch flex gap-[10px] h-[38px] items-center justify-center min-w-[65px] px-[10px] relative rounded-[8px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] min-h-px min-w-px relative text-[14px] text-center text-white">
        <p className="leading-[18px] whitespace-pre-wrap">Create Link</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <SecondaryButton />
      <PrimaryButton />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full">
      <div className="capitalize flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[24px] text-black">
        <p className="leading-[33px] whitespace-pre-wrap">Links</p>
      </div>
      <Frame15 />
    </div>
  );
}

function DeprecateSearch() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="(DEPRECATE) search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="(DEPRECATE) search">
          <path clipRule="evenodd" d={svgPaths.pe388680} fill="var(--fill-0, #2D3E50)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function V2Icon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="V2 icon">
      <DeprecateSearch />
    </div>
  );
}

function IconContainer() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon container">
      <V2Icon />
    </div>
  );
}

function SearchInput() {
  return (
    <div className="content-stretch flex gap-[10px] h-[38px] items-center px-[10px] py-[7px] relative rounded-[8px] shrink-0 w-[255px]" data-name="Search Input">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <IconContainer />
      <div className="flex flex-col font-['Mulish:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#969ea7] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Search</p>
      </div>
    </div>
  );
}

function DeprecateCalendar() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="(DEPRECATE) calendar">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="(DEPRECATE) calendar">
          <path clipRule="evenodd" d={svgPaths.p1c30e080} fill="var(--fill-0, #2D3E50)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function V2CalendarIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="V2 calendar icon">
      <DeprecateCalendar />
    </div>
  );
}

function Date() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0" data-name="Date">
      <div className="content-stretch flex gap-[10px] h-full items-center overflow-clip p-[10px] relative rounded-[inherit]">
        <p className="font-['Mulish:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#2d3e50] text-[14px]">Jul 06, 2025 - Aug 30, 2025</p>
        <V2CalendarIcon />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function FilterButton() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Brands</p>
      </div>
    </div>
  );
}

function FilterButton1() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Type</p>
      </div>
    </div>
  );
}

function FilterButton2() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Status</p>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <FilterButton />
      <FilterButton1 />
      <FilterButton2 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <SearchInput />
      <Date />
      <Frame14 />
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Left side">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#121212] text-[14px]">200 links</p>
    </div>
  );
}

function ShowHide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Show / Hide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Show / Hide">
          <path clipRule="evenodd" d={svgPaths.p367c6700} fill="var(--fill-0, #2D3E50)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <ShowHide />
    </div>
  );
}

function TertiaryIconButton() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
      <IconContainer1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <TertiaryIconButton />
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0" data-name="Right side">
      <Frame />
    </div>
  );
}

function TableActions() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Table Actions">
      <LeftSide />
      <RightSide />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Destination</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandProfilePicture} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Gazelle Shoes</p>
      </div>
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[0] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">
        <span className="decoration-solid leading-[15px]">htt</span>
        <a className="cursor-pointer decoration-solid leading-[15px]" href="https://adidas.com/en/gazelle-shoes/B41645.html">
          <span className="decoration-solid leading-[15px]" href="https://adidas.com/en/gazelle-shoes/B41645.html">
            ps://adidas.com/18943SIEs
          </span>
        </a>
      </p>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture />
      <Details />
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture1() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandProfilePicture1} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Real Madrid 25/26 Home Authentic Jersey</p>
      </div>
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Details">
      <Name1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative">
      <Details1 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] min-w-full not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-[min-content] whitespace-nowrap">https://adidas.com/4568EKSD</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture1 />
      <Frame16 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture2() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[103.59%] left-0 max-w-none top-[-1.92%] w-[103.32%]" src={imgBrandProfilePicture2} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Discover Marriott Bonvoy | Join The Best Hotel Rewards Program</p>
      </div>
    </div>
  );
}

function Details2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Details">
      <Name2 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative">
      <Details2 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] min-w-full not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis underline w-[min-content] whitespace-nowrap">https://marriotbonvoy.com/748LUFW</p>
    </div>
  );
}

function MouseFinger() {
  return (
    <div className="absolute inset-[0_6.58%_0_0]" data-name="Mouse/Finger">
      <div className="absolute inset-[-14.29%_-22.94%_-28.57%_-22.94%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0794 20">
          <g id="Mouse/Finger">
            <g filter="url(#filter0_d_32_7722)" id="Pointer">
              <mask fill="black" height="16" id="path-1-outside-1_32_7722" maskUnits="userSpaceOnUse" width="16" x="2.00005" y="1">
                <rect fill="white" height="16" width="16" x="2.00005" y="1" />
                <path clipRule="evenodd" d={svgPaths.p3fd1cb80} fillRule="evenodd" />
              </mask>
              <path clipRule="evenodd" d={svgPaths.p3fd1cb80} fill="var(--fill-0, white)" fillRule="evenodd" />
              <path d={svgPaths.p196bd8c0} fill="var(--stroke-0, #2D3E50)" mask="url(#path-1-outside-1_32_7722)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="20" id="filter0_d_32_7722" width="19.0794" x="-1.19209e-07" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.251076 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_32_7722" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_32_7722" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function PointerFinger() {
  return (
    <div className="absolute left-[226px] size-[14px] top-[35.5px]" data-name="pointer-finger">
      <MouseFinger />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture2 />
      <Frame17 />
      <PointerFinger />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[41.25%_11.88%_41%_13.13%]">
      <div className="absolute inset-[41.25%_11.88%_41%_13.13%]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[41.25%_11.88%_41%_13.13%]">
      <Group2 />
    </div>
  );
}

function BrandProfilePicture3() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Group />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Back to School | HamiltonBeach.com</p>
      </div>
    </div>
  );
}

function Details3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name3 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://hamiltonbeach.com/748LUFW</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture3 />
      <Details3 />
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture4() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandProfilePicture3} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Ninja Luxe Café Premier Series 3-in-1 Espresso, Coffee and Cold Brew Machine ES601: Barista System, Frother, Stainless Steel</p>
      </div>
    </div>
  );
}

function Details4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name4 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://target.com/748LUFW</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture4 />
      <Details4 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture5() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-0 max-w-none top-0 w-[100.25%]" src={imgBrandProfilePicture4} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">View All American Express® Cards | Amex US</p>
      </div>
    </div>
  );
}

function Details5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name5 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://americanexpress.com/748LUFW</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture5 />
      <Details5 />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture6() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandProfilePicture5} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Secrets Akumal Riviera Maya - UPDATED 2025 Prices, ...</p>
      </div>
    </div>
  );
}

function Details6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name6 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://tripadviser.com/748LUFW</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture6 />
      <Details6 />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture7() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[131.66%] left-0 max-w-none top-[-1.78%] w-full" src={imgBrandProfilePicture6} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Denim Relaxed Field Jacket</p>
      </div>
    </div>
  );
}

function Details7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name7 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://calvinklein.com/748LUFW</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture7 />
      <Details7 />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture8() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-1/2 left-[10.46%] max-w-none top-1/4 w-[79.09%]" src={imgBrandProfilePicture7} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">{`Samsung - 55" Class U7900 Series UHD 4K Smart Tizen TV (2025)`}</p>
      </div>
    </div>
  );
}

function Details8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name8 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://bestbuy.com/748LUFW</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture8 />
      <Details8 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture9() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandProfilePicture8} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">These 21 Things Will Give Your Space A Total Makeover (At A Reasonable Price To Boot)</p>
      </div>
    </div>
  );
}

function Details9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name9 />
      <p className="decoration-solid font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#696969] text-[12px] text-ellipsis underline w-full whitespace-nowrap">https://buzzfeed.com/748LUFW</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[52px] items-center min-h-px min-w-px relative" data-name="Container">
      <BrandProfilePicture9 />
      <Details9 />
    </div>
  );
}

function TableCell9() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[8px] pr-[16px] py-[16px] relative size-full">
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function TableColumn() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative shrink-0 w-[611px]" data-name="Table Column">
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
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Type</p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Product</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Product</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Page</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Page</p>
    </div>
  );
}

function TableCell13() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Product</p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Page</p>
    </div>
  );
}

function TableCell15() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Page</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Product</p>
    </div>
  );
}

function TableCell17() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Product</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis w-full whitespace-nowrap">Page</p>
    </div>
  );
}

function TableCell19() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function TableColumn1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading1 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[184px]">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Brand</p>
    </div>
  );
}

function Heading2() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture10() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgBrandProfilePicture9} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name10() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Adidas</p>
      </div>
    </div>
  );
}

function Details10() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start justify-center relative shrink-0" data-name="Details">
      <Name10 />
    </div>
  );
}

function StatusApproved() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="status-approved">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="status-approved">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #20BC47)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <StatusApproved />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture10 />
      <Details10 />
      <IconContainer2 />
    </div>
  );
}

function TableCell20() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container20 />
    </div>
  );
}

function BrandProfilePicture11() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgBrandProfilePicture9} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Adidas</p>
      </div>
    </div>
  );
}

function Details11() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start justify-center relative shrink-0" data-name="Details">
      <Name11 />
    </div>
  );
}

function StatusApproved1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="status-approved">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="status-approved">
          <path clipRule="evenodd" d={svgPaths.p32f7b00} fill="var(--fill-0, #20BC47)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p33896e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <StatusApproved1 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture11 />
      <Details11 />
      <IconContainer3 />
    </div>
  );
}

function TableCell21() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container21 />
    </div>
  );
}

function BrandProfilePicture12() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[103.59%] left-0 max-w-none top-[-1.92%] w-[103.32%]" src={imgBrandProfilePicture2} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Marriott Bonvoy</p>
      </div>
    </div>
  );
}

function Details12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name12 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture12 />
      <Details12 />
    </div>
  );
}

function TableCell22() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container22 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[41.25%_11.88%_41%_13.12%]">
      <div className="absolute inset-[41.25%_11.88%_41%_13.12%]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[41.25%_11.88%_41%_13.12%]">
      <Group3 />
    </div>
  );
}

function BrandProfilePicture13() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Group1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name13() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Hamilton Beach</p>
      </div>
    </div>
  );
}

function Details13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name13 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture13 />
      <Details13 />
    </div>
  );
}

function TableCell23() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container23 />
    </div>
  );
}

function BrandProfilePicture15() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <div className="absolute inset-[37.5%_3.13%]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
      </div>
      <div className="absolute inset-0 rounded-[3px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3px] size-full" src={imgImage2} />
      </div>
    </div>
  );
}

function SquareBrandAvatar() {
  return (
    <div className="absolute content-stretch flex inset-[12.5%] items-center overflow-clip rounded-[8px]" data-name="Square Brand Avatar">
      <BrandProfilePicture15 />
    </div>
  );
}

function BrandProfilePicture14() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <SquareBrandAvatar />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name14() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Target</p>
      </div>
    </div>
  );
}

function Details14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name14 />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture14 />
      <Details14 />
    </div>
  );
}

function TableCell24() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container24 />
    </div>
  );
}

function BrandProfilePicture16() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-0 max-w-none top-0 w-[100.25%]" src={imgBrandProfilePicture4} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">American Express</p>
      </div>
    </div>
  );
}

function Details15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name15 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture16 />
      <Details15 />
    </div>
  );
}

function TableCell25() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container25 />
    </div>
  );
}

function BrandProfilePicture17() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[18.6%] left-[6.25%] max-w-none top-[40.7%] w-[87.5%]" src={imgBrandProfilePicture10} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name16() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Tripadvisor</p>
      </div>
    </div>
  );
}

function Details16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name16 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture17 />
      <Details16 />
    </div>
  );
}

function TableCell26() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container26 />
    </div>
  );
}

function BrandProfilePicture18() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[88.82%] left-[14.39%] max-w-none top-[4.43%] w-[71.21%]" src={imgBrandProfilePicture11} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name17() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Calvin Klein</p>
      </div>
    </div>
  );
}

function Details17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name17 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture18 />
      <Details17 />
    </div>
  );
}

function TableCell27() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container27 />
    </div>
  );
}

function Logo() {
  return (
    <div className="absolute inset-[27.5%_12.5%_28.65%_12.5%]" data-name="logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 10.5231">
        <g clipPath="url(#clip0_32_4800)" id="logo">
          <path d={svgPaths.p13c0d500} fill="var(--fill-0, #FFF200)" id="Vector" />
          <path d={svgPaths.p4753800} fill="var(--fill-0, #1D252C)" id="Vector_2" />
          <path d={svgPaths.p81df100} fill="var(--fill-0, #1D252C)" id="Vector_3" />
          <path d={svgPaths.p231d8480} fill="var(--fill-0, #1D252C)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_32_4800">
            <rect fill="white" height="10.5231" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BrandProfilePicture19() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Logo />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name18() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Best Buy</p>
      </div>
    </div>
  );
}

function Details18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name18 />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture19 />
      <Details18 />
    </div>
  );
}

function TableCell28() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container28 />
    </div>
  );
}

function BrandProfilePicture20() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Brand Profile Picture">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[-5%_-5.62%_-5%_-4.37%]" data-name="image 4">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cacfd3] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Name19() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis whitespace-nowrap">
        <p className="leading-[15px] overflow-hidden">Buzz Feed</p>
      </div>
    </div>
  );
}

function Details19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Details">
      <Name19 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[8px] h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <BrandProfilePicture20 />
      <Details19 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container29 />
    </div>
  );
}

function TableColumn2() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative shrink-0" data-name="Table Column">
      <Heading2 />
      <TableCell20 />
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
      <TableCell27 />
      <TableCell28 />
      <TableCell29 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[184px]">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Status</p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function VnextBadge() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge />
    </div>
  );
}

function TableCell30() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container30 />
    </div>
  );
}

function VnextBadge1() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge1() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge1 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge1 />
    </div>
  );
}

function TableCell31() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container31 />
    </div>
  );
}

function VnextBadge2() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge2() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge2 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge2 />
    </div>
  );
}

function TableCell32() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container32 />
    </div>
  );
}

function VnextBadge3() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge3() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge3 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge3 />
    </div>
  );
}

function TableCell33() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container33 />
    </div>
  );
}

function VnextBadge4() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge4() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge4 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge4 />
    </div>
  );
}

function TableCell34() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container34 />
    </div>
  );
}

function VnextBadge5() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge5() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge5 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge5 />
    </div>
  );
}

function TableCell35() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container35 />
    </div>
  );
}

function VnextBadge6() {
  return (
    <div className="bg-[#d9fbdf] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#008917] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function FinanceBadge6() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge6 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge6 />
    </div>
  );
}

function TableCell36() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container36 />
    </div>
  );
}

function VnextBadge7() {
  return (
    <div className="bg-[#f9ecd9] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#eeba00] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Out of Stock</p>
      </div>
    </div>
  );
}

function FinanceBadge7() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge7 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge7 />
    </div>
  );
}

function TableCell37() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container37 />
    </div>
  );
}

function VnextBadge8() {
  return (
    <div className="bg-[#ffefee] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#c00800] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Broken</p>
      </div>
    </div>
  );
}

function FinanceBadge8() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge8 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge8 />
    </div>
  );
}

function TableCell38() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container38 />
    </div>
  );
}

function VnextBadge9() {
  return (
    <div className="bg-[#ffefee] content-stretch flex h-[24px] items-center justify-center px-[10px] relative rounded-[4px] shrink-0" data-name="vnext badge">
      <div className="flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#c00800] text-[12px] whitespace-nowrap">
        <p className="leading-[15px]">Broken</p>
      </div>
    </div>
  );
}

function FinanceBadge9() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Finance Badge">
      <VnextBadge9 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex h-[52px] items-center relative shrink-0 w-[170px]" data-name="Container">
      <FinanceBadge9 />
    </div>
  );
}

function TableCell39() {
  return (
    <div className="bg-white content-stretch flex h-[65px] items-center px-[8px] py-[16px] relative shrink-0 z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <Container39 />
    </div>
  );
}

function TableColumn3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading3 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
      <TableCell35 />
      <TableCell36 />
      <TableCell37 />
      <TableCell38 />
      <TableCell39 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Payout</p>
    </div>
  );
}

function Heading4() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell40() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container40 />
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell41() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container41 />
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell42() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container42 />
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell43() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container43 />
        </div>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell44() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container44 />
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell45() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container45 />
        </div>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell46() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container46 />
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell47() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container47 />
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell48() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container48 />
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">8%</p>
    </div>
  );
}

function TableCell49() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container49 />
        </div>
      </div>
    </div>
  );
}

function TableColumn4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading4 />
      <TableCell40 />
      <TableCell41 />
      <TableCell42 />
      <TableCell43 />
      <TableCell44 />
      <TableCell45 />
      <TableCell46 />
      <TableCell47 />
      <TableCell48 />
      <TableCell49 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Clicks</p>
    </div>
  );
}

function Heading5() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">55</p>
    </div>
  );
}

function TableCell50() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container50 />
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">75</p>
    </div>
  );
}

function TableCell51() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container51 />
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">78</p>
    </div>
  );
}

function TableCell52() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container52 />
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">284</p>
    </div>
  );
}

function TableCell53() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container53 />
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">63</p>
    </div>
  );
}

function TableCell54() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container54 />
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">485</p>
    </div>
  );
}

function TableCell55() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container55 />
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">49</p>
    </div>
  );
}

function TableCell56() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container56 />
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">0</p>
    </div>
  );
}

function TableCell57() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container57 />
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">85</p>
    </div>
  );
}

function TableCell58() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container58 />
        </div>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">85</p>
    </div>
  );
}

function TableCell59() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container59 />
        </div>
      </div>
    </div>
  );
}

function TableColumn5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading5 />
      <TableCell50 />
      <TableCell51 />
      <TableCell52 />
      <TableCell53 />
      <TableCell54 />
      <TableCell55 />
      <TableCell56 />
      <TableCell57 />
      <TableCell58 />
      <TableCell59 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[14px] text-ellipsis">Earnings</p>
    </div>
  );
}

function Heading6() {
  return (
    <div className="bg-white h-[40px] relative shrink-0 w-full z-[18]" data-name="Heading">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell60() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[17]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container60 />
        </div>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell61() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[16]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell62() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[15]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container62 />
        </div>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell63() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[14]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container63 />
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell64() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[13]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container64 />
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell65() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[12]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container65 />
        </div>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell66() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[11]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container66 />
        </div>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$0.00</p>
    </div>
  );
}

function TableCell67() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[10]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container67 />
        </div>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell68() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[9]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container68 />
        </div>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative" data-name="Container">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic overflow-hidden relative shrink-0 text-[#121212] text-[12px] text-ellipsis text-right w-full whitespace-nowrap">$15.78</p>
    </div>
  );
}

function TableCell69() {
  return (
    <div className="bg-white h-[65px] relative shrink-0 w-full z-[8]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
          <Container69 />
        </div>
      </div>
    </div>
  );
}

function TableColumn6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative" data-name="Table Column">
      <Heading6 />
      <TableCell60 />
      <TableCell61 />
      <TableCell62 />
      <TableCell63 />
      <TableCell64 />
      <TableCell65 />
      <TableCell66 />
      <TableCell67 />
      <TableCell68 />
      <TableCell69 />
    </div>
  );
}

function Frame10() {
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

function PrimaryButton1() {
  return (
    <div className="bg-[#121212] content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Primary Button">
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">
        <p className="leading-[18px] whitespace-pre-wrap">Create Link</p>
      </div>
    </div>
  );
}

function SecondaryButton1() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
      <div aria-hidden="true" className="absolute border border-[#121212] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#121212] text-[14px] text-center">
        <p className="leading-[18px] whitespace-pre-wrap">View Performance</p>
      </div>
    </div>
  );
}

function RowHoverActions() {
  return (
    <div className="absolute bg-gradient-to-l content-stretch flex from-[45.509%] from-white gap-[8px] h-[64px] items-center justify-end left-[1026px] min-w-[350px] px-[8px] py-[16px] to-[102.39%] to-[rgba(255,255,255,0)] top-[88px]" data-name="Row Hover Actions">
      <PrimaryButton1 />
      <SecondaryButton1 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <TableActions />
      <Frame10 />
      <RowHoverActions />
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center p-[32px] relative w-full">
          <Frame13 />
          <Frame11 />
          <Frame12 />
        </div>
      </div>
    </div>
  );
}

export default function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full">
      <Frame9 />
    </div>
  );
}