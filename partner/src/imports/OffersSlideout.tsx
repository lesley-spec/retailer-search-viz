import svgPaths from "./svg-pyfg0zjgsf";
import imgScreenShot20220404At3101 from "figma:asset/ba00cd4daaaf72162991719bf3ab065eebb0d5ca.png";
import imgBrandProfilePicture from "figma:asset/7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgBrandProfilePicture1 from "figma:asset/67ebe0da87e1da7484e3d8089b50b34a7112d635.png";
import imgBrandProfilePicture2 from "figma:asset/28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgBrandProfilePicture3 from "figma:asset/ec184e1d6f3eda925b99dcf740ceb6fee09c59c3.png";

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
    <button className="absolute bg-[#f0f1f3] content-stretch cursor-pointer flex gap-[10px] items-center justify-center left-[30px] rounded-[9999px] size-[40px] top-[20px]" data-name="Close button">
      <VNextIcon />
    </button>
  );
}

function Separator() {
  return (
    <div className="absolute h-px left-0 overflow-clip top-[78px] w-[1175px]" data-name="separator">
      <div className="absolute bg-[#e0e9f0] inset-0" />
    </div>
  );
}

function Carrot() {
  return <div className="-translate-y-1/2 absolute h-[4px] right-[calc(33.33%+77.33px)] top-[calc(50%-530px)] w-[6px]" data-name="carrot" />;
}

function Heart() {
  return (
    <div className="absolute left-[calc(50%+5.5px)] size-[30px] top-[121px]" data-name="heart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="heart">
          <rect fill="var(--fill-0, white)" height="29" id="Rectangle 13 Copy 15" rx="7.5" stroke="var(--stroke-0, #E0E9F0)" width="29" x="0.5" y="0.5" />
          <path d={svgPaths.p22e17880} fill="var(--fill-0, #121212)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[30px] top-[109px]">
      <div className="absolute bg-[#eceef0] border border-[#e0e9f0] border-solid h-[585px] left-[30px] rounded-[8px] top-[109px] w-[605px]" data-name="hmgoepprod (1) 2" />
      <Heart />
      <div className="absolute h-[379.832px] left-[68.09px] top-[194.26px] w-[562.909px]" data-name="Screen Shot 2022-04-04 at 3.10 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgScreenShot20220404At3101} />
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[23px] relative shrink-0 text-[18px] w-full">Offer From</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] relative shrink-0 text-[14px] w-full">Click a brand to explore offer details, or copy your tracking link instantly.</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-[#25282f] w-full whitespace-pre-wrap">
      <p className="capitalize font-['Sarabun:Bold',sans-serif] leading-[33px] relative shrink-0 text-[24px] w-full">Ultraboost 22</p>
      <Frame28 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Sarabun:SemiBold',sans-serif] h-[21px] leading-[20px] not-italic relative shrink-0 text-[#25282f] text-[16px] w-full whitespace-pre-wrap">Joined</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[25px] items-start relative shrink-0 w-[445px]">
      <Frame />
      <Frame15 />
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

function BrandAvatar() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Avatar">
      <BrandProfilePicture />
    </div>
  );
}

function Price() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Price">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#606672] text-[12px]">Brand Creator</p>
    </div>
  );
}

function Price1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Price">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#606672] text-[14px]">$70.00</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Adidas</p>
      <Price />
      <Price1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full">
      <div className="relative shrink-0 size-[8px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #20BC47)" id="Ellipse 323" r="4" />
        </svg>
      </div>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis text-right">In Stock</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-[91px]">
      <Frame2 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#25282f] text-[14px]">Earn 2.00%</p>
    </div>
  );
}

function Copy() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Copy">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Copy">
          <path clipRule="evenodd" d={svgPaths.pd042800} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
      <Copy />
    </div>
  );
}

function PrimaryIconButton() {
  return (
    <div className="bg-[#1d66de] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Primary Icon Button">
      <IconContainer />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <Frame18 />
      <PrimaryIconButton />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[32px] relative w-full">
        <BrandAvatar />
        <Frame1 />
        <Frame17 />
      </div>
    </div>
  );
}

function Separator1() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 510 1">
            <line id="Line 2" stroke="var(--stroke-0, #E0E9F0)" x2="510" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-full">
      <Frame4 />
      <Separator1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[32px] relative w-full">
          <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] h-[21px] leading-[20px] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px] whitespace-pre-wrap">Pre-Qualified</p>
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-[70.8%] left-[-12.1%] max-w-none top-[14.6%] w-[125.99%]" src={imgBrandProfilePicture1} />
        </div>
      </div>
    </div>
  );
}

function BrandAvatar1() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Avatar">
      <BrandProfilePicture1 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Adidas</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#606672] text-[12px]">Brand Creator</p>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] relative shrink-0 text-[#606672] text-[14px]">$70.00</p>
    </div>
  );
}

function VnextBadge() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[4px] h-[24px] items-center justify-center px-[12px] relative rounded-[9999px] shrink-0" data-name="vnext badge">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Sarabun:SemiBold',sans-serif] from-[#f77300] justify-center leading-[0] not-italic relative shrink-0 text-[12px] to-[#eb0987] whitespace-nowrap" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[15px]">Pre-Qualified</p>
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

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
      <Frame29 />
      <CampaignBadge />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full">
      <div className="relative shrink-0 size-[8px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #BF1044)" id="Ellipse 323" r="4" />
        </svg>
      </div>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis text-right">Out of Stock</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-[91px]">
      <Frame7 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#25282f] text-[14px]">Earn 2.00%</p>
    </div>
  );
}

