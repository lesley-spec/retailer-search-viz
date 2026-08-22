import { useState } from "react";
import imgImage1 from "./d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgImage10 from "./8a241dbf6ffc16b01ffd5e8bc187a9431cdd40df.png";
import imgImage12 from "./c7c6172795bdc6359fb450bbe257e9e8c18685c9.png";
import imgImage13 from "./cc4dd3288eafeff7df0a921fd23cd4cdf15e0f14.png";
import imgImage14 from "./fea2faaf2df57be284179817f2310a0021001e52.png";
import imgImage15 from "./729da5cf901a6e9b97fd99c5282d673abeb842ad.png";
import imgBrandAdidas from "./7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import svgPaths from "./svg-d69w2ztdhh";
import imgScreenShot20210426At12332 from "./a75f87cd0c765380099c5a2b64d4e7679271a685.png";
import imgScreenShot20210426At10181 from "./615a243548fb73ab1a9461d9d4f22bf46c0155b6.png";
import imgUnsplashILip77SbmOe from "./207a39d6683d732ac345563f63ad45dc7f5ce781.png";
import imgEntrepreneurshipSaraKoonar11 from "./3da7f6a76d5565b679fda3614095b4d48f52eda9.png";
import imgBrittanyHennessyHeadshot11 from "./81811470531aee9890bc3e4b8333e7b279438ff1.png";
import imgBrandProfilePicture from "./277f2dd94a9b9e2481a140355aa8f21ac39c719b.png";
import imgBrandProfilePicture1 from "./f93f23f7a1ae9a678838c0ef5a5e88e1e06811b0.png";
import imgBrandProfilePicture2 from "./9f4083ba509f2a3e13ca43a495ba645f275afb2a.png";
import imgImage6 from "./b51558c4d2174d3e4e4a99cdd735b86a9db68514.png";
import imgImage4 from "./a469fea11fe9364dc2b371fa90734c833b23d640.png";
import { imgScreenShot20210426At12331 } from "./svg-zay2s";
type PartnerProfilePictureProps = {
  className?: string;
  image?: "1" | "10" | "12" | "13" | "14" | "15";
};

function PartnerProfilePicture({ className, image = "1" }: PartnerProfilePictureProps) {
  return (
    <div className={className || "relative size-[80px]"}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={image === "15" ? imgImage15 : image === "14" ? imgImage14 : image === "13" ? imgImage13 : image === "12" ? imgImage12 : image === "10" ? imgImage10 : imgImage1} />
    </div>
  );
}
type BrandProfilePictureProps = {
  className?: string;
  brand?: "Adidas";
};

function BrandProfilePicture({ className, brand = "Adidas" }: BrandProfilePictureProps) {
  return (
    <div className={className || "relative size-[80px]"}>
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgBrandAdidas} />
    </div>
  );
}

