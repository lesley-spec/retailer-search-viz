import { useState, useEffect } from "react";

const AI_ICON_PATHS = {
  p1f556df2: "M12.9668 7.56226C12.8365 8.63797 12.3227 9.537 11.8604 10.1853C11.6198 10.5224 11.1517 10.6006 10.8145 10.3601C10.4775 10.1195 10.3992 9.65133 10.6396 9.31421C10.8946 8.95668 11.1249 8.56268 11.2842 8.14233C11.8911 8.05944 12.4595 7.85816 12.9668 7.56226Z",
  p224f4100: "M6.75 0.298584C6.97233 0.298584 7.18948 0.318322 7.40137 0.354248C6.98838 0.769286 6.65383 1.26259 6.42285 1.8103C3.76442 1.98243 1.50032 4.22779 1.5 6.81616C1.5 7.74734 1.75978 8.61732 2.21191 9.36011C2.42718 9.71377 2.31537 10.1749 1.96191 10.3904C1.6081 10.6058 1.14604 10.4932 0.930664 10.1394C0.340113 9.16906 0 8.03077 0 6.81616C0.000320959 3.22376 3.19623 0.298584 6.75 0.298584Z",
  p279ae380: "M6.50006 8.34363C5.71919 8.34363 5.04953 7.94888 4.51959 7.39246C4.23404 7.09259 4.24529 6.61758 4.54498 6.33191C4.84486 6.04637 5.31986 6.05762 5.60553 6.35731C5.95597 6.72532 6.25886 6.84363 6.50006 6.84363C6.74127 6.84363 7.04416 6.72532 7.39459 6.35731C7.68026 6.05762 8.15526 6.04637 8.45514 6.33191C8.75483 6.61758 8.76608 7.09259 8.48053 7.39246C7.95059 7.94888 7.28093 8.34363 6.50006 8.34363Z",
  p2cc52f00: "M9.25166 10.4374C9.3468 10.4374 9.45097 10.437 9.53975 10.4423C9.60728 10.4463 9.7008 10.4546 9.8044 10.4823L9.91182 10.5175L10.0681 10.5917C10.3666 10.7617 10.5763 11.0543 10.6423 11.3905L10.6628 11.5624L10.6618 11.6737C10.6554 11.7807 10.6345 11.8719 10.6169 11.9374C10.5939 12.0233 10.5601 12.1221 10.53 12.2128C10.4208 12.5416 10.3296 12.8329 10.1745 13.078C9.87457 13.5519 9.4043 13.8932 8.86006 14.0292C8.57848 14.0995 8.27341 14.0936 7.92842 14.0936H5.071C4.72601 14.0936 4.42094 14.0995 4.13936 14.0292C3.59512 13.8932 3.12485 13.5519 2.82491 13.078C2.66986 12.8329 2.57863 12.5416 2.46944 12.2128C2.43931 12.1221 2.40557 12.0233 2.38252 11.9374C2.35914 11.8502 2.32925 11.7173 2.33662 11.5624L2.35713 11.3905C2.43413 10.9983 2.7066 10.6658 3.0876 10.5175L3.19502 10.4823C3.29862 10.4546 3.39214 10.4463 3.45967 10.4423C3.54845 10.437 3.65262 10.4374 3.74776 10.4374H9.25166ZM3.96065 11.9374C4.04107 12.1739 4.06562 12.2328 4.09248 12.2753C4.18684 12.4244 4.33424 12.5308 4.50362 12.5731C4.56278 12.5879 4.64477 12.5936 5.071 12.5936H7.92842C8.35465 12.5936 8.43663 12.5879 8.4958 12.5731C8.66518 12.5308 8.81258 12.4244 8.90694 12.2753C8.9338 12.2328 8.95835 12.1739 9.03877 11.9374H3.96065Z",
  p32d01c00: "M6.3525 3.85857C8.05005 3.85857 10.1086 1.7805 10.1086 0.10244C10.1086 -0.0341467 10.3915 -0.0341467 10.3915 0.10244C10.3915 1.72195 12.5573 3.85857 14.1476 3.85857C14.2842 3.85857 14.2842 4.14152 14.1476 4.14152C12.5769 4.14152 10.3915 6.44389 10.3915 7.89752C10.3915 8.03416 10.1086 8.03416 10.1086 7.89752C10.1086 6.44389 8.08907 4.14152 6.3525 4.14152C6.21591 4.14152 6.21591 3.85857 6.3525 3.85857Z",
  pece9a00: "M9.39166 13.4914L9.29889 13.9563C9.20821 14.4097 9.13711 14.8106 8.94928 15.1418C8.68136 15.6142 8.24728 15.9698 7.73151 16.1399C7.46026 16.2293 7.16351 16.2472 6.83698 16.2502H6.16315C5.83662 16.2472 5.53986 16.2293 5.26862 16.1399C4.75284 15.9698 4.31876 15.6142 4.05084 15.1418C3.86301 14.8106 3.79191 14.4097 3.70123 13.9563L3.60846 13.4914L5.07916 13.1965L5.17194 13.6614C5.2844 14.2237 5.31572 14.3313 5.35553 14.4016C5.43974 14.5501 5.57622 14.6626 5.73834 14.7161C5.81509 14.7413 5.92658 14.7502 6.50006 14.7502C7.07354 14.7502 7.18503 14.7413 7.26178 14.7161C7.4239 14.6626 7.56038 14.5501 7.64459 14.4016C7.68441 14.3313 7.71573 14.2237 7.82819 13.6614L7.92096 13.1965L9.39166 13.4914Z",
  p1018f000: "M5.74983 10.828V7.59363C5.74983 7.17942 6.08585 6.84363 6.50006 6.84363C6.91427 6.84363 7.24983 7.17942 7.24983 7.59363V10.828C7.24983 11.2422 6.91404 11.578 6.49983 11.578C6.08561 11.578 5.74983 11.2422 5.74983 10.828Z",
};

function AiActivationBtn({ visible }: { visible: boolean }) {
  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.15s ease",
        flexShrink: 0,
        width: 32,
        height: 32,
        borderRadius: 9999,
        background: "rgba(255,255,255,0.07)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      <div style={{ width: 14.25, height: 16.25, position: "relative" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none" viewBox="0 0 14.2501 16.2502">
          <path d={AI_ICON_PATHS.p1f556df2} fill="#E4E5E8" />
          <path d={AI_ICON_PATHS.p224f4100} fill="#E4E5E8" />
          <path d={AI_ICON_PATHS.p279ae380} fill="#E4E5E8" />
          <path d={AI_ICON_PATHS.p2cc52f00} fill="#E4E5E8" />
          <path d={AI_ICON_PATHS.p32d01c00} fill="#E4E5E8" />
          <path d={AI_ICON_PATHS.pece9a00} fill="#E4E5E8" />
          <path d={AI_ICON_PATHS.p1018f000} fill="#E4E5E8" />
        </svg>
      </div>
    </div>
  );
}
import svgPaths from "./svg-3s4cbpnsea";
import imgBrandProfilePicture from "./7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgScreenShot20210426At12332 from "./a75f87cd0c765380099c5a2b64d4e7679271a685.png";
import imgScreenShot20210426At10181 from "./615a243548fb73ab1a9461d9d4f22bf46c0155b6.png";
import imgUnsplashILip77SbmOe from "./207a39d6683d732ac345563f63ad45dc7f5ce781.png";
import imgEntrepreneurshipSaraKoonar11 from "./3da7f6a76d5565b679fda3614095b4d48f52eda9.png";
import imgBrittanyHennessyHeadshot11 from "./81811470531aee9890bc3e4b8333e7b279438ff1.png";
import imgPartnerProfilePicture from "./d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgPartnerProfilePicture1 from "./729da5cf901a6e9b97fd99c5282d673abeb842ad.png";
import imgPartnerProfilePicture2 from "./fea2faaf2df57be284179817f2310a0021001e52.png";
import imgPartnerProfilePicture3 from "./cc4dd3288eafeff7df0a921fd23cd4cdf15e0f14.png";
import imgPartnerProfilePicture4 from "./c7c6172795bdc6359fb450bbe257e9e8c18685c9.png";
import imgPartnerProfilePicture5 from "./8a241dbf6ffc16b01ffd5e8bc187a9431cdd40df.png";
import imgBrandProfilePicture1 from "./277f2dd94a9b9e2481a140355aa8f21ac39c719b.png";
import imgBrandProfilePicture2 from "./f93f23f7a1ae9a678838c0ef5a5e88e1e06811b0.png";
import imgBrandProfilePicture3 from "./9f4083ba509f2a3e13ca43a495ba645f275afb2a.png";
import imgImage6 from "./b51558c4d2174d3e4e4a99cdd735b86a9db68514.png";
import imgImage4 from "./a469fea11fe9364dc2b371fa90734c833b23d640.png";
import { imgScreenShot20210426At12331 } from "./svg-k1z0v";