function PlusThin() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Plus-thin">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Plus-thin">
          <path d={svgPaths.p20a3b000} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <PlusThin />
    </div>
  );
}

function SecondaryIconButton() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Secondary Icon Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <IconContainer1 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <Frame20 />
      <SecondaryIconButton />
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[32px] relative w-full">
        <BrandAvatar1 />
        <Frame3 />
        <Frame19 />
      </div>
    </div>
  );
}

function Separator2() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 510 1">
            <line id="Line 2" stroke="var(--stroke-0, #E0E9F0)" x2="510" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[32px] relative w-full">
          <p className="flex-[1_0_0] font-['Sarabun:SemiBold',sans-serif] h-[21px] leading-[20px] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px] whitespace-pre-wrap">Other</p>
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture2() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-[88.82%] left-[14.39%] max-w-none top-[4.43%] w-[71.21%]" src={imgBrandProfilePicture2} />
        </div>
      </div>
    </div>
  );
}

function BrandAvatar2() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Avatar">
      <BrandProfilePicture2 />
    </div>
  );
}

function Price2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Price">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#606672] text-[12px]">Brand Creator</p>
    </div>
  );
}

function Price3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Price">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#606672] text-[14px]">$70.00</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Adidas</p>
      <Price2 />
      <Price3 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full">
      <div className="relative shrink-0 size-[8px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #20BC47)" id="Ellipse 323" r="4" />
        </svg>
      </div>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis text-right">In Stock</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-[91px]">
      <Frame9 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#25282f] text-[14px]">Earn 2.00%</p>
    </div>
  );
}

function PlusThin1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Plus-thin">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Plus-thin">
          <path d={svgPaths.p20a3b000} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <PlusThin1 />
    </div>
  );
}

function SecondaryIconButton1() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Secondary Icon Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <IconContainer2 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <Frame24 />
      <SecondaryIconButton1 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[32px] relative w-full">
        <BrandAvatar2 />
        <Frame8 />
        <Frame23 />
      </div>
    </div>
  );
}

function Separator3() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="separator">
      <div className="absolute inset-[1px_0_0_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 510 1">
            <line id="Line 2" stroke="var(--stroke-0, #E0E9F0)" x2="510" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture3() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-[6.25%] max-w-none size-[87.5%] top-[6.25%]" src={imgBrandProfilePicture3} />
        </div>
      </div>
    </div>
  );
}

function BrandAvatar3() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Brand Avatar">
      <BrandProfilePicture3 />
    </div>
  );
}

function Price4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Price">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#606672] text-[12px]">Brand Creator</p>
    </div>
  );
}

function Price5() {
  return (
    <div className="content-stretch flex font-['Sarabun:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic relative shrink-0 text-[14px]" data-name="Price">
      <p className="relative shrink-0 text-[#bf1044]">$55.00</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid line-through relative shrink-0 text-[#606672]">$70.00</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis">Adidas</p>
      <Price4 />
      <Price5 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full">
      <div className="relative shrink-0 size-[8px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #20BC47)" id="Ellipse 323" r="4" />
        </svg>
      </div>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis text-right">In Stock</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-[91px]">
      <Frame11 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#25282f] text-[14px]">Earn 2.00%</p>
    </div>
  );
}

function PlusThin2() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Plus-thin">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Plus-thin">
          <path d={svgPaths.p20a3b000} fill="var(--fill-0, #25282F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
      <PlusThin2 />
    </div>
  );
}

function SecondaryIconButton2() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Secondary Icon Button">
      <div aria-hidden="true" className="absolute border border-[#f0f1f3] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <IconContainer3 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px relative">
      <Frame27 />
      <SecondaryIconButton2 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[32px] relative w-full">
        <BrandAvatar3 />
        <Frame10 />
        <Frame26 />
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[28px] items-center relative shrink-0 w-full">
      <Frame6 />
      <Frame16 />
      <Frame5 />
      <Separator2 />
      <Frame21 />
      <Frame22 />
      <Separator3 />
      <Frame25 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[calc(50%+77.5px)] top-[109px] w-[510px]">
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function Separator4() {
  return (
    <div className="h-[1043px] overflow-clip relative w-px" data-name="separator">
      <div className="absolute bg-[#e0e9f0] inset-0" />
    </div>
  );
}

export default function OffersSlideout() {
  return (
    <div className="bg-white overflow-clip relative rounded-bl-[8px] rounded-tl-[8px] size-full" data-name="Offers Slideout">
      <div className="absolute bg-white h-[79px] left-0 top-0 w-[1175px]" />
      <CloseButton />
      <Separator />
      <Carrot />
      <Group />
      <Frame14 />
      <div className="absolute flex h-[1043px] items-center justify-center left-[calc(50%+77.5px)] top-[79px] w-px">
        <div className="-scale-y-100 flex-none rotate-180">
          <Separator4 />
        </div>
      </div>
    </div>
  );
}