function Frame25() {
  return (
    <div className="flex flex-row items-center self-stretch">
      <div className="[word-break:break-word] content-stretch flex flex-col h-full items-start not-italic relative shrink-0 w-[92px] whitespace-nowrap">
        <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] relative shrink-0 text-[#e4e5e8] text-[14px]">Adidas</p>
        <p className="font-['Sarabun:Regular',sans-serif] leading-[13px] relative shrink-0 text-[#a7a7a7] text-[10px]">Performance</p>
      </div>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Right side">
      <div className="bg-white relative rounded-[9999px] shrink-0 size-[32px]" data-name="Brand Avatar">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <BrandProfilePicture className="flex-[1_0_0] h-full min-w-px relative" />
          </div>
        </div>
      </div>
      <Frame25 />
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Left side">
      <div className="bg-[#18191d] h-[40px] max-w-[289px] min-w-[178px] relative rounded-[9999px] shrink-0 w-[178px]" data-name="Account Name">
        <div className="flex flex-row items-center justify-center max-w-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-between max-w-[inherit] min-w-[inherit] pl-[4px] pr-[16px] py-[4px] relative size-full">
            <RightSide />
            <div className="relative shrink-0 size-[10px]" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="arrow-down">
                  <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="5.99985" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985" width="9.99985">
                      <path d={svgPaths.pc248880} fill="#E4E5E8" id="Vector" />
                    </svg>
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

function IconButtonContainer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Icon Button Container">
      <div className="bg-[rgba(255,255,255,0)] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Search">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path clipRule="evenodd" d={svgPaths.pb44c500} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Message">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[14.049px] left-1/2 top-1/2 w-[16px]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="14.0488" preserveAspectRatio="none" viewBox="0 0 16 14.0488" width="16">
                      <path clipRule="evenodd" d={svgPaths.p25c3e930} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Notification">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="task-manager">
                  <div className="absolute inset-[5.73%_-0.52%_1.56%_-0.52%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="14.8333" preserveAspectRatio="none" viewBox="0 0 16.1667 14.8333" width="16.1667">
                      <path clipRule="evenodd" d={svgPaths.p1adfb900} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="refer-a-friend">
                  <div className="absolute inset-[6.25%_0_0_0]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 16 15" width="16">
                      <path clipRule="evenodd" d={svgPaths.p1f21e980} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Nav-help">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path clipRule="evenodd" d={svgPaths.p22921500} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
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

function Frame() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0">
      <div className="relative shrink-0 size-[10px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="arrow-down">
            <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="5.99985" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985" width="9.99985">
                <path d={svgPaths.pc248880} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Statuses() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative rounded-[9999px] shrink-0" data-name="Statuses">
      <div className="bg-[rgba(0,0,0,0.7)] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Partner avatar">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[24px]">C</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RightSide1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="Right Side">
      <IconButtonContainer />
      <div className="bg-[#18191d] h-[40px] relative rounded-[9999px] shrink-0" data-name="Spacious Status (finance widget)">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[12px] relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">$0.00</p>
            <Frame />
          </div>
        </div>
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
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="absolute inset-[9.38%_5.21%_9.37%_5.21%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16.25" preserveAspectRatio="none" viewBox="0 0 17.9167 16.25" width="17.9167">
            <g id="Vector">
              <path d={svgPaths.p3c856200} fill="#E4E5E8" />
              <path d={svgPaths.p37ac9c80} fill="#E4E5E8" />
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
          <div className="h-px opacity-20 relative shrink-0 w-[20px]" data-name="separator">
            <div className="absolute inset-[1px_0_0_0]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 20 1" width="20">
                  <line id="Line 2" stroke="#A7A7A7" x2="20" y1="0.5" y2="0.5" />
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
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Engage-filled">
            <div className="absolute inset-[19.04%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="12.3833" preserveAspectRatio="none" viewBox="0 0 20 12.3833" width="20">
                <path d={svgPaths.p19d483c0} fill="#9AC0FF" id="Vector" />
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
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Discover-not filled">
            <div className="absolute inset-[3.32%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="18.6713" preserveAspectRatio="none" viewBox="0 0 18.6712 18.6713" width="18.6712">
                <path clipRule="evenodd" d={svgPaths.p21235780} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[25.74%_24.54%_23.85%_24.35%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="10.0807" preserveAspectRatio="none" viewBox="0 0 10.2227 10.0807" width="10.2227">
                <path clipRule="evenodd" d={svgPaths.p18bc6780} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[45.83%_45.84%_45.83%_45.83%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="1.66667" preserveAspectRatio="none" viewBox="0 0 1.66667 1.66667" width="1.66667">
                <path d={svgPaths.p10207600} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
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
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Optimize-not filled">
            <div className="absolute inset-[21.2%_32.95%_24.77%_32.32%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="10.8075" preserveAspectRatio="none" viewBox="0 0 6.94542 10.8075" width="6.94542">
                <path clipRule="evenodd" d={svgPaths.p11b1f180} fill="#E4E5E8" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
            <div className="absolute flex inset-[18.36%_2.28%_0.64%_18.67%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[hypot(2.27968cqw,97.8319cqh)] rotate-[-1.3deg] w-[hypot(97.7203cqw,-2.16809cqh)]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" height="15.854" preserveAspectRatio="none" viewBox="0 0 15.4523 15.854" width="15.4523">
                    <path d={svgPaths.p47b5cf0} fill="#E4E5E8" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="absolute inset-[0.11%_19.93%_21.61%_3.35%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="15.6573" preserveAspectRatio="none" viewBox="0 0 15.3449 15.6573" width="15.3449">
                <path d={svgPaths.p30e5eb00} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Vector() {
  return (
    <div className="absolute inset-[0_9.39%]" data-name="Vector">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 16.2449 20" width="16.2449">
        <g id="Vector">
          <path clipRule="evenodd" d={svgPaths.p24e341c0} fill="#E4E5E8" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p1358bdf0} fill="#E4E5E8" fillRule="evenodd" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Compliance-not filled">
            <Vector />
          </div>
        </div>
      </div>
    </div>
  );
}

function Vector1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[24px] left-1/2 overflow-clip top-1/2 w-[22.65px]" data-name="Vector">
      <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 22.65 24" width="22.65">
        <g id="Layer_1-2">
          <path d={svgPaths.p35084b00} fill="#E4E5E8" id="Vector" />
          <path d={svgPaths.p14aaad70} fill="#E4E5E8" id="Vector_2" />
          <path d={svgPaths.p9a2eb00} fill="#E4E5E8" id="Vector_3" />
          <path d={svgPaths.pe092080} fill="#E4E5E8" id="Vector_4" />
          <path d={svgPaths.p3eecc100} fill="#E4E5E8" id="Vector_5" />
          <path d={svgPaths.p360c5a80} fill="#E4E5E8" id="Vector_6" />
          <path d={svgPaths.p199c6d80} fill="#E4E5E8" id="Vector_7" />
          <path d={svgPaths.p1aaa8280} fill="#E4E5E8" id="Vector_8" />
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
            <Vector1 />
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
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="font-['Sarabun:Bold',sans-serif] leading-[13px]">Engage</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer2 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Discover</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer3 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Optimize</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer4 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Protect</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer5 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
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
      <Frame107 />
      <Products />
    </div>
  );
}

function IconText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px]">
        <p className="leading-[18px]">Performances</p>
      </div>
    </div>
  );
}

function ArrowContainer() {
  return (
    <div className="absolute content-stretch flex items-end left-[16px] pt-px top-[11px]" data-name="Arrow container">
      <div className="relative shrink-0 size-[10px]" data-name="Icon">
        <div className="content-stretch flex items-start relative size-full">
          <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-right">
            <div className="absolute inset-[0_20%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="9.99985" preserveAspectRatio="none" viewBox="0 0 5.99985 9.99985" width="5.99985">
                <path d={svgPaths.p404bc00} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconText1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px]">
        <p className="leading-[18px]">Compliance</p>
      </div>
    </div>
  );
}

function ArrowContainer1() {
  return (
    <div className="absolute content-stretch flex items-end left-[16px] pt-px top-[11px]" data-name="Arrow container">
      <div className="relative shrink-0 size-[10px]" data-name="Icon">
        <div className="content-stretch flex items-start relative size-full">
          <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-right">
            <div className="absolute inset-[0_20%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="9.99985" preserveAspectRatio="none" viewBox="0 0 5.99985 9.99985" width="5.99985">
                <path d={svgPaths.p404bc00} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconText2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px]">
        <p className="leading-[18px]">Data Lab</p>
      </div>
    </div>
  );
}

function IconText3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px]">
        <p className="leading-[18px]">Saved</p>
      </div>
    </div>
  );
}

function IconText4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px]">
        <p className="leading-[18px]">Scheduled</p>
      </div>
    </div>
  );
}

function IconText5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Icon + Text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px]">
        <p className="leading-[18px]">More Reports</p>
      </div>
    </div>
  );
}

function Secondary() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-name="secondary">
      <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
              <p className="leading-[20px]">Reports</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Performances">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
                <IconText />
                <ArrowContainer />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Compliance">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
                <IconText1 />
                <ArrowContainer1 />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#25282f] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
            <IconText2 />
          </div>
        </div>
      </div>
      <div className="bg-[#25282f] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
            <IconText3 />
          </div>
        </div>
      </div>
      <div className="bg-[#25282f] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
            <IconText4 />
          </div>
        </div>
      </div>
      <div className="bg-[#25282f] h-[32px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Secondary">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[32px] pr-[8px] py-[2px] relative size-full">
            <IconText5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="bg-[#25282f] h-full relative rounded-tl-[16px] shrink-0 w-[252px]" data-name="Items">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center p-[12px] relative size-full">
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Dashboard</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Partners</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Campaign Manager</p>
                </div>
              </div>
            </div>
          </div>
          <Secondary />
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Transactions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Content</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Contracts</p>
                </div>
              </div>
            </div>
          </div>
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
      style={{
        width: visible ? 252 : 0,
        transition: "width 0.25s ease",
        opacity: visible ? 1 : 0,
      }}
    >
      <Items />
    </div>
  );
}