function Frame25() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Sarabun:Regular',sans-serif] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="leading-[18px] relative shrink-0 text-[#e4e5e8] text-[14px]">Adidas</p>
      <p className="leading-[13px] relative shrink-0 text-[#a7a7a7] text-[10px]">Performance</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Left side">
      <div className="bg-[#18191d] content-stretch flex gap-[8px] h-[40px] items-center pl-[4px] pr-[16px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Account Name">
        <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Brand Avatar">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgBrandProfilePicture} />
          </div>
        </div>
        <Frame25 />
        <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="arrow-down">
            <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
                <path d={svgPaths.pc248880} fill="var(--fill-0, #E4E5E8)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconButtonContainer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Icon Button Container">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="Search">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.pb44c500} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="Message">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[14.049px] left-1/2 top-1/2 w-[16px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 14.0488">
                <path clipRule="evenodd" d={svgPaths.p25c3e930} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="Notification">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="task-manager">
            <div className="absolute inset-[5.73%_-0.52%_1.56%_-0.52%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1667 14.8333">
                <path clipRule="evenodd" d={svgPaths.p1adfb900} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="refer-a-friend">
            <div className="absolute inset-[6.25%_0_0_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
                <path clipRule="evenodd" d={svgPaths.p1f21e980} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="Nav-help">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p22921500} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0">
      <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="Icon Container">
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="arrow-down">
          <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
              <path d={svgPaths.pc248880} fill="var(--fill-0, #E4E5E8)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Statuses() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative rounded-[9999px] shrink-0" data-name="Statuses">
      <div className="bg-[#606672] content-stretch flex flex-col items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Partner avatar">
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[24px]">C</p>
        </div>
      </div>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="Right Side">
      <IconButtonContainer />
      <div className="bg-[#18191d] content-stretch flex gap-[8px] h-[40px] items-center pl-[16px] pr-[12px] relative rounded-[9999px] shrink-0" data-name="Spacious Status (finance widget)">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">$0.00</p>
        <Frame />
      </div>
      <Statuses />
    </div>
  );
}

function IconContainer({ onClick }: { onClick?: () => void }) {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px] cursor-pointer hover:bg-white/10 transition-colors"
      data-name="Icon container"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
    >
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="absolute inset-[9.38%_5.21%_9.37%_5.21%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9167 16.25">
            <g id="Vector">
              <path d={svgPaths.pffabc00} fill="var(--fill-0, #E4E5E8)" />
              <path d={svgPaths.p4403700} fill="var(--fill-0, #E4E5E8)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame107() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[8px] px-[20px] relative size-full">
          <div className="h-px relative shrink-0 w-[20px]" data-name="separator">
            <div className="absolute inset-[1px_0_0_0]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 1">
                  <line id="Line 2" stroke="var(--stroke-0, #A7A7A7)" x2="20" y1="0.5" y2="0.5" />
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
    <div className="bg-[#414a5f] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Engage-filled">
          <div className="absolute inset-[19.04%_0]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12.3833">
              <path d={svgPaths.p19d483c0} fill="var(--fill-0, #9AC0FF)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Discover-not filled">
          <div className="absolute inset-[3.32%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.6712 18.6713">
              <path clipRule="evenodd" d={svgPaths.p21235780} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[25.74%_24.54%_23.85%_24.35%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2227 10.0807">
              <path clipRule="evenodd" d={svgPaths.p18bc6780} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[45.83%_45.84%_45.83%_45.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66667 1.66667">
              <path d={svgPaths.p10207600} fill="var(--fill-0, #E4E5E8)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Optimize-not filled">
          <div className="absolute inset-[21.2%_32.95%_24.77%_32.32%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.94542 10.8075">
              <path clipRule="evenodd" d={svgPaths.p11b1f180} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
          <div className="absolute flex inset-[18.36%_2.28%_0.64%_18.67%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[hypot(2.27968cqw,97.8319cqh)] rotate-[-1.3deg] w-[hypot(97.7203cqw,-2.16809cqh)]">
              <div className="relative size-full" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4523 15.854">
                  <path d={svgPaths.p47b5cf0} fill="var(--fill-0, #E4E5E8)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[0.11%_19.93%_21.61%_3.35%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3449 15.6573">
              <path d={svgPaths.p30e5eb00} fill="var(--fill-0, #E4E5E8)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Vector() {
  return (
    <div className="absolute inset-[0_9.39%]" data-name="Vector">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.2449 20">
        <g id="Vector">
          <path clipRule="evenodd" d={svgPaths.p24e341c0} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p1358bdf0} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Compliance-not filled">
          <Vector />
        </div>
      </div>
    </div>
  );
}

function Vector1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[24px] left-1/2 overflow-clip top-1/2 w-[22.65px]" data-name="Vector">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.65 24">
        <g id="Layer_1-2">
          <path d={svgPaths.p35084b00} fill="var(--fill-0, #E4E5E8)" id="Vector" />
          <path d={svgPaths.p14aaad70} fill="var(--fill-0, #E4E5E8)" id="Vector_2" />
          <path d={svgPaths.p9a2eb00} fill="var(--fill-0, #E4E5E8)" id="Vector_3" />
          <path d={svgPaths.pe092080} fill="var(--fill-0, #E4E5E8)" id="Vector_4" />
          <path d={svgPaths.p3eecc100} fill="var(--fill-0, #E4E5E8)" id="Vector_5" />
          <path d={svgPaths.p360c5a80} fill="var(--fill-0, #E4E5E8)" id="Vector_6" />
          <path d={svgPaths.p199c6d80} fill="var(--fill-0, #E4E5E8)" id="Vector_7" />
          <path d={svgPaths.p1aaa8280} fill="var(--fill-0, #E4E5E8)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Insights-not filled">
          <Vector1 />
        </div>
      </div>
    </div>
  );
}

function Products() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Products">
      <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <IconContainer1 />
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
          <p className="font-['Sarabun:Bold',sans-serif] leading-[13px]">Engage</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <IconContainer2 />
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
          <p className="leading-[13px]">Discover</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <IconContainer3 />
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
          <p className="leading-[13px]">Optimize</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <IconContainer4 />
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
          <p className="leading-[13px]">Protect</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <IconContainer5 />
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
          <p className="leading-[13px]">Insights</p>
        </div>
      </div>
    </div>
  );
}

function Top({ onToggle }: { onToggle?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px relative" data-name="Top">
      <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <IconContainer onClick={onToggle} />
      </div>
      <Frame107 />
      <Products />
    </div>
  );
}

function Title1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[0] min-w-px not-italic relative whitespace-nowrap" data-name="Title">
      <div className="capitalize flex flex-col font-['Sarabun:Bold',sans-serif] justify-center relative shrink-0 text-[24px] text-white">
        <p className="leading-[33px]">Top Performing Partners</p>
      </div>
      <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center relative shrink-0 text-[#a7a7a7] text-[14px]">
        <p className="leading-[18px]">Your overall performance by partner for the last 3 months.</p>
      </div>
    </div>
  );
}

function DropdownIconContainer() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
        <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-down">
          <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
              <path d={svgPaths.pc248880} fill="var(--fill-0, #E4E5E8)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function DropdownIconContainer1() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
        <div className="relative shrink-0 size-[12px]" data-name="arrow-down">
          <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9998 7.19982">
              <path d={svgPaths.p2011d900} fill="var(--fill-0, #E4E5E8)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex gap-[10px] items-center pr-[20px] relative shrink-0">
      <div aria-hidden="true" className="absolute border-[#757575] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
          <p className="leading-[18px]">USD</p>
        </div>
        <DropdownIconContainer />
      </div>
      <div className="bg-[#2d3239] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
        <div aria-hidden="true" className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Share">
            <div className="absolute inset-[17.5%_9.37%_17.5%_9.38%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10.4">
                <path d={svgPaths.p2dd02f40} fill="var(--fill-0, #E4E5E8)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
          <p className="leading-[18px]">Share</p>
        </div>
        <DropdownIconContainer1 />
      </div>
    </div>
  );
}

function ButtonGroup() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pl-[10px] relative shrink-0" data-name="Button Group">
      <div className="bg-[#276fe5] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0 w-[73px]" data-name="Primary Button">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[14px] text-center text-white">
          <p className="leading-[18px]">Save</p>
        </div>
      </div>
      <div className="bg-[#2d3239] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Secondary Icon Button">
        <div aria-hidden="true" className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="triple-dots-horizontal">
            <div className="absolute inset-[37.5%_0.02%_37.5%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9962 4">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p22020400} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p299ac9c0} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p1ad8e380} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <ButtonGroup />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame26 />
      <Frame48 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Title">
      <Title1 />
      <Frame27 />
    </div>
  );
}

function TableLayoutHeading() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Table Layout Heading">
      <Title />
    </div>
  );
}