function Title1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[0] min-w-px not-italic relative whitespace-nowrap" data-name="Title">
      <div className="capitalize flex flex-col font-['Sarabun:Bold',sans-serif] justify-center relative shrink-0 text-[24px] text-white">
        <p className="leading-[33px]">Performance by Partner</p>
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
      <div className="relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
        <div className="content-stretch flex items-start relative size-full">
          <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-down">
            <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="5.99985" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985" width="9.99985">
                <path d={svgPaths.pc248880} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DropdownIconContainer1() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Dropdown icon container">
      <div className="relative shrink-0 size-[10px]" data-name="VNext dropdown icon">
        <div className="content-stretch flex items-start relative size-full">
          <div className="relative shrink-0 size-[12px]" data-name="arrow-down">
            <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="7.19982" preserveAspectRatio="none" viewBox="0 0 11.9998 7.19982" width="11.9998">
                <path d={svgPaths.p2011d900} fill="#E4E5E8" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex gap-[10px] items-center pr-[20px] relative shrink-0">
      <div aria-hidden className="absolute border-[#757575] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-[rgba(255,255,255,0)] h-[40px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
              <p className="leading-[18px]">USD</p>
            </div>
            <DropdownIconContainer />
          </div>
        </div>
      </div>
      <div className="bg-[#2d3239] h-[40px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0 size-[16px]" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Share">
                  <div className="absolute inset-[17.5%_9.37%_17.5%_9.38%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="10.4" preserveAspectRatio="none" viewBox="0 0 13 10.4" width="13">
                      <path d={svgPaths.p2dd02f40} fill="#E4E5E8" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
              <p className="leading-[18px]">Share</p>
            </div>
            <DropdownIconContainer1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function ButtonGroup() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pl-[10px] relative shrink-0" data-name="Button Group">
      <div className="bg-[#276fe5] h-[40px] min-w-[65px] relative rounded-[9999px] shrink-0 w-[73px]" data-name="Primary Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[14px] text-center text-white">
              <p className="leading-[18px]">Save</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#2d3239] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Secondary Icon Button">
        <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0 size-[16px]" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="triple-dots-horizontal">
                  <div className="absolute inset-[37.5%_0.02%_37.5%_0]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="4" preserveAspectRatio="none" viewBox="0 0 15.9962 4" width="15.9962">
                      <g id="Vector">
                        <path clipRule="evenodd" d={svgPaths.p22020400} fill="#E4E5E8" fillRule="evenodd" />
                        <path clipRule="evenodd" d={svgPaths.p299ac9c0} fill="#E4E5E8" fillRule="evenodd" />
                        <path clipRule="evenodd" d={svgPaths.p1ad8e380} fill="#E4E5E8" fillRule="evenodd" />
                      </g>
                    </svg>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">Jan 01, 2026 - March 30, 2026</p>
            <div className="relative shrink-0 size-[16px]" data-name="VNext calendar icon">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Calendar">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path d={svgPaths.p270c7100} fill="#E4E5E8" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#606672] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame55 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame56 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame62 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Frame66 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#56B5FF" id="Color" r="3" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#FF4EA6" id="Color" r="3" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#ECB41A" id="Color" r="3" />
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
    <div className="absolute inset-[0_-0.5px_51px_0]" data-name="Chart">
      <div className="absolute bg-[#25282f] inset-[6.27px_29.21%_7.69px_57.39%]" data-name="Weekend Grey" />
      <div className="absolute bottom-[0.73px] h-[12px] left-[-2px] right-[-1px]" data-name="y axis + chart line">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">0</p>
            <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 418 1" width="418">
                  <line id="Chart line" stroke="#323742" x2="418" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$0</p>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute h-[12px] left-[-2px] right-[-1px] top-[calc(50%+5.27px)]" data-name="y axis + chart line">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">5K</p>
            <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 418 1" width="418">
                  <line id="Chart line" stroke="#323742" x2="418" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$5K</p>
          </div>
        </div>
      </div>
      <div className="absolute h-[12px] left-[-2px] right-[-1px] top-[0.27px]" data-name="y axis + chart line">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">10K</p>
            <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 418 1" width="418">
                  <line id="Chart line" stroke="#323742" x2="418" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$10K</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[70.29%_41px_14.46%_40px] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Line">
            <div className="absolute inset-[-2.33%_-0.24%_-2.33%_-0.12%]">
              <svg className="block size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 415.482 45" width="415.482">
                <path d={svgPaths.p2cd18300} id="Line" stroke="#ECB41A" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-[53.27%_41px_31.48%_40px]" data-name="Line">
        <div className="absolute inset-[-2.33%_-0.24%_-2.33%_-0.12%]">
          <svg className="block size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 415.482 45" width="415.482">
            <path d={svgPaths.p2cd18300} id="Line" stroke="#FF4EA6" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[17.73%_41px_55.32%_40px]" data-name="Line">
        <div className="absolute inset-[-1.32%_-0.24%_-1.32%_-0.19%]">
          <svg className="block size-full" fill="none" height="77.9999" preserveAspectRatio="none" viewBox="0 0 415.789 77.9999" width="415.789">
            <path d={svgPaths.p7ef3440} id="Line" stroke="#56B5FF" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Line() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line">
      <div className="-translate-x-1/2 absolute bottom-[0.73px] left-[calc(50%-2.75px)]" data-name="Legend Group">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex gap-[16px] items-start justify-center relative size-full">
            <div className="relative shrink-0" data-name="Legend">
              <div className="content-stretch flex gap-[4px] items-start relative size-full">
                <DotContainer />
                <Label />
              </div>
            </div>
            <div className="relative shrink-0" data-name="Legend">
              <div className="content-stretch flex gap-[4px] items-start relative size-full">
                <DotContainer1 />
                <Label1 />
              </div>
            </div>
            <div className="relative shrink-0" data-name="Legend">
              <div className="content-stretch flex gap-[4px] items-start relative size-full">
                <DotContainer2 />
                <Label2 />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Chart />
      <div className="absolute bottom-[35px] h-[14px] left-[58px] right-[18.5px]" data-name="X-axis">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="[word-break:break-word] content-stretch flex font-['Sarabun:Regular',sans-serif] items-center justify-between leading-[normal] not-italic relative size-full text-[#e4e5e8] text-[11px] whitespace-nowrap">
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
      </div>
    </div>
  );
}

function Widget() {
  return (
    <div className="bg-[#18191d] flex-[1_0_0] min-w-px relative rounded-[8px] self-stretch" data-name="Widget">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
          <Title2 />
          <Line />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
    <div className="absolute content-stretch flex flex-col inset-[0_-0.5px_0_0] items-start justify-between pl-px pr-[8px] py-[6px]" data-name="xLines">
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 431 1" width="431">
            <line id="Line" stroke="#595959" strokeDasharray="2" x2="431" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 431 1" width="431">
            <line id="Line" stroke="#595959" strokeDasharray="2" x2="431" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 431 1" width="431">
            <line id="Line" stroke="#595959" strokeDasharray="2" x2="431" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 431 1" width="431">
            <line id="Line" stroke="#595959" strokeDasharray="2" x2="431" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 431 1" width="431">
            <line id="Line" stroke="#595959" x2="431" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function YLines() {
  return (
    <div className="absolute content-stretch flex inset-[0_-0.5px_0_0] items-start justify-between pl-px pr-[8px] py-[6px]" data-name="yLines">
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 259 1" width="259">
                <line id="Line" stroke="#595959" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 259 1" width="259">
                <line id="Line" stroke="#595959" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 259 1" width="259">
                <line id="Line" stroke="#595959" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 259 1" width="259">
                <line id="Line" stroke="#595959" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 259 1" width="259">
                <line id="Line" stroke="#00001A" strokeDasharray="2" strokeOpacity="0.15" x2="259" y1="0.5" y2="0.5" />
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
    <div className="absolute inset-[6px_8.5px_6px_0] overflow-clip" data-name="Bubbles">
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[30.1%] right-[68.1%] top-[calc(50%+8.97px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" height="7.71836" preserveAspectRatio="none" viewBox="0 0 7.71836 7.71836" width="7.71836">
          <circle cx="3.85918" cy="3.85918" fill="#56B5FF" id="bubble0" r="3.35918" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[87.34%] right-[5.34%] top-[calc(50%+8.97px)]" data-name="bubble1">
        <div className="absolute inset-[-9.5%_-12.67%_-15.84%_-12.67%]">
          <svg className="block size-full" fill="none" height="39.5751" preserveAspectRatio="none" viewBox="0 0 39.5751 39.5751" width="39.5751">
            <g filter="url(#filter0_d_0_4029)" id="bubble1">
              <circle cx="19.7875" cy="18.7875" fill="#56B5FF" r="15.7875" />
              <circle cx="19.7875" cy="18.7875" r="15.2875" stroke="#56B5FF" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="39.5751" id="filter0_d_0_4029" width="39.5751" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_0_4029" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_0_4029" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[27.27%] right-[71.27%] top-[calc(50%+99.87px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.31502" preserveAspectRatio="none" viewBox="0 0 6.31502 6.31502" width="6.31502">
          <circle cx="3.15751" cy="3.15751" fill="#56B5FF" id="bubble2" r="2.65751" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[19.4%] right-[75.4%] top-[calc(50%-45.57px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" height="22.4534" preserveAspectRatio="none" viewBox="0 0 22.4534 22.4534" width="22.4534">
          <circle cx="11.2267" cy="11.2267" fill="#56B5FF" id="bubble3" r="10.7267" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[8.58%] right-[88.58%] top-[calc(50%-97.08px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" height="12.2792" preserveAspectRatio="none" viewBox="0 0 12.2792 12.2792" width="12.2792">
          <circle cx="6.1396" cy="6.1396" fill="#56B5FF" id="bubble4" r="5.6396" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[61.87%] right-[31.87%] top-[calc(50%+24.12px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.0142" preserveAspectRatio="none" viewBox="0 0 27.0142 27.0142" width="27.0142">
          <circle cx="13.5071" cy="13.5071" fill="#56B5FF" id="bubble5" r="13.0071" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[65.82%] right-[31.82%] top-[calc(50%+72.6px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" height="10.1742" preserveAspectRatio="none" viewBox="0 0 10.1742 10.1742" width="10.1742">
          <circle cx="5.0871" cy="5.0871" fill="#56B5FF" id="bubble6" r="4.5871" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[81.03%] right-[13.03%] top-[calc(50%-57.69px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" height="25.6109" preserveAspectRatio="none" viewBox="0 0 25.6109 25.6109" width="25.6109">
          <circle cx="12.8055" cy="12.8055" fill="#56B5FF" id="bubble7" r="12.3055" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[93.15%] right-[5.15%] top-[calc(50%-110.32px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" height="7.36752" preserveAspectRatio="none" viewBox="0 0 7.36752 7.36752" width="7.36752">
          <circle cx="3.68376" cy="3.68376" fill="#56B5FF" id="bubble8" r="3.18376" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[11.58%] right-[85.58%] top-[calc(50%+102.13px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" height="12.2792" preserveAspectRatio="none" viewBox="0 0 12.2792 12.2792" width="12.2792">
          <circle cx="6.1396" cy="6.1396" fill="#56B5FF" id="bubble4" r="5.6396" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[72.62%] right-[20.62%] top-[calc(50%+81.69px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" height="29.1193" preserveAspectRatio="none" viewBox="0 0 29.1193 29.1193" width="29.1193">
          <circle cx="14.5596" cy="14.5596" fill="#56B5FF" id="bubble10" r="14.0596" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[23.9%] right-[75.29%] top-[calc(50%+33.5px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.52701" preserveAspectRatio="none" viewBox="0 0 3.52701 3.52701" width="3.52701">
          <circle cx="1.7635" cy="1.7635" fill="#56B5FF" id="bubble0" r="1.2635" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[52.7%] right-[43.7%] top-[calc(50%+33.5px)]" data-name="bubble1">
        <div className="absolute inset-[-19.33%_-25.78%_-32.22%_-25.78%]">
          <svg className="block size-full" fill="none" height="23.5188" preserveAspectRatio="none" viewBox="0 0 23.5188 23.5188" width="23.5188">
            <g filter="url(#filter0_d_0_3962)" id="bubble1">
              <circle cx="11.7594" cy="10.7594" fill="#56B5FF" r="7.75941" />
              <circle cx="11.7594" cy="10.7594" r="7.25941" stroke="#56B5FF" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="23.5188" id="filter0_d_0_3962" width="23.5188" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_0_3962" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_0_3962" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[22.42%] right-[76.92%] top-[calc(50%+79px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.8216" preserveAspectRatio="none" viewBox="0 0 2.8216 2.8216" width="2.8216">
          <circle cx="1.4108" cy="1.4108" fill="#56B5FF" id="bubble2" r="0.910802" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[18.49%] right-[78.89%] top-[calc(50%+5.5px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" height="11.2864" preserveAspectRatio="none" viewBox="0 0 11.2864 11.2864" width="11.2864">
          <circle cx="5.64321" cy="5.64321" fill="#56B5FF" id="bubble3" r="5.14321" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[12.93%] right-[85.6%] top-[calc(50%-20px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.34861" preserveAspectRatio="none" viewBox="0 0 6.34861 6.34861" width="6.34861">
          <path d={svgPaths.p338a3e00} fill="#56B5FF" id="bubble4" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[39.77%] right-[56.96%] top-[calc(50%+41px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.108" preserveAspectRatio="none" viewBox="0 0 14.108 14.108" width="14.108">
          <circle cx="7.05401" cy="7.05401" fill="#56B5FF" id="bubble5" r="6.55401" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[41.9%] right-[56.96%] top-[calc(50%+65.5px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.93781" preserveAspectRatio="none" viewBox="0 0 4.93781 4.93781" width="4.93781">
          <circle cx="2.4689" cy="2.4689" fill="#56B5FF" id="bubble6" r="1.9689" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[49.43%] right-[47.46%] top-[calc(50%-0.5px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" height="13.4026" preserveAspectRatio="none" viewBox="0 0 13.4026 13.4026" width="13.4026">
          <circle cx="6.70131" cy="6.70131" fill="#56B5FF" id="bubble7" r="6.20131" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[55.65%] right-[43.54%] top-[calc(50%-27px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.52701" preserveAspectRatio="none" viewBox="0 0 3.52701 3.52701" width="3.52701">
          <circle cx="1.7635" cy="1.7635" fill="#56B5FF" id="bubble8" r="1.2635" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[14.57%] right-[84.12%] top-[calc(50%+80px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" height="5.64321" preserveAspectRatio="none" viewBox="0 0 5.64321 5.64321" width="5.64321">
          <circle cx="2.8216" cy="2.8216" fill="#56B5FF" id="bubble9" r="2.3216" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[45.34%] right-[51.39%] top-[calc(50%+70px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.108" preserveAspectRatio="none" viewBox="0 0 14.108 14.108" width="14.108">
          <circle cx="7.05401" cy="7.05401" fill="#56B5FF" id="bubble10" r="6.55401" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[33.39%] right-[65.79%] top-[calc(50%-33.5px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.52701" preserveAspectRatio="none" viewBox="0 0 3.52701 3.52701" width="3.52701">
          <circle cx="1.7635" cy="1.7635" fill="#56B5FF" id="bubble0" r="1.2635" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[62.19%] right-[34.21%] top-[calc(50%-33.5px)]" data-name="bubble1">
        <div className="absolute inset-[-19.33%_-25.78%_-32.22%_-25.78%]">
          <svg className="block size-full" fill="none" height="23.5188" preserveAspectRatio="none" viewBox="0 0 23.5188 23.5188" width="23.5188">
            <g filter="url(#filter0_d_0_3962)" id="bubble1">
              <circle cx="11.7594" cy="10.7594" fill="#56B5FF" r="7.75941" />
              <circle cx="11.7594" cy="10.7594" r="7.25941" stroke="#56B5FF" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="23.5188" id="filter0_d_0_3962" width="23.5188" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_0_3962" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_0_3962" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[31.91%] right-[67.43%] top-[calc(50%+12px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.8216" preserveAspectRatio="none" viewBox="0 0 2.8216 2.8216" width="2.8216">
          <circle cx="1.4108" cy="1.4108" fill="#56B5FF" id="bubble2" r="0.910802" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[27.99%] right-[69.39%] top-[calc(50%-61.5px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" height="11.2864" preserveAspectRatio="none" viewBox="0 0 11.2864 11.2864" width="11.2864">
          <circle cx="5.64321" cy="5.64321" fill="#56B5FF" id="bubble3" r="5.14321" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[22.42%] right-[76.1%] top-[calc(50%-87px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.34861" preserveAspectRatio="none" viewBox="0 0 6.34861 6.34861" width="6.34861">
          <path d={svgPaths.p338a3e00} fill="#56B5FF" id="bubble4" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[49.26%] right-[47.46%] top-[calc(50%-26px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.108" preserveAspectRatio="none" viewBox="0 0 14.108 14.108" width="14.108">
          <circle cx="7.05401" cy="7.05401" fill="#56B5FF" id="bubble5" r="6.55401" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[51.39%] right-[47.46%] top-[calc(50%-1.5px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.93781" preserveAspectRatio="none" viewBox="0 0 4.93781 4.93781" width="4.93781">
          <circle cx="2.4689" cy="2.4689" fill="#56B5FF" id="bubble6" r="1.9689" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[58.92%] right-[37.97%] top-[calc(50%-67.5px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" height="13.4026" preserveAspectRatio="none" viewBox="0 0 13.4026 13.4026" width="13.4026">
          <circle cx="6.70131" cy="6.70131" fill="#56B5FF" id="bubble7" r="6.20131" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[65.14%] right-[34.04%] top-[calc(50%-94px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.52701" preserveAspectRatio="none" viewBox="0 0 3.52701 3.52701" width="3.52701">
          <circle cx="1.7635" cy="1.7635" fill="#56B5FF" id="bubble8" r="1.2635" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[24.06%] right-[74.63%] top-[calc(50%+13px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" height="5.64321" preserveAspectRatio="none" viewBox="0 0 5.64321 5.64321" width="5.64321">
          <circle cx="2.8216" cy="2.8216" fill="#56B5FF" id="bubble9" r="2.3216" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[54.83%] right-[41.9%] top-[calc(50%+3px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.108" preserveAspectRatio="none" viewBox="0 0 14.108 14.108" width="14.108">
          <circle cx="7.05401" cy="7.05401" fill="#56B5FF" id="bubble10" r="6.55401" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[14.57%] right-[84.62%] top-[calc(50%+23.5px)]" data-name="bubble0">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.52701" preserveAspectRatio="none" viewBox="0 0 3.52701 3.52701" width="3.52701">
          <circle cx="1.7635" cy="1.7635" fill="#56B5FF" id="bubble0" r="1.2635" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[43.37%] right-[53.03%] top-[calc(50%+23.5px)]" data-name="bubble1">
        <div className="absolute inset-[-19.33%_-25.78%_-32.22%_-25.78%]">
          <svg className="block size-full" fill="none" height="23.5188" preserveAspectRatio="none" viewBox="0 0 23.5188 23.5188" width="23.5188">
            <g filter="url(#filter0_d_0_3962)" id="bubble1">
              <circle cx="11.7594" cy="10.7594" fill="#56B5FF" r="7.75941" />
              <circle cx="11.7594" cy="10.7594" r="7.25941" stroke="#56B5FF" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="23.5188" id="filter0_d_0_3962" width="23.5188" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_0_3962" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_0_3962" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[13.09%] right-[86.25%] top-[calc(50%+69px)]" data-name="bubble2">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.8216" preserveAspectRatio="none" viewBox="0 0 2.8216 2.8216" width="2.8216">
          <circle cx="1.4108" cy="1.4108" fill="#56B5FF" id="bubble2" r="0.910802" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[9.17%] right-[88.22%] top-[calc(50%-4.5px)]" data-name="bubble3">
        <svg className="absolute block inset-0 size-full" fill="none" height="11.2864" preserveAspectRatio="none" viewBox="0 0 11.2864 11.2864" width="11.2864">
          <circle cx="5.64321" cy="5.64321" fill="#56B5FF" id="bubble3" r="5.14321" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[3.6%] right-[94.93%] top-[calc(50%-30px)]" data-name="bubble4">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.34861" preserveAspectRatio="none" viewBox="0 0 6.34861 6.34861" width="6.34861">
          <path d={svgPaths.p338a3e00} fill="#56B5FF" id="bubble4" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[30.44%] right-[66.28%] top-[calc(50%+31px)]" data-name="bubble5">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.108" preserveAspectRatio="none" viewBox="0 0 14.108 14.108" width="14.108">
          <circle cx="7.05401" cy="7.05401" fill="#56B5FF" id="bubble5" r="6.55401" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[32.57%] right-[66.28%] top-[calc(50%+55.5px)]" data-name="bubble6">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.93781" preserveAspectRatio="none" viewBox="0 0 4.93781 4.93781" width="4.93781">
          <circle cx="2.4689" cy="2.4689" fill="#56B5FF" id="bubble6" r="1.9689" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[40.1%] right-[56.79%] top-[calc(50%-10.5px)]" data-name="bubble7">
        <svg className="absolute block inset-0 size-full" fill="none" height="13.4026" preserveAspectRatio="none" viewBox="0 0 13.4026 13.4026" width="13.4026">
          <circle cx="6.70131" cy="6.70131" fill="#56B5FF" id="bubble7" r="6.20131" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[46.32%] right-[52.86%] top-[calc(50%-37px)]" data-name="bubble8">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.52701" preserveAspectRatio="none" viewBox="0 0 3.52701 3.52701" width="3.52701">
          <circle cx="1.7635" cy="1.7635" fill="#56B5FF" id="bubble8" r="1.2635" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[5.24%] right-[93.45%] top-[calc(50%+70px)]" data-name="bubble9">
        <svg className="absolute block inset-0 size-full" fill="none" height="5.64321" preserveAspectRatio="none" viewBox="0 0 5.64321 5.64321" width="5.64321">
          <circle cx="2.8216" cy="2.8216" fill="#56B5FF" id="bubble9" r="2.3216" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[36.01%] right-[60.72%] top-[calc(50%+60px)]" data-name="bubble10">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.108" preserveAspectRatio="none" viewBox="0 0 14.108 14.108" width="14.108">
          <circle cx="7.05401" cy="7.05401" fill="#56B5FF" id="bubble10" r="6.55401" stroke="#56B5FF" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[11.11111068725586/11.11111068725586] left-[37.98%] right-[59.98%] top-[calc(50%-136.47px)]" data-name="bubble11">
        <svg className="absolute block inset-0 size-full" fill="none" height="8.77086" preserveAspectRatio="none" viewBox="0 0 8.77086 8.77086" width="8.77086">
          <circle cx="4.38543" cy="4.38543" fill="#8979FF" fillOpacity="0.6" id="bubble11" opacity="0.8" r="3.88543" stroke="#8979FF" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#56B5FF" id="Color" r="3" />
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
        <div className="relative shrink-0 w-full" data-name="Legend">
          <div className="flex flex-row justify-center size-full">
            <div className="content-stretch flex gap-[4px] items-start justify-center relative size-full">
              <DotContainer3 />
              <Label3 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Widget1() {
  return (
    <div className="bg-[#18191d] flex-[1_0_0] h-[402px] min-w-px relative rounded-[8px]" data-name="Widget">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
          <Title3 />
          <ScatterChart />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <div className="col-1 h-[32px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.842px_0px] mask-size-[30.915px_32px] ml-[-0.84px] mt-0 relative rounded-[8px] row-1 w-[32.151px]" style={{ maskImage: `url("${imgScreenShot20210426At12331}")` }} data-name="Screen Shot 2021-04-26 at 12.33 1">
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center relative size-full">
                <PartnerProfilePicture className="flex-[1_0_0] h-full min-w-px relative" />
              </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15} />
                </div>
              </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage14} />
                </div>
              </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
                </div>
              </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
                </div>
              </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Partner avatar">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} />
                </div>
              </div>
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
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none rounded-tl-[8px]" />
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
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label5 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 1</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 20</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 30</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 40</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Bold',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#1d66de] text-[13px]">
              <p className="leading-[normal]">Partner 50</p>
            </div>
          </div>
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest1() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram1 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest1 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest2() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram2 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest2 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest3() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram3 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest3 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest4() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram4 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest4 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest5() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram5 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest5 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest6() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram6 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest6 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest7() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram7 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest7 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest8() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram8 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest8 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest9() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram9 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest9 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <svg className="absolute block inset-0 size-full" fill="none" height="7.49998" preserveAspectRatio="none" viewBox="0 0 7.49854 7.49998" width="7.49854">
          <path d={svgPaths.p712fb80} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[24.32%_24.13%_24.3%_24.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.85329" preserveAspectRatio="none" viewBox="0 0 3.85329 3.85329" width="3.85329">
          <path d={svgPaths.p183f6a00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[17.31%_17.11%_70.7%_70.89%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.899568" preserveAspectRatio="none" viewBox="0 0 0.899626 0.899568" width="0.899626">
          <path d={svgPaths.pf30b600} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Pinterest10() {
  return (
    <div className="absolute inset-[19.58%_12.5%_5.42%_12.5%]" data-name="pinterest 1">
      <svg className="absolute block inset-0 size-full" fill="none" height="9" preserveAspectRatio="none" viewBox="0 0 9 9" width="9">
        <g clipPath="url(#clip0_0_3973)" id="pinterest 1">
          <path d={svgPaths.p1fb97080} fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_3973">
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
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 1">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" style={{ backgroundImage: "linear-gradient(224.3097184194301deg, rgb(97, 10, 158) 2.6681%, rgb(120, 48, 137) 20.393%, rgb(177, 5, 154) 37.792%, rgb(205, 9, 144) 54.55%, rgb(227, 51, 98) 67.269%, rgb(232, 73, 88) 80.652%, rgb(242, 123, 64) 91.215%, rgb(243, 184, 44) 105.74%, rgb(239, 246, 27) 122.71%)" }} data-name="instagram">
              <LogoInstagram10 />
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 2">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[#f51c0d] flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="youtube">
              <div className="absolute inset-[26.67%_16.67%_28.89%_16.67%]" data-name="XMLID_823_ Copy">
                <svg className="absolute block inset-0 size-full" fill="none" height="5.33333" preserveAspectRatio="none" viewBox="0 0 8 5.33333" width="8">
                  <path clipRule="evenodd" d={svgPaths.pb839b80} fill="white" fillRule="evenodd" id="XMLID_823_ Copy" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container 3">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[9999px]" data-name="pinterest">
              <div className="absolute bg-[#f0002a] inset-0 rounded-[4px]" />
              <Pinterest10 />
            </div>
          </div>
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
      <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label7 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">33</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">10</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">29</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">1</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">1</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">21</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">14</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">16</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">14</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">10</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
      <div aria-hidden className="absolute border-[#323742] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      <div className="bg-[#25282f] h-[65px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label8 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">3.47M</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">719.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">558.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">488.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">653.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">408.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">360.1K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">337.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">359.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center min-w-[inherit] size-full">
          <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px]">
              <p className="leading-[normal]">109.1K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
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
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label9 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">78.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">13.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">16.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">16.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">14.0K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">11.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">10.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">9.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">9.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">5.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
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
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label10 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$27.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$5.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$3.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$5.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$3.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$2.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$2.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$2.9K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$3.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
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
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label11 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$39.5K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$7.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$6.7K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$6.4K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$7.0K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$5.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$4.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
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
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label12 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$155.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$110.6K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$110.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$19.8K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$19.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$18.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$18.1K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$17.0K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$15.3K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-end min-w-[inherit] px-[24px] py-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
              <p className="leading-[normal]">$14.2K</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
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
      <div className="bg-[#121212] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Pagination arrow">
        <div aria-hidden className="absolute border-0 border-[#595959] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="relative shrink-0 size-[10px]" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="(DEPRECATE) arrow-back">
                  <div className="absolute flex inset-[0_18.75%] items-center justify-center" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
                      <div className="relative size-full" data-name="Union">
                        <svg className="absolute block inset-0 size-full" fill="none" height="6.25" preserveAspectRatio="none" viewBox="0 0 10 6.25" width="10">
                          <path clipRule="evenodd" d={svgPaths.p38ca8000} fill="white" fillRule="evenodd" id="Union" />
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
      <div className="[word-break:break-word] flex flex-col font-['Mulish:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[normal]">Page 1</p>
      </div>
      <div className="bg-[#121212] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Pagination arrow">
        <div aria-hidden className="absolute border-0 border-[#595959] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="relative shrink-0 size-[10px]" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="(DEPRECATE) arrow-next">
                  <div className="absolute flex inset-[0_18.75%] items-center justify-center" style={{ containerType: "size" }}>
                    <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                      <div className="relative size-full" data-name="Union">
                        <svg className="absolute block inset-0 size-full" fill="none" height="6.25" preserveAspectRatio="none" viewBox="0 0 10 6.25" width="10">
                          <path clipRule="evenodd" d={svgPaths.p38ca8000} fill="white" fillRule="evenodd" id="Union" />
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

function Widget2() {
  return (
    <div className="bg-[#18191d] relative rounded-[8px] shrink-0 w-full" data-name="Widget">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
          <Title4 />
          <DataTable />
          <div className="relative shrink-0 w-full" data-name="Pagination">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-between relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Mulish:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                  <p className="leading-[normal]">Displaying 1 - 10 of 255</p>
                </div>
                <Pages />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1caa1e00} id="Vector" stroke="#FF574D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p8fd7300} id="Vector_2" stroke="#FF574D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d={svgPaths.p1977ee80} id="Vector" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3471a100} id="Vector_2" stroke="#32D74B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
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
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#56B5FF" id="Color" r="3" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#FF4EA6" id="Color" r="3" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="#ECB41A" id="Color" r="3" />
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
      <div className="absolute bottom-[0.73px] h-[12px] left-0 right-px" data-name="y axis + chart line">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">0</p>
            <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 657 1" width="657">
                  <line id="Chart line" stroke="#323742" x2="657" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$0</p>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute h-[12px] left-0 right-px top-[calc(50%+5.77px)]" data-name="y axis + chart line">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">5K</p>
            <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 657 1" width="657">
                  <line id="Chart line" stroke="#323742" x2="657" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$5K</p>
          </div>
        </div>
      </div>
      <div className="absolute h-[12px] left-0 right-px top-[0.27px]" data-name="y axis + chart line">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[11px] text-right w-[32px]">10K</p>
            <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Chart line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 657 1" width="657">
                  <line id="Chart line" stroke="#323742" x2="657" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#555] text-[11px] w-[32px]">$10K</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[70.29%_41px_14.46%_40px] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Line">
            <div className="absolute inset-[-5.08%_-0.15%_-5.08%_0]">
              <svg className="block size-full" fill="none" height="21.6702" preserveAspectRatio="none" viewBox="0 0 658.145 21.6702" width="658.145">
                <path d={svgPaths.p36366cd8} id="Line" stroke="#ECB41A" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-[53.27%_41px_31.48%_40px]" data-name="Line">
        <div className="absolute inset-[-5.08%_-0.15%_-5.08%_0]">
          <svg className="block size-full" fill="none" height="21.6702" preserveAspectRatio="none" viewBox="0 0 658.145 21.6702" width="658.145">
            <path d={svgPaths.p36366cd8} id="Line" stroke="#FF4EA6" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[17.73%_41px_55.32%_40px]" data-name="Line">
        <div className="absolute inset-[-2.88%_-0.15%_-2.88%_0]">
          <svg className="block size-full" fill="none" height="36.7659" preserveAspectRatio="none" viewBox="0 0 658.345 36.7659" width="658.345">
            <path d={svgPaths.p23e27440} id="Line" stroke="#56B5FF" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Line1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line">
      <div className="-translate-x-1/2 absolute bottom-[0.73px] left-[calc(50%-2.5px)]" data-name="Legend Group">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex gap-[16px] items-start justify-center relative size-full">
            <div className="relative shrink-0" data-name="Legend">
              <div className="content-stretch flex gap-[4px] items-start relative size-full">
                <DotContainer4 />
                <Label13 />
              </div>
            </div>
            <div className="relative shrink-0" data-name="Legend">
              <div className="content-stretch flex gap-[4px] items-start relative size-full">
                <DotContainer5 />
                <Label14 />
              </div>
            </div>
            <div className="relative shrink-0" data-name="Legend">
              <div className="content-stretch flex gap-[4px] items-start relative size-full">
                <DotContainer6 />
                <Label15 />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Chart1 />
      <div className="absolute bottom-[35px] h-[14px] left-[40px] right-px" data-name="X-axis">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="[word-break:break-word] content-stretch flex font-['Sarabun:Regular',sans-serif] items-center justify-between leading-[normal] not-italic relative size-full text-[#e4e5e8] text-[11px] whitespace-nowrap">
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
      </div>
    </div>
  );
}

function Widget3() {
  return (
    <div className="bg-[#18191d] h-[249px] relative rounded-[8px] shrink-0 w-[770px]" data-name="Widget">
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <Title5 />
        <Line1 />
      </div>
      <div aria-hidden className="absolute border border-[#323742] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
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
      <div className="relative shrink-0" data-name="Legend">
        <div className="content-stretch flex gap-[4px] items-start relative size-full">
          <DotContainer7 />
          <Label16 />
        </div>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute bg-white inset-0" />
                <div className="absolute inset-0 overflow-hidden">
                  <img alt="" className="absolute h-[41.67%] left-0 max-w-none top-[29.17%] w-full" src={imgBrandProfilePicture} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="86.8154" preserveAspectRatio="none" viewBox="0 0 148.5 86.8154" width="148.5">
        <g id="logo">
          <path d={svgPaths.p8f8d680} fill="#FFF200" id="Vector" />
          <path d={svgPaths.p25108a00} fill="#1D252C" id="Vector_2" />
          <path d={svgPaths.p26c7440} fill="#1D252C" id="Vector_3" />
          <path d={svgPaths.p31fd9d00} fill="#1D252C" id="Vector_4" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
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
      <div className="relative shrink-0" data-name="Legend">
        <div className="content-stretch flex gap-[4px] items-start relative size-full">
          <DotContainer8 />
          <Label17 />
        </div>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
              <Logo />
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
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
      <div className="relative shrink-0" data-name="Legend">
        <div className="content-stretch flex gap-[4px] items-start relative size-full">
          <DotContainer9 />
          <Label18 />
        </div>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute bg-white inset-0" />
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgBrandProfilePicture1} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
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
      <div className="relative shrink-0" data-name="Legend">
        <div className="content-stretch flex gap-[4px] items-start relative size-full">
          <DotContainer10 />
          <Label19 />
        </div>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute bg-white inset-0" />
                <div className="absolute inset-0 overflow-hidden">
                  <img alt="" className="absolute h-[18.6%] left-[6.25%] max-w-none top-[40.7%] w-[87.5%]" src={imgBrandProfilePicture2} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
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
      <div className="relative shrink-0" data-name="Legend">
        <div className="content-stretch flex gap-[4px] items-start relative size-full">
          <DotContainer11 />
          <Label20 />
        </div>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Brand Profile Picture">
              <div className="-translate-y-1/2 absolute aspect-[225/225] left-0 right-0 top-1/2" data-name="image 6">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 6 15" width="6">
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
      <div className="relative shrink-0" data-name="Legend">
        <div className="content-stretch flex gap-[4px] items-start relative size-full">
          <DotContainer12 />
          <Label21 />
        </div>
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
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Brand Profile Picture">
              <div className="absolute inset-[-5%_-5.62%_-5%_-4.38%]" data-name="image 4">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#292929] border-solid inset-0 pointer-events-none rounded-[8px]" />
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
      <div aria-hidden className="absolute border border-[#595959] border-solid inset-0 pointer-events-none rounded-[8px]" />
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

function Page() {
  return (
    <div className="bg-[#18191d] flex-[1_0_0] min-w-px relative rounded-tl-[15px]" data-name="Page">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
          <TableLayoutHeading />
          <div className="relative shrink-0 w-full" data-name="Filter Group">
            <div className="content-start flex flex-wrap gap-[8px] items-start relative size-full">
              <SearchDate />
              <div className="bg-[#2d3239] h-[40px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
                <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
                      <p className="leading-[18px]">Program</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#2d3239] h-[40px] relative rounded-[9999px] shrink-0" data-name="Filter Button">
                <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">
                      <p className="leading-[18px]">Partner</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Frame51 />
        </div>
      </div>
    </div>
  );
}

function Frame120() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative">
      <Page />
    </div>
  );
}

function Frame119() {
  return (
    <div className="absolute content-stretch flex items-start left-[312px] top-[64px] w-[1127px]">
      <Frame120 />
    </div>
  );
}

export default function Datalab() {
  const [sideNavOpen, setSideNavOpen] = useState(true);
  const contentLeft = sideNavOpen ? 312 : 64;

  return (
    <div className="bg-white relative size-full" data-name="Datalab">
      <div className="absolute bg-[#323742] h-[1981px] left-0 top-0 w-[1440px]" data-name="Nav Collapsed">
        <div className="absolute bg-[#323742] h-[64px] left-0 right-0 top-0" data-name="VNext Desktop Top Nav">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
              <LeftSide />
              <RightSide1 />
            </div>
          </div>
        </div>
        <div className="absolute bg-[#323742] bottom-[6px] left-0 top-[64px]" data-name="VNext Side Nav">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center relative size-full">
              <div className="bg-[#323742] h-full relative shrink-0" data-name="Side Nav / Products">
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
      </div>
      <div
        className="absolute content-stretch flex items-start top-[64px] w-[1127px]"
        style={{ left: contentLeft, transition: "left 0.25s ease" }}
      >
        <Frame120 />
      </div>
    </div>
  );
}