function SearchDate() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Search + Date">
      <div className="h-[40px] relative rounded-[8px] shrink-0" data-name="Date">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[10px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">Jan 01, 2026 - March 30, 2026</p>
          <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="VNext calendar icon">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Calendar">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p270c7100} fill="var(--fill-0, #E4E5E8)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#606672] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[18px] relative shrink-0 w-[21px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Bold',sans-serif] leading-[15px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+15</p>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[52px]">
      <Icon />
      <Text />
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Regular',sans-serif] leading-[15px] left-0 not-italic text-[#a7a7a7] text-[12px] top-0 whitespace-nowrap">vs last period</p>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame54 />
      <Text1 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Partners</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">255</p>
      <Frame53 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame55 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[18px] relative shrink-0 w-[21px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Bold',sans-serif] leading-[15px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+8%</p>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[52px]">
      <Icon1 />
      <Text2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Regular',sans-serif] leading-[15px] left-0 not-italic text-[#a7a7a7] text-[12px] top-0 whitespace-nowrap">vs last period</p>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame59 />
      <Text3 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Revenue</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">$19.2M</p>
      <Frame57 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame56 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[18px] relative shrink-0 w-[21px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Bold',sans-serif] leading-[15px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+5%</p>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[52px]">
      <Icon2 />
      <Text4 />
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Regular',sans-serif] leading-[15px] left-0 not-italic text-[#a7a7a7] text-[12px] top-0 whitespace-nowrap">vs last period</p>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame64 />
      <Text5 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Clicks</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">1.4M</p>
      <Frame63 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame62 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[18px] relative shrink-0 w-[21px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Bold',sans-serif] leading-[15px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+5%</p>
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[52px]">
      <Icon3 />
      <Text6 />
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Regular',sans-serif] leading-[15px] left-0 not-italic text-[#a7a7a7] text-[12px] top-0 whitespace-nowrap">vs last period</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame68 />
      <Text7 />
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Actions</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">1.2K</p>
      <Frame67 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame66 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[18px] relative shrink-0 w-[21px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Bold',sans-serif] leading-[15px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+15%</p>
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[52px]">
      <Icon4 />
      <Text8 />
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Regular',sans-serif] leading-[15px] left-0 not-italic text-[#a7a7a7] text-[12px] top-0 whitespace-nowrap">vs last period</p>
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame72 />
      <Text9 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">AOV</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">$112K</p>
      <Frame71 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame70 />
      </div>
    </div>
  );
}

function Frame86() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Frame61 />
      <Frame58 />
      <Frame60 />
      <Frame65 />
      <Frame69 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">Trend Over Time</p>
    </div>
  );
}

function DotContainer() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #56B5FF)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Clicks</p>
    </div>
  );
}

function DotContainer1() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #FF4EA6)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Actions</p>
    </div>
  );
}

function DotContainer2() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #ECB41A)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Revenue</p>
    </div>
  );
}

function Chart() {
  return (
    <div className="absolute inset-[0_0_51px_0]" data-name="Chart">
      <div className="absolute bg-[#25282f] inset-[6.27px_29.21%_7.69px_57.39%]" data-name="Weekend Grey" />
      <div className="absolute bottom-[0.73px] content-stretch flex gap-[8px] h-[12px] items-center justify-center left-[-2px] right-[-1px]" data-name="y axis + chart line">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">0</p>
        <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 518 1">
              <line id="Chart line" stroke="var(--stroke-0, #323742)" x2="518" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$0</p>
      </div>
      <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] h-[12px] items-center justify-center left-[-2px] right-[-1px] top-[calc(50%+5.27px)]" data-name="y axis + chart line">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">5K</p>
        <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 518 1">
              <line id="Chart line" stroke="var(--stroke-0, #323742)" x2="518" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$5K</p>
      </div>
      <div className="absolute content-stretch flex gap-[8px] h-[12px] items-center justify-center left-[-2px] right-[-1px] top-[0.27px]" data-name="y axis + chart line">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">10K</p>
        <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 518 1">
              <line id="Chart line" stroke="var(--stroke-0, #323742)" x2="518" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$10K</p>
      </div>
      <div className="absolute flex inset-[70.29%_41px_14.46%_40px] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Line">
            <div className="absolute inset-[-2.33%_-0.19%_-2.33%_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 515.404 45">
                <path d={svgPaths.p1015fa00} id="Line" stroke="var(--stroke-0, #ECB41A)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-[53.27%_41px_31.48%_40px]" data-name="Line">
        <div className="absolute inset-[-2.33%_-0.19%_-2.33%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 515.404 45">
            <path d={svgPaths.p1015fa00} id="Line" stroke="var(--stroke-0, #FF4EA6)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[17.73%_41px_55.32%_40px]" data-name="Line">
        <div className="absolute inset-[-1.32%_-0.19%_-1.32%_-0.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 515.719 77.9999">
            <path d={svgPaths.p39dab240} id="Line" stroke="var(--stroke-0, #56B5FF)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Line() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line">
      <div className="-translate-x-1/2 absolute bottom-[0.73px] content-stretch flex gap-[16px] items-start justify-center left-[calc(50%-2px)]" data-name="Legend Group">
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer />
          <Label />
        </div>
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer1 />
          <Label1 />
        </div>
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer2 />
          <Label2 />
        </div>
      </div>
      <Chart />
      <div className="[word-break:break-word] absolute bottom-[35px] content-stretch flex font-['Sarabun:Regular',sans-serif] h-[14px] items-center justify-between leading-[normal] left-[58px] not-italic right-[19px] text-[#e4e5e8] text-[11px] whitespace-nowrap" data-name="X-axis">
        <p className="flex-[1_0_0] min-w-px overflow-hidden relative text-ellipsis">Jan 01</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Mar</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Apr</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">May</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Jun</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Jul</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Aug</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Sep</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Oct</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Nov</p>
        <p className="flex-[1_0_0] min-w-px overflow-hidden relative text-center text-ellipsis">Mar 30</p>
      </div>
    </div>
  );
}

function Widget() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="bg-[#18191d] flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch"
      data-name="Widget"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
          <div className="flex items-center justify-between relative shrink-0 w-full">
            <p className="[word-break:break-word] capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">Trend Over Time</p>
            <AiActivationBtn visible={hovered} />
          </div>
          <Line />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-w-px not-italic relative text-[16px] text-white">{`Partner Efficiency `}</p>
    </div>
  );
}

function YAxis() {
  return (
    <div className="content-stretch flex flex-col h-full items-end justify-between px-[4px] relative shrink-0" data-name="yAxis">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a7a7a7] text-[11px] whitespace-nowrap">$200K</p>
      <div className="flex h-[41px] items-center justify-center relative shrink-0 w-[14px]">
        <div className="-rotate-90 flex-none">
          <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative text-[#a7a7a7] text-[11px] whitespace-nowrap">Revenue</p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a7a7a7] text-[11px] whitespace-nowrap">$0</p>
    </div>
  );
}

function XLines() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start justify-between pl-px pr-[8px] py-[6px]" data-name="xLines">
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 531 1">
            <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="531" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 531 1">
            <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="531" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 531 1">
            <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="531" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 531 1">
            <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="531" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 531 1">
            <line id="Line" stroke="var(--stroke-0, #595959)" x2="531" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function YLines() {
  return (
    <div className="absolute content-stretch flex inset-0 items-start justify-between pl-px pr-[8px] py-[6px]" data-name="yLines">
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #595959)" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #595959)" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #00001A)" strokeDasharray="2" strokeOpacity="0.15" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubbles() {
  return (
    <div className="absolute inset-[6px_9px_6px_0] overflow-clip" data-name="Bubbles">
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[30.1%] right-[68.1%] top-[calc(50%+8.97px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.50916 9.50916">
          <circle cx="4.75458" cy="4.75458" fill="var(--fill-0, #56B5FF)" id="bubble0" r="4.25458" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[87.34%] right-[5.34%] top-[calc(50%+8.97px)]" data-name="bubble1">
        <div className="absolute inset-[-7.71%_-10.28%_-12.85%_-10.28%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46.9011 46.9011">
            <g filter="url(#filter0_d_1_17918)" id="bubble1">
              <circle cx="23.4506" cy="22.4506" fill="var(--fill-0, #56B5FF)" r="19.4506" />
              <circle cx="23.4506" cy="22.4506" r="18.9506" stroke="var(--stroke-0, #56B5FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="46.9011" id="filter0_d_1_17918" width="46.9011" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_17918" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_17918" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[27.27%] right-[71.27%] top-[calc(50%+99.87px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.78022 7.78022">
          <circle cx="3.89011" cy="3.89011" fill="var(--fill-0, #56B5FF)" id="bubble2" r="3.39011" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[19.4%] right-[75.4%] top-[calc(50%-45.57px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.663 27.663">
          <circle cx="13.8315" cy="13.8315" fill="var(--fill-0, #56B5FF)" id="bubble3" r="13.3315" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[8.58%] right-[88.58%] top-[calc(50%-97.08px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1282 15.1282">
          <circle cx="7.5641" cy="7.5641" fill="var(--fill-0, #56B5FF)" id="bubble4" r="7.0641" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[61.87%] right-[31.87%] top-[calc(50%+24.12px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.282 33.282">
          <circle cx="16.641" cy="16.641" fill="var(--fill-0, #56B5FF)" id="bubble5" r="16.141" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[65.82%] right-[31.82%] top-[calc(50%+72.6px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.5348 12.5348">
          <circle cx="6.2674" cy="6.2674" fill="var(--fill-0, #56B5FF)" id="bubble6" r="5.7674" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[81.03%] right-[13.03%] top-[calc(50%-57.69px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.5531 31.5531">
          <circle cx="15.7766" cy="15.7766" fill="var(--fill-0, #56B5FF)" id="bubble7" r="15.2766" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[93.15%] right-[5.15%] top-[calc(50%-110.32px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.07692 9.07692">
          <circle cx="4.53846" cy="4.53846" fill="var(--fill-0, #56B5FF)" id="bubble8" r="4.03846" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[11.58%] right-[85.58%] top-[calc(50%+102.13px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1282 15.1282">
          <circle cx="7.5641" cy="7.5641" fill="var(--fill-0, #56B5FF)" id="bubble4" r="7.0641" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[72.62%] right-[20.62%] top-[calc(50%+81.69px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.8755 35.8755">
          <circle cx="17.9377" cy="17.9377" fill="var(--fill-0, #56B5FF)" id="bubble10" r="17.4377" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[23.9%] right-[75.29%] top-[calc(50%+33.5px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.34534 4.34534">
          <circle cx="2.17267" cy="2.17267" fill="var(--fill-0, #56B5FF)" id="bubble0" r="1.67267" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[52.7%] right-[43.7%] top-[calc(50%+33.5px)]" data-name="bubble1">
        <div className="absolute inset-[-15.69%_-20.92%_-26.15%_-20.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.1195 27.1195">
            <g filter="url(#filter0_d_1_17944)" id="bubble1">
              <circle cx="13.5597" cy="12.5597" fill="var(--fill-0, #56B5FF)" r="9.55974" />
              <circle cx="13.5597" cy="12.5597" r="9.05974" stroke="var(--stroke-0, #56B5FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="27.1195" id="filter0_d_1_17944" width="27.1195" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_17944" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_17944" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[22.42%] right-[76.92%] top-[calc(50%+79px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.47627 3.47627">
          <circle cx="1.73813" cy="1.73813" fill="var(--fill-0, #56B5FF)" id="bubble2" r="1.23813" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[18.49%] right-[78.89%] top-[calc(50%+5.5px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9051 13.9051">
          <circle cx="6.95254" cy="6.95254" fill="var(--fill-0, #56B5FF)" id="bubble3" r="6.45254" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[12.93%] right-[85.6%] top-[calc(50%-20px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8216 7.8216">
          <circle cx="3.9108" cy="3.9108" fill="var(--fill-0, #56B5FF)" id="bubble4" r="3.4108" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[39.77%] right-[56.96%] top-[calc(50%+41px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3813 17.3813">
          <circle cx="8.69067" cy="8.69067" fill="var(--fill-0, #56B5FF)" id="bubble5" r="8.19067" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[41.9%] right-[56.96%] top-[calc(50%+65.5px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.08347 6.08347">
          <circle cx="3.04173" cy="3.04173" fill="var(--fill-0, #56B5FF)" id="bubble6" r="2.54173" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[49.43%] right-[47.46%] top-[calc(50%-0.5px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5123 16.5123">
          <circle cx="8.25614" cy="8.25614" fill="var(--fill-0, #56B5FF)" id="bubble7" r="7.75614" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[55.65%] right-[43.54%] top-[calc(50%-27px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.34534 4.34534">
          <circle cx="2.17267" cy="2.17267" fill="var(--fill-0, #56B5FF)" id="bubble8" r="1.67267" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[14.57%] right-[84.12%] top-[calc(50%+80px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.95254 6.95254">
          <circle cx="3.47627" cy="3.47627" fill="var(--fill-0, #56B5FF)" id="bubble9" r="2.97627" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[45.34%] right-[51.39%] top-[calc(50%+70px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3813 17.3813">
          <circle cx="8.69067" cy="8.69067" fill="var(--fill-0, #56B5FF)" id="bubble10" r="8.19067" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[33.39%] right-[65.79%] top-[calc(50%-33.5px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.34534 4.34534">
          <circle cx="2.17267" cy="2.17267" fill="var(--fill-0, #56B5FF)" id="bubble0" r="1.67267" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[62.19%] right-[34.21%] top-[calc(50%-33.5px)]" data-name="bubble1">
        <div className="absolute inset-[-15.69%_-20.92%_-26.15%_-20.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.1195 27.1195">
            <g filter="url(#filter0_d_1_17944)" id="bubble1">
              <circle cx="13.5597" cy="12.5597" fill="var(--fill-0, #56B5FF)" r="9.55974" />
              <circle cx="13.5597" cy="12.5597" r="9.05974" stroke="var(--stroke-0, #56B5FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="27.1195" id="filter0_d_1_17944" width="27.1195" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_17944" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_17944" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[31.91%] right-[67.43%] top-[calc(50%+12px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.47627 3.47627">
          <circle cx="1.73813" cy="1.73813" fill="var(--fill-0, #56B5FF)" id="bubble2" r="1.23813" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[27.99%] right-[69.39%] top-[calc(50%-61.5px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9051 13.9051">
          <circle cx="6.95254" cy="6.95254" fill="var(--fill-0, #56B5FF)" id="bubble3" r="6.45254" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[22.42%] right-[76.1%] top-[calc(50%-87px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8216 7.8216">
          <circle cx="3.9108" cy="3.9108" fill="var(--fill-0, #56B5FF)" id="bubble4" r="3.4108" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[49.26%] right-[47.46%] top-[calc(50%-26px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3813 17.3813">
          <circle cx="8.69067" cy="8.69067" fill="var(--fill-0, #56B5FF)" id="bubble5" r="8.19067" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[51.39%] right-[47.46%] top-[calc(50%-1.5px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.08347 6.08347">
          <circle cx="3.04173" cy="3.04173" fill="var(--fill-0, #56B5FF)" id="bubble6" r="2.54173" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[58.92%] right-[37.97%] top-[calc(50%-67.5px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5123 16.5123">
          <circle cx="8.25614" cy="8.25614" fill="var(--fill-0, #56B5FF)" id="bubble7" r="7.75614" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[65.14%] right-[34.04%] top-[calc(50%-94px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.34534 4.34534">
          <circle cx="2.17267" cy="2.17267" fill="var(--fill-0, #56B5FF)" id="bubble8" r="1.67267" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[24.06%] right-[74.63%] top-[calc(50%+13px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.95254 6.95254">
          <circle cx="3.47627" cy="3.47627" fill="var(--fill-0, #56B5FF)" id="bubble9" r="2.97627" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[54.83%] right-[41.9%] top-[calc(50%+3px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3813 17.3813">
          <circle cx="8.69067" cy="8.69067" fill="var(--fill-0, #56B5FF)" id="bubble10" r="8.19067" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[14.57%] right-[84.62%] top-[calc(50%+23.5px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.34534 4.34534">
          <circle cx="2.17267" cy="2.17267" fill="var(--fill-0, #56B5FF)" id="bubble0" r="1.67267" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[43.37%] right-[53.03%] top-[calc(50%+23.5px)]" data-name="bubble1">
        <div className="absolute inset-[-15.69%_-20.92%_-26.15%_-20.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.1195 27.1195">
            <g filter="url(#filter0_d_1_17944)" id="bubble1">
              <circle cx="13.5597" cy="12.5597" fill="var(--fill-0, #56B5FF)" r="9.55974" />
              <circle cx="13.5597" cy="12.5597" r="9.05974" stroke="var(--stroke-0, #56B5FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="27.1195" id="filter0_d_1_17944" width="27.1195" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_17944" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_17944" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[13.09%] right-[86.25%] top-[calc(50%+69px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.47627 3.47627">
          <circle cx="1.73813" cy="1.73813" fill="var(--fill-0, #56B5FF)" id="bubble2" r="1.23813" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[9.17%] right-[88.22%] top-[calc(50%-4.5px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9051 13.9051">
          <circle cx="6.95254" cy="6.95254" fill="var(--fill-0, #56B5FF)" id="bubble3" r="6.45254" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[3.6%] right-[94.93%] top-[calc(50%-30px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8216 7.8216">
          <circle cx="3.9108" cy="3.9108" fill="var(--fill-0, #56B5FF)" id="bubble4" r="3.4108" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[30.44%] right-[66.28%] top-[calc(50%+31px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3813 17.3813">
          <circle cx="8.69067" cy="8.69067" fill="var(--fill-0, #56B5FF)" id="bubble5" r="8.19067" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[32.57%] right-[66.28%] top-[calc(50%+55.5px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.08347 6.08347">
          <circle cx="3.04173" cy="3.04173" fill="var(--fill-0, #56B5FF)" id="bubble6" r="2.54173" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[40.1%] right-[56.79%] top-[calc(50%-10.5px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5123 16.5123">
          <circle cx="8.25614" cy="8.25614" fill="var(--fill-0, #56B5FF)" id="bubble7" r="7.75614" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[46.32%] right-[52.86%] top-[calc(50%-37px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.34534 4.34534">
          <circle cx="2.17267" cy="2.17267" fill="var(--fill-0, #56B5FF)" id="bubble8" r="1.67267" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[5.24%] right-[93.45%] top-[calc(50%+70px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.95254 6.95254">
          <circle cx="3.47627" cy="3.47627" fill="var(--fill-0, #56B5FF)" id="bubble9" r="2.97627" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[36.01%] right-[60.72%] top-[calc(50%+60px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3813 17.3813">
          <circle cx="8.69067" cy="8.69067" fill="var(--fill-0, #56B5FF)" id="bubble10" r="8.19067" stroke="var(--stroke-0, #56B5FF)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[11.11111068725586/11.11111068725586] left-[37.98%] right-[59.98%] top-[calc(50%-136.47px)]" data-name="bubble11">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.8059 10.8059">
          <circle cx="5.40293" cy="5.40293" fill="var(--fill-0, #8979FF)" fillOpacity="0.6" id="bubble11" opacity="0.8" r="4.90293" stroke="var(--stroke-0, #8979FF)" />
        </svg>
      </div>
    </div>
  );
}

function GraphiGrid() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Graphi&Grid">
      <XLines />
      <YLines />
      <Bubbles />
    </div>
  );
}

function MainChart() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center mb-[-2px] min-h-px relative w-full" data-name="MainChart">
      <YAxis />
      <GraphiGrid />
    </div>
  );
}

function XLabelBox() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="xLabelBox">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a7a7a7] text-[11px] text-center whitespace-nowrap">0</p>
    </div>
  );
}

function XLabelBox1() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox2() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox3() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox4() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="xLabelBox">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a7a7a7] text-[11px] text-center whitespace-nowrap">Actions</p>
    </div>
  );
}

function XLabelBox6() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox7() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox8() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox9() {
  return <div className="h-[14px] relative shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="xLabelBox">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#a7a7a7] text-[11px] text-center whitespace-nowrap">80K</p>
    </div>
  );
}

function XAxis() {
  return (
    <div className="relative shrink-0 w-full" data-name="xAxis">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-between pb-[8px] pl-[21px] relative size-full">
          <XLabelBox />
          <XLabelBox1 />
          <XLabelBox2 />
          <XLabelBox3 />
          <XLabelBox4 />
          <XLabelBox5 />
          <XLabelBox6 />
          <XLabelBox7 />
          <XLabelBox8 />
          <XLabelBox9 />
          <XLabelBox10 />
        </div>
      </div>
    </div>
  );
}

function ChartAxis() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full" data-name="Chart&Axis">
      <MainChart />
      <XAxis />
    </div>
  );
}

function DotContainer3() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #56B5FF)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Partner</p>
    </div>
  );
}

function ScatterChart() {
  return (
    <div className="bg-[#18191d] h-[323px] relative shrink-0 w-full" data-name="ScatterChart">
      <div className="content-stretch flex flex-col items-start p-[8px] relative size-full">
        <ChartAxis />
        <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="Legend">
          <DotContainer3 />
          <Label3 />
        </div>
      </div>
    </div>
  );
}

function Widget1() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="bg-[#18191d] flex-[1_0_0] h-[402px] min-w-px relative rounded-[8px]"
      data-name="Widget"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
          <div className="flex items-center justify-between relative shrink-0 w-full">
            <p className="[word-break:break-word] capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-w-px not-italic relative text-[16px] text-white">{`Partner Efficiency `}</p>
            <AiActivationBtn visible={hovered} />
          </div>
          <ScatterChart />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#18191d] content-stretch flex flex-[1_0_0] h-[402px] items-start min-w-px relative">
      <Widget1 />
    </div>
  );
}

function Frame103() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Widget />
      <Frame40 />
    </div>
  );
}

function Title4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">Partners</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Partner</p>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Mask Group">
      <div className="col-1 h-[32px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.842px_0px] mask-size-[30.915px_32px] ml-[-0.84px] mt-0 relative rounded-[8px] row-1 w-[32.151px]" style={{ maskImage: `url('${imgScreenShot20210426At12331}')` }} data-name="Screen Shot 2021-04-26 at 12.33 1">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[8px] size-full" src={imgScreenShot20210426At12332} />
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <MaskGroup />
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group />
        </div>
      </div>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Screen Shot 2021-04-26 at 10.18 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
              <img alt="" className="absolute h-[102.53%] left-[-1.94%] max-w-none top-[-1.08%] w-[103.02%]" src={imgScreenShot20210426At10181} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 h-[32px] ml-0 mt-0 relative rounded-[8px] row-1 w-[32.151px]" data-name="unsplash:ILip77SbmOE">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
          <img alt="" className="absolute h-[150%] left-0 max-w-none top-0 w-full" src={imgUnsplashILip77SbmOe} />
        </div>
      </div>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group1 />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 ml-0 mt-0 relative rounded-[8px] row-1 size-[32px]" data-name="Entrepreneurship-Sara-Koonar-1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgEntrepreneurshipSaraKoonar11} />
      </div>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group2 />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <div className="col-1 h-[32px] ml-0 mt-0 relative rounded-[8px] row-1 w-[32.151px]" data-name="Brittany+Hennessy+headshot+(1) 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgBrittanyHennessyHeadshot11} />
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Group4 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group3 />
        </div>
      </div>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture1} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell8() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture3} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture4} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="bg-[#25282f] content-stretch flex flex-col items-start relative shrink-0 w-[75px]" data-name="Column">
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative rounded-tl-[8px] shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none rounded-tl-[8px]" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label4 />
          </div>
        </div>
      </div>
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

function Label5() {
  return <div className="content-stretch flex gap-[4px] h-[16px] items-center relative shrink-0 w-[75px]" data-name="Label" />;
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col h-[626px] items-start relative shrink-0 w-[81px]" data-name="Column">
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label5 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex h-[50px] items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 1</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 20</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 30</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 40</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
      <div className="bg-[#18191d] content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
          <p className="leading-[normal]">Partner 50</p>
        </div>
      </div>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Platform</p>
    </div>
  );
}

function LogoInstagram() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame108() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame108 />
    </div>
  );
}

function PropertyUrl() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram1() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest1() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame109() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram1 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest1 />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame109 />
    </div>
  );
}

function PropertyUrl1() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram2() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest2() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame110() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram2 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest2 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame110 />
    </div>
  );
}

function PropertyUrl2() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram3() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest3() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame111() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram3 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest3 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame111 />
    </div>
  );
}

function PropertyUrl3() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram4() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest4() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame112() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram4 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest4 />
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame112 />
    </div>
  );
}

function PropertyUrl4() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram5() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest5() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame113() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram5 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest5 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame113 />
    </div>
  );
}

function PropertyUrl5() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram6() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest6() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame114() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram6 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest6 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame114 />
    </div>
  );
}

function PropertyUrl6() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram7() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest7() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame115() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram7 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest7 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame115 />
    </div>
  );
}

function PropertyUrl7() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram8() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest8() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame116() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram8 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest8 />
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame116 />
    </div>
  );
}

function PropertyUrl8() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram9() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest9() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame117() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram9 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest9 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame117 />
    </div>
  );
}

function PropertyUrl9() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function LogoInstagram10() {
  return (
    <div className="-translate-x-1/2 absolute aspect-[10.666666984558105/10.666666984558105] bottom-[18.75%] left-1/2 overflow-clip top-[18.75%]" data-name="logo/instagram">
      <div className="absolute inset-[0_-0.16%_0_0.18%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998">
          <path d={svgPaths.p712fb80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329">
          <path d={svgPaths.p183f6a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568">
          <path d={svgPaths.pf30b600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest10() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g clipPath="url(#clip0_1_17578)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_17578">
            <rect fill="white" height="9" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame118() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.31deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
          <LogoInstagram10 />
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
          <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5.33333">
              <path clipRule="evenodd" d={svgPaths.pb839b80} fill="var(--fill-0, white)" fillRule="evenodd" id="XMLID_823_ Copy" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
          <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
          <Pinterest10 />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[12px] items-start justify-center min-w-px relative" data-name="Container">
      <Frame118 />
    </div>
  );
}

function PropertyUrl10() {
  return (
    <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Property URL">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-y-[8px] items-center p-[16px] relative size-full">
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[98px]" data-name="Column">
      <div aria-hidden="true" className="absolute border-[#323742] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] px-[16px] py-[24px] relative size-full">
            <Label6 />
          </div>
        </div>
      </div>
      <PropertyUrl />
      <PropertyUrl1 />
      <PropertyUrl2 />
      <PropertyUrl3 />
      <PropertyUrl4 />
      <PropertyUrl5 />
      <PropertyUrl6 />
      <PropertyUrl7 />
      <PropertyUrl8 />
      <PropertyUrl9 />
      <PropertyUrl10 />
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Posts</p>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Column">
      <div aria-hidden="true" className="absolute border-[#323742] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label7 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">33</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">10</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">29</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">1</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">1</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">21</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">14</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">16</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">14</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">10</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">490K</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Clicks</p>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Column">
      <div aria-hidden="true" className="absolute border-[#323742] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label8 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">3.47M</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">719.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">558.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">488.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">653.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">408.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">360.1K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">337.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">359.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">109.1K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">490K</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Actions</p>
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Column">
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label9 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">78.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">13.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">16.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">16.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">14.0K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">11.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">10.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">9.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">9.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">5.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">11.4%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Action Cost</p>
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Column">
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label10 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$27.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$5.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$3.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$5.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$3.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$2.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$2.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$2.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$3.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">39</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Total Cost</p>
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Column">
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label11 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$39.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$7.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$6.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$6.4K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$7.0K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$5.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">60</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label12() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] text-right whitespace-nowrap">Revenue</p>
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Column">
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label12 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$155.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$110.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$110.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$19.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$19.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$18.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$18.1K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$17.0K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$15.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$14.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$13.8K</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Table">
      <Column />
      <Column1 />
      <Column2 />
      <Column3 />
      <Column4 />
      <Column5 />
      <Column6 />
      <Column7 />
      <Column8 />
    </div>
  );
}

function DataTable() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Data Table">
      <Table />
    </div>
  );
}

function Pages() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="Pages">
      <div className="bg-[#121212] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Pagination arrow">
        <div aria-hidden="true" className="absolute border-0 border-[#595959] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="(DEPRECATE) arrow-back">
            <div className="absolute flex inset-[0_18.75%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
                <div className="relative size-full" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.25">
                    <path clipRule="evenodd" d={svgPaths.p38ca8000} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Mulish:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[normal]">Page 1</p>
      </div>
      <div className="bg-[#121212] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Pagination arrow">
        <div aria-hidden="true" className="absolute border-0 border-[#595959] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="(DEPRECATE) arrow-next">
            <div className="absolute flex inset-[0_18.75%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                <div className="relative size-full" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.25">
                    <path clipRule="evenodd" d={svgPaths.p38ca8000} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Widget2() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="bg-[#18191d] relative rounded-[8px] shrink-0 w-full"
      data-name="Widget"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
          <div className="flex items-center justify-between relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">Partners</p>
            <AiActivationBtn visible={hovered} />
          </div>
          <DataTable />
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Pagination">
            <div className="[word-break:break-word] flex flex-col font-['Mulish:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
              <p className="leading-[normal]">Displaying 1 - 10 of 255</p>
            </div>
            <Pages />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function PartnerEngagement() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Partner Engagement">
      <Widget2 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[42.234px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:SemiBold',sans-serif] leading-[18px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+23.1%</p>
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Icon5 />
      <Text10 />
    </div>
  );
}

function Text11() {
  return <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text" />;
}

function Frame76() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame77 />
      <Text11 />
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">30</p>
      <Frame76 />
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Campaigns</p>
      <Frame75 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[18px] relative shrink-0 w-[42.234px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:Bold',sans-serif] leading-[15px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+12.5%</p>
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Icon6 />
      <Text12 />
    </div>
  );
}

function Text13() {
  return <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text" />;
}

function Frame79() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame80 />
      <Text13 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[85px] items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Posts</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">201</p>
      <Frame79 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Frame74 />
      <Frame78 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame99 />
      </div>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Frame52 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame73 />
    </div>
  );
}

function Frame101() {
  return (
    <div className="bg-[#18191d] content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame49 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[18px] relative shrink-0 w-[42.234px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:SemiBold',sans-serif] leading-[18px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+23.1%</p>
    </div>
  );
}

function Frame87() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Icon7 />
      <Text14 />
    </div>
  );
}

function Text15() {
  return <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text" />;
}

function Frame85() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame87 />
      <Text15 />
    </div>
  );
}

function Frame84() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">92K</p>
      <Frame85 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Views</p>
      <Frame84 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1caa1e00} id="Vector" stroke="var(--stroke-0, #FF574D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p8fd7300} id="Vector_2" stroke="var(--stroke-0, #FF574D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[18px] relative shrink-0 w-[32.234px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:SemiBold',sans-serif] leading-[18px] left-0 not-italic text-[#ff574d] text-[12px] top-0 whitespace-nowrap">-2.3%</p>
    </div>
  );
}

function Frame90() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <Icon8 />
      <Text16 />
    </div>
  );
}

function Text17() {
  return <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text" />;
}

function Frame89() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame90 />
      <Text17 />
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[85px] items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Likes</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">5,7K</p>
      <Frame89 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[18px] relative shrink-0 w-[35.516px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:SemiBold',sans-serif] leading-[18px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+8.2%</p>
    </div>
  );
}

function Frame93() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Icon9 />
      <Text18 />
    </div>
  );
}

function Text19() {
  return <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text" />;
}

function Frame92() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame93 />
      <Text19 />
    </div>
  );
}

function Frame91() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Comments</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">103</p>
      <Frame92 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="var(--stroke-0, #32D74B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[18px] relative shrink-0 w-[35.516px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Sarabun:SemiBold',sans-serif] leading-[18px] left-0 not-italic text-[#32d74b] text-[12px] top-0 whitespace-nowrap">+8.2%</p>
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <Icon10 />
      <Text20 />
    </div>
  );
}

function Text21() {
  return <div className="h-[18px] relative shrink-0 w-[68.844px]" data-name="Text" />;
}

function Frame95() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <Frame96 />
      <Text21 />
    </div>
  );
}

function Frame94() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] w-full">Reach</p>
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[33px] not-italic relative shrink-0 text-[#e4e5e8] text-[26px] w-full">$3.40</p>
      <Frame95 />
    </div>
  );
}

function Frame100() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Frame83 />
      <Frame88 />
      <Frame91 />
      <Frame94 />
    </div>
  );
}

function Frame82() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame100 />
      </div>
    </div>
  );
}

function Frame81() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Frame82 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame81 />
    </div>
  );
}

function Frame104() {
  return (
    <div className="bg-[#18191d] content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame50 />
    </div>
  );
}

function Frame105() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[15px] items-start min-w-px relative">
      <Frame101 />
      <Frame104 />
    </div>
  );
}

function Title5() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">Engagement Trend</p>
    </div>
  );
}

function DotContainer4() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #56B5FF)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Views</p>
    </div>
  );
}

function DotContainer5() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #FF4EA6)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Reach</p>
    </div>
  );
}

function DotContainer6() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #ECB41A)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[12px] whitespace-nowrap">Action Earnings</p>
    </div>
  );
}

function Chart1() {
  return (
    <div className="absolute inset-[0_0_51px_0]" data-name="Chart">
      <div className="absolute bg-[#25282f] inset-[6.27px_29.21%_7.69px_57.39%]" data-name="Weekend Grey" />
      <div className="absolute bottom-[0.73px] content-stretch flex gap-[8px] h-[12px] items-center justify-center left-0 right-px" data-name="y axis + chart line">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">0</p>
        <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 657 1">
              <line id="Chart line" stroke="var(--stroke-0, #323742)" x2="657" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$0</p>
      </div>
      <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] h-[12px] items-center justify-center left-0 right-px top-[calc(50%+5.77px)]" data-name="y axis + chart line">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">5K</p>
        <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 657 1">
              <line id="Chart line" stroke="var(--stroke-0, #323742)" x2="657" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$5K</p>
      </div>
      <div className="absolute content-stretch flex gap-[8px] h-[12px] items-center justify-center left-0 right-px top-[0.27px]" data-name="y axis + chart line">
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">10K</p>
        <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 657 1">
              <line id="Chart line" stroke="var(--stroke-0, #323742)" x2="657" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$10K</p>
      </div>
      <div className="absolute flex inset-[70.29%_41px_14.46%_40px] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Line">
            <div className="absolute inset-[-5.08%_-0.15%_-5.08%_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 658.145 21.6702">
                <path d={svgPaths.p36366cd8} id="Line" stroke="var(--stroke-0, #ECB41A)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-[53.27%_41px_31.48%_40px]" data-name="Line">
        <div className="absolute inset-[-5.08%_-0.15%_-5.08%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 658.145 21.6702">
            <path d={svgPaths.p36366cd8} id="Line" stroke="var(--stroke-0, #FF4EA6)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[17.73%_41px_55.32%_40px]" data-name="Line">
        <div className="absolute inset-[-2.88%_-0.15%_-2.88%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 658.345 36.7659">
            <path d={svgPaths.p23e27440} id="Line" stroke="var(--stroke-0, #56B5FF)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Line1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line">
      <div className="-translate-x-1/2 absolute bottom-[0.73px] content-stretch flex gap-[16px] items-start justify-center left-[calc(50%-2.5px)]" data-name="Legend Group">
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer4 />
          <Label13 />
        </div>
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer5 />
          <Label14 />
        </div>
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer6 />
          <Label15 />
        </div>
      </div>
      <Chart1 />
      <div className="[word-break:break-word] absolute bottom-[35px] content-stretch flex font-['Sarabun:Regular',sans-serif] h-[14px] items-center justify-between leading-[normal] left-[40px] not-italic right-px text-[#e4e5e8] text-[11px] whitespace-nowrap" data-name="X-axis">
        <p className="flex-[1_0_0] min-w-px overflow-hidden relative text-ellipsis">Sep 01</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Mar</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Apr</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">May</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Jun</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Jul</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Aug</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Sep</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Oct</p>
        <p className="flex-[1_0_0] min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Nov</p>
        <p className="flex-[1_0_0] min-w-px overflow-hidden relative text-center text-ellipsis">Feb 28</p>
      </div>
    </div>
  );
}

function Widget3() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="bg-[#18191d] h-[249px] relative rounded-[8px] shrink-0 w-[770px]"
      data-name="Widget"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <div className="flex items-center justify-between relative shrink-0 w-full">
          <p className="[word-break:break-word] capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">Engagement Trend</p>
          <AiActivationBtn visible={hovered} />
        </div>
        <Line1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame106() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Frame105 />
      <Widget3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis w-full whitespace-nowrap">IGN (127635)</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame1 />
    </div>
  );
}

function Price() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Price">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">{`Earn up to `}</p>
    </div>
  );
}

function DotContainer7() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container" />
      </svg>
    </div>
  );
}

function Label16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">10%</p>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <Price />
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
        <DotContainer7 />
        <Label16 />
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame41 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame2 />
      <Frame29 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[198px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[198px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-white inset-0" />
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[41.67%] left-0 max-w-none top-[29.17%] w-full" src={imgBrandProfilePicture1} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame3 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame19 />
    </div>
  );
}

function Logo() {
  return (
    <div className="absolute inset-[27.5%_12.5%_28.65%_12.5%]" data-name="logo">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 148.5 86.8154">
        <g id="logo">
          <path d={svgPaths.p8f8d680} fill="var(--fill-0, #FFF200)" id="Vector" />
          <path d={svgPaths.p25108a00} fill="var(--fill-0, #1D252C)" id="Vector_2" />
          <path d={svgPaths.p26c7440} fill="var(--fill-0, #1D252C)" id="Vector_3" />
          <path d={svgPaths.p31fd9d00} fill="var(--fill-0, #1D252C)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis w-full whitespace-nowrap">Best Buy (127635)</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame6 />
    </div>
  );
}

function Price1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Price">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">{`Earn up to `}</p>
    </div>
  );
}

function DotContainer8() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container" />
      </svg>
    </div>
  );
}

function Label17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">10%</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <Price1 />
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
        <DotContainer8 />
        <Label17 />
      </div>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame42 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame5 />
      <Frame31 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[198px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[198px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
            <Logo />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame4 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame20 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis w-full whitespace-nowrap">Forbes (127635)</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame9 />
    </div>
  );
}

function Price2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Price">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">{`Earn up to `}</p>
    </div>
  );
}

function DotContainer9() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container" />
      </svg>
    </div>
  );
}

function Label18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">10%</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <Price2 />
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
        <DotContainer9 />
        <Label18 />
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame43 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame8 />
      <Frame33 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[198px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[198px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-white inset-0" />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgBrandProfilePicture2} />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame7 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame21 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis w-full whitespace-nowrap">Tripadvisor (127635)</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame12 />
    </div>
  );
}

function Price3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Price">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">{`Earn up to `}</p>
    </div>
  );
}

function DotContainer10() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container" />
      </svg>
    </div>
  );
}

function Label19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">10%</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <Price3 />
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
        <DotContainer10 />
        <Label19 />
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame44 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame11 />
      <Frame35 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[198px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[198px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-white inset-0" />
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[18.6%] left-[6.25%] max-w-none top-[40.7%] w-[87.5%]" src={imgBrandProfilePicture3} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame10 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame22 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis w-full whitespace-nowrap">Kayak (127635)</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame15 />
    </div>
  );
}

function Price4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Price">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">{`Earn up to `}</p>
    </div>
  );
}

function DotContainer11() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container" />
      </svg>
    </div>
  );
}

function Label20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">10%</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <Price4 />
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
        <DotContainer11 />
        <Label20 />
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame45 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame14 />
      <Frame37 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[198px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[198px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
            <div className="-translate-y-1/2 absolute aspect-[225/225] left-0 right-0 top-1/2" data-name="image 6">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame13 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame23 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis w-full whitespace-nowrap">Walmart (127635)</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame18 />
    </div>
  );
}

function Price5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Price">
      <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">{`Earn up to `}</p>
    </div>
  );
}

function DotContainer12() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container" />
      </svg>
    </div>
  );
}

function Label21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">10%</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <Price5 />
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
        <DotContainer12 />
        <Label21 />
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame46 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame17 />
      <Frame39 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[198px]">
      <div className="bg-white relative rounded-[8px] shrink-0 size-[198px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Brand Profile Picture">
            <div className="absolute inset-[-5%_-5.62%_-5%_-4.38%]" data-name="image 4">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <Frame16 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame24 />
    </div>
  );
}

function Frame98() {
  return (
    <div className="content-stretch flex gap-[30px] items-start relative shrink-0">
      <Frame28 />
      <Frame30 />
      <Frame32 />
      <Frame34 />
      <Frame36 />
      <Frame38 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#e4e5e8] text-[16px] whitespace-nowrap">Recommended Brands To Join</p>
      <Frame98 />
    </div>
  );
}

function Frame97() {
  return (
    <div className="bg-[#121212] relative rounded-[8px] shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-y-[16px] items-center px-[20px] py-[16px] relative size-full">
          <Frame47 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#595959] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame97 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <Frame86 />
      <Frame103 />
      <PartnerEngagement />
      <Frame106 />
      <Frame102 />
    </div>
  );
}

function SkeletonBlock({ width = "100%", height = 16, radius = 6, style = {} }: {
  width?: string | number; height?: number; radius?: number; style?: React.CSSProperties;
}) {
  return (
    <div style={{
      width, height, borderRadius: radius, flexShrink: 0,
      background: "linear-gradient(90deg, #2a2d35 25%, #32363f 50%, #2a2d35 75%)",
      backgroundSize: "200% 100%",
      animation: "skeletonShimmer 1.5s infinite linear",
      ...style,
    }} />
  );
}

function Frame51Skeleton() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
      <style>{`@keyframes skeletonShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
      {/* KPI cards row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
        {[1,2,3,4,5].map(i => (
          <div key={i} style={{ background: "#252830", borderRadius: 8, padding: 16, border: "1px solid #323742", display: "flex", flexDirection: "column", gap: 10 }}>
            <SkeletonBlock width="60%" height={13} radius={4} />
            <SkeletonBlock width="80%" height={28} radius={4} />
            <SkeletonBlock width="100%" height={13} radius={4} />
          </div>
        ))}
      </div>
      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ background: "#252830", borderRadius: 8, padding: 20, border: "1px solid #323742" }}>
          <SkeletonBlock width={140} height={18} radius={4} style={{ marginBottom: 16 }} />
          <SkeletonBlock width="100%" height={200} radius={8} />
        </div>
        <div style={{ background: "#252830", borderRadius: 8, padding: 20, border: "1px solid #323742" }}>
          <SkeletonBlock width={160} height={18} radius={4} style={{ marginBottom: 16 }} />
          <SkeletonBlock width="100%" height={200} radius={8} />
        </div>
      </div>
      {/* Partner table */}
      <div style={{ background: "#252830", borderRadius: 8, border: "1px solid #323742", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #323742" }}>
          <SkeletonBlock width={100} height={18} radius={4} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr", padding: "12px 20px", borderBottom: "1px solid #323742", gap: 8 }}>
          {[80,60,60,60,60,60,60,60].map((w,i) => <SkeletonBlock key={i} width={w} height={13} radius={4} />)}
        </div>
        {[1,2,3,4,5,6,7,8,9,10].map(row => (
          <div key={row} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr", padding: "14px 20px", borderBottom: "1px solid #2a2d35", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <SkeletonBlock width={32} height={32} radius={9999} />
              <SkeletonBlock width={80} height={13} radius={4} />
            </div>
            {[1,2,3,4,5,6,7].map(c => <SkeletonBlock key={c} width={50} height={13} radius={4} />)}
          </div>
        ))}
        <div style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <SkeletonBlock width={140} height={13} radius={4} />
          <div style={{ display: "flex", gap: 8 }}>
            <SkeletonBlock width={32} height={32} radius={9999} />
            <SkeletonBlock width={80} height={32} radius={8} />
            <SkeletonBlock width={32} height={32} radius={9999} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame51WithSkeleton() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(t);
  }, []);
  return ready ? <Frame51 /> : <Frame51Skeleton />;
}

function Page() {
  return (
    <div className="bg-[#18191d] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-tl-[15px] shrink-0 w-[1328px]" data-name="Page">
      <TableLayoutHeading />
      <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Filter Group">
        <SearchDate />
        <div className="bg-[#2d3239] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
          <div aria-hidden="true" className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
            <p className="leading-[18px]">Program</p>
          </div>
        </div>
        <div className="bg-[#2d3239] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
          <div aria-hidden="true" className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
            <p className="leading-[18px]">Partner</p>
          </div>
        </div>
      </div>
      <Frame51WithSkeleton />
    </div>
  );
}

function Header() {
  return (
    <div className="h-[58px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[16px] relative size-full">
          <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
            <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Minimize">
                <div className="absolute inset-[6.25%_0]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 14">
                    <g id="Vector">
                      <path d={svgPaths.pd06c680} fill="var(--fill-0, #E4E5E8)" />
                      <path clipRule="evenodd" d={svgPaths.p15b34280} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconBody() {
  return (
    <div className="relative shrink-0 w-full" data-name="Icon body">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Data Table - Outline">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p2d032280} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Line - Outline">
            <div className="absolute inset-[10.55%_0.56%_10.55%_3.28%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.386 12.6234">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p3c8a9000} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p38d2da80} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Area - Outline">
            <div className="absolute inset-[1.55%_0_0_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15.7527">
                <path clipRule="evenodd" d={svgPaths.p14ae9c00} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Treemap - Outline">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p2ce028c0} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Vertical bar - Outline">
            <div className="absolute inset-[0_0_-1.11%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.1778">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p155b0380} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p14920300} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p17859a00} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Vertical Stack - Outline">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p2c5e0bf0} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p392cec00} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p14920300} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p24ff7d00} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3e4e1200} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p26086300} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Horizontal Bar - Outline">
            <div className="absolute inset-[0.56%_-0.56%_-0.56%_-0.56%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1778 16">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p2bef4410} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p271ee480} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p2e622840} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Horizontal Stack - Outline">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p24240500} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3204dc40} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p1ccb1500} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.pe194780} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.pa911500} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p2fef500} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Funnel - Outline">
            <div className="absolute inset-[0_3.43%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9012 16">
                <path clipRule="evenodd" d={svgPaths.p28607100} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Donut - Outline">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p14a3c680} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Goal - Outline">
            <div className="absolute inset-[20%_0.83%_30%_0.83%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7335 8.00008">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p29dc8300} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p15531180} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Number - Outline">
            <div className="absolute inset-[16.36%_5.67%_16.36%_-1.23%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.2892 10.7632">
                <path clipRule="evenodd" d={svgPaths.p25d27580} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Text - Outline">
            <div className="absolute inset-[7.5%_7.32%_5%_7.32%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6585 14.0003">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p1a3dbc00} fill="var(--fill-0, #E4E5E8)" fillRule="evenodd" />
                  <path d={svgPaths.p19501680} fill="var(--fill-0, #E4E5E8)" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VNextSidebar() {
  return (
    <div className="absolute bg-[#25282f] content-stretch flex flex-col gap-px h-[1482px] items-start left-0 top-0 w-[48px]" data-name="VNext Sidebar">
      <Header />
      <IconBody />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="relative self-stretch shrink-0 w-[48px]" data-name="Sidebar">
      <VNextSidebar />
    </div>
  );
}

function Frame119() {
  return (
    <div className="absolute content-stretch flex items-start left-[64px] top-[64px]">
      <Page />
      <Sidebar />
    </div>
  );
}

function AskImpactBubble() {
  return (
    <div className="absolute left-[1385px] size-[48px] top-[1467px]" data-name="ask impact bubble 7">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="ask impact bubble 7">
          <rect fill="var(--fill-0, black)" fillOpacity="0.01" height="47" rx="23.5" width="47" x="0.5" y="0.5" />
          <rect height="47" rx="23.5" stroke="url(#paint0_linear_1_17282)" width="47" x="0.5" y="0.5" />
          <circle cx="24" cy="24" fill="url(#paint1_linear_1_17282)" id="Ellipse 1534" r="20" />
          <g id="Mask group">
            <mask height="40" id="mask0_1_17282" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="40" x="4" y="4">
              <circle cx="24" cy="24" fill="url(#paint2_linear_1_17282)" id="Ellipse 1535" r="20" />
            </mask>
            <g mask="url(#mask0_1_17282)">
              <circle cx="55.502" cy="37.5027" fill="url(#paint3_linear_1_17282)" id="Ellipse 117" opacity="0.8" r="34" transform="rotate(143.919 55.502 37.5027)" />
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p11228e00} fill="var(--fill-0, white)" fillRule="evenodd" />
                <path d={svgPaths.p197ff100} fill="var(--fill-0, white)" />
                <path clipRule="evenodd" d={svgPaths.p18c76180} fill="var(--fill-0, white)" fillRule="evenodd" />
                <path d={svgPaths.p3209580} fill="var(--fill-0, white)" />
                <path d={svgPaths.pd2a7100} fill="var(--fill-0, white)" />
              </g>
            </g>
          </g>
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_17282" x1="0" x2="48" y1="24" y2="24">
            <stop offset="0.2" stopColor="#625DF5" />
            <stop offset="1" stopColor="#06D1A3" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_17282" x1="4" x2="44" y1="24" y2="24">
            <stop offset="0.2" stopColor="#625DF5" />
            <stop offset="1" stopColor="#06D1A3" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_17282" x1="4" x2="44" y1="24" y2="24">
            <stop offset="0.2" stopColor="#625DF5" />
            <stop offset="1" stopColor="#06D1A3" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_17282" x1="45.502" x2="33.002" y1="47.0027" y2="59.5027">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function DlAi() {
  const [sideNavOpen, setSideNavOpen] = useState(true);
  const navWidth = sideNavOpen ? 64 : 0;
  const contentLeft = sideNavOpen ? 64 : 0;

  return (
    <div className="bg-white relative size-full" data-name="DL AI">
      <div className="absolute bg-[#323742] h-[1981px] left-0 top-0 w-[1440px]" data-name="Nav Collapsed">
        <div className="absolute bg-[#323742] content-stretch flex h-[64px] items-center justify-between left-0 px-[16px] right-0 top-0" data-name="VNext Desktop Top Nav">
          <LeftSide />
          <RightSide />
        </div>
        <div
          className="absolute bg-[#323742] bottom-[6px] content-stretch flex flex-col items-start left-0 top-[64px] overflow-hidden"
          data-name="VNext Side Nav"
          style={{ width: navWidth, transition: "width 0.25s ease" }}
        >
          <div className="bg-[#323742] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip relative" data-name="Side Nav / Products">
            <Top onToggle={() => setSideNavOpen((v) => !v)} />
          </div>
        </div>
      </div>
      <div
        className="absolute content-stretch flex items-start top-[64px]"
        style={{ left: contentLeft, transition: "left 0.25s ease" }}
      >
        <Page />
        <Sidebar />
      </div>
      <AskImpactBubble />
    </div>
  );
}

// ── Skeleton-only variant (never transitions to real data) ─────────────────

function PageSkeleton() {
  return (
    <div className="bg-[#18191d] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-tl-[15px] shrink-0 w-[1328px]" data-name="Page">
      <TableLayoutHeading />
      <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Filter Group">
        <SearchDate />
        <div className="bg-[#2d3239] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
          <div aria-hidden="true" className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
            <p className="leading-[18px]">Program</p>
          </div>
        </div>
        <div className="bg-[#2d3239] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
          <div aria-hidden="true" className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
            <p className="leading-[18px]">Partner</p>
          </div>
        </div>
      </div>
      <Frame51Skeleton />
    </div>
  );
}

function Frame119Skeleton() {
  return (
    <div className="absolute content-stretch flex items-start left-[64px] top-[64px]">
      <PageSkeleton />
      <Sidebar />
    </div>
  );
}

export function DlAiSkeleton() {
  return (
    <div className="bg-white relative size-full" data-name="DL AI – Skeleton">
      <div className="absolute bg-[#323742] h-[1981px] left-0 top-0 w-[1440px]" data-name="Nav Collapsed">
        <div className="absolute bg-[#323742] content-stretch flex h-[64px] items-center justify-between left-0 px-[16px] right-0 top-0" data-name="VNext Desktop Top Nav">
          <LeftSide />
          <RightSide />
        </div>
        <div className="absolute bg-[#323742] bottom-[6px] content-stretch flex flex-col items-start left-0 top-[64px]" data-name="VNext Side Nav">
          <div className="bg-[#323742] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip relative" data-name="Side Nav / Products">
            <Top />
          </div>
        </div>
      </div>
      <Frame119Skeleton />
    </div>
  );
}