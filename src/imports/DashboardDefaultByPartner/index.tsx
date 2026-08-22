import imgBrandAdidas from "./7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgBrandCnnDigital from "./9e95a21c8e959c32e89e911691f17e7cb1ff7013.png";
import imgBrandNerdWallet from "./8f4917eeff2dcf313e44e0749a24307cf84b071f.png";
import svgPaths from "./svg-u9jtxakomz";
import imgPartnerProfilePicture from "./729da5cf901a6e9b97fd99c5282d673abeb842ad.png";
import imgPartnerProfilePicture1 from "./b5f51e4b31e1f4a97a86e0e9a303dd72134f8241.png";
import imgPartnerProfilePicture2 from "./d5f2c9a79236ce2da6a875a5cd239cc6f497607a.png";
import imgScreenshot20240422At1247 from "./7687060c0bea9aaf292ab768d91f78ee560adb2c.png";
import imgForbesBlack1 from "./28bad5c88ead278696c2ce8066c5a42b017d901f.png";
import imgScreenshot20240422At1248 from "./d1e0825036b53e605e16c95631e42ba393deb086.png";
import imgBiBlueBackgroundVertical1 from "./11be7d71e90e667f03c63ad034825194034043ed.png";
import imgScreenshot20240422At1249 from "./7c33bba50b8bdde73f1d4111128b402ca9d40473.png";
import imgCauf2Hzuag3Akduqzixm1 from "./7d1a4c63266b60b438979857610a7a65edacac53.png";
import imgScreenshot20240422At1250 from "./1ec0a7e61b70e915c0e94790d7ef9f8a555f056c.png";
import imgCauf2Hzuag3Akduqzixm2 from "./4280a763617f0265033dd55a180fc4a1def3a15c.png";
import imgScreenshot20240422At1251 from "./bd98a45c5dda7303d58b43733e2bdceb047612a3.png";
import imgImage143 from "./2a1a0e15d9cb734b45057b4ad030a0b2533cb189.png";
import { imgTShirt, imgNeck, imgNeck1 } from "./svg-i2m5s";
type BrandProfilePictureProps = {
  className?: string;
  brand?: "Adidas" | "CNN Digital" | "Nerd Wallet";
};

function BrandProfilePicture({ className, brand = "Adidas" }: BrandProfilePictureProps) {
  return (
    <div className={className || "relative size-[80px]"}>
      <img alt="" className={`absolute inset-0 max-w-none pointer-events-none size-full ${["CNN Digital", "Nerd Wallet"].includes(brand) ? "object-cover" : "object-contain"}`} src={brand === "Nerd Wallet" ? imgBrandNerdWallet : brand === "CNN Digital" ? imgBrandCnnDigital : imgBrandAdidas} />
    </div>
  );
}

function AccountName() {
  return (
    <div className="bg-[#595959] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Account Name">
      <div className="bg-[#56b5ff] relative rounded-[10px] shrink-0 size-[32px]" data-name="image 6" />
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Your Brand</p>
      <div className="relative shrink-0 size-[10px]" data-name="Arrow">
        <div className="absolute inset-[49.61%_20.39%_19.61%_20.39%]">
          <div className="absolute inset-[-32.5%_-16.89%]">
            <svg className="block size-full" fill="none" height="5.07739" preserveAspectRatio="none" viewBox="0 0 7.92228 5.07739" width="7.92228">
              <path d={svgPaths.p4e43880} id="Vector 9" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Left side">
      <AccountName />
    </div>
  );
}

function IconButtonContainer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Icon Button Container">
      <div className="bg-[#121212] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Search">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path clipRule="evenodd" d={svgPaths.pb44c500} fill="white" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#121212] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Message">
                  <div className="absolute inset-[6.1%_0]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="14.0488" preserveAspectRatio="none" viewBox="0 0 16 14.0488" width="16">
                      <path clipRule="evenodd" d={svgPaths.p25c3e930} fill="white" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#121212] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Notification">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path clipRule="evenodd" d={svgPaths.pb2cd6c0} fill="white" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#121212] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="task-manager">
                  <div className="absolute inset-[5.73%_-0.52%_1.56%_-0.52%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="14.8333" preserveAspectRatio="none" viewBox="0 0 16.1667 14.8333" width="16.1667">
                      <path clipRule="evenodd" d={svgPaths.p1adfb900} fill="black" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#121212] min-w-[40px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Tertiary Icon Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="relative shrink-0" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Nav - help">
                  <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                    <path clipRule="evenodd" d={svgPaths.p22921500} fill="#121212" fillRule="evenodd" id="Vector" />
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

function Statuses() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0" data-name="Statuses">
      <div className="bg-[#595959] relative rounded-[8px] shrink-0 size-[40px]" data-name="Partner avatar">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Mulish:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
              <p className="leading-[24px]">CC</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-end relative shrink-0" data-name="Right Side">
      <IconButtonContainer />
      <div className="bg-[#121212] h-[40px] relative rounded-[9999px] shrink-0" data-name="Spacious Status/Colorful">
        <div aria-hidden className="absolute border border-[#f77300] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[12px] relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">$12,958,704.41</p>
            <div className="relative shrink-0 size-[12px]" data-name="Icon Container">
              <div className="content-stretch flex items-start relative size-full">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-name="arrow-down">
                  <div className="absolute inset-[30%_10.39%_19.23%_10.39%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="6.09287" preserveAspectRatio="none" viewBox="0 0 9.50674 6.09287" width="9.50674">
                      <path clipRule="evenodd" d={svgPaths.p9ab5400} fill="white" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Statuses />
    </div>
  );
}

function VNextTopNav() {
  return (
    <div className="absolute h-[2062px] inset-0 pointer-events-none">
      <div className="bg-[#121212] content-stretch flex h-[70px] items-center justify-between pointer-events-auto px-[16px] sticky top-0" data-name="VNext Top Nav">
        <div aria-hidden className="absolute border-[#757575] border-b border-solid inset-0 pointer-events-none" />
        <LeftSide />
        <RightSide />
      </div>
    </div>
  );
}

function IconContainer() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="absolute inset-[9.38%_5.21%_9.37%_5.21%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16.25" preserveAspectRatio="none" viewBox="0 0 17.9167 16.25" width="17.9167">
            <g id="Vector">
              <path d={svgPaths.pffabc00} fill="#E4E5E8" />
              <path d={svgPaths.p4403700} fill="#E4E5E8" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame65() {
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
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
      <div className="relative shrink-0 size-[20px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Discover-not filled">
            <div className="absolute inset-[2.57%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="18.9715" preserveAspectRatio="none" viewBox="0 0 18.9712 18.9715" width="18.9712">
                <g id="Vector">
                  <path d={svgPaths.p2c228200} fill="#E4E5E8" />
                  <path clipRule="evenodd" d={svgPaths.p14204e80} fill="#E4E5E8" fillRule="evenodd" />
                  <path d={svgPaths.p247d2480} fill="#E4E5E8" />
                </g>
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
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Optimize-not filled">
            <div className="absolute h-[19.081px] left-[0.94px] top-[0.2px] w-[18.124px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="19.0805" preserveAspectRatio="none" viewBox="0 0 18.124 19.0805" width="18.124">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p38f74970} fill="#E4E5E8" fillRule="evenodd" />
                  <path d={svgPaths.p3389e700} fill="#E4E5E8" />
                </g>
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
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Compliance-not filled">
            <div className="absolute inset-[-0.75%_8.64%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="20.2997" preserveAspectRatio="none" viewBox="0 0 16.5449 20.2997" width="16.5449">
                <g id="Vector">
                  <path d={svgPaths.p22c51800} fill="#E4E5E8" />
                  <path d={svgPaths.p1d976b80} fill="#E4E5E8" />
                </g>
              </svg>
            </div>
          </div>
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
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Insights-not filled">
            <div className="absolute inset-[0.27%_1.29%_0_1.29%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="19.9462" preserveAspectRatio="none" viewBox="0 0 19.4844 19.9462" width="19.4844">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p24d22700} fill="#E4E5E8" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p231e7f0} fill="#E4E5E8" fillRule="evenodd" />
                  <path d={svgPaths.p24706280} fill="#E4E5E8" />
                  <path d={svgPaths.p34525700} fill="#E4E5E8" />
                  <path d={svgPaths.p6c2d380} fill="#E4E5E8" />
                  <path clipRule="evenodd" d={svgPaths.p3b33ce00} fill="#E4E5E8" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p3757b372} fill="#E4E5E8" fillRule="evenodd" />
                  <path d={svgPaths.p33e11f80} fill="#E4E5E8" />
                  <path d={svgPaths.p1fe53780} fill="#E4E5E8" />
                </g>
              </svg>
            </div>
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
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Discover</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer2 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Optimize</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer3 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Protect</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer4 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px relative" data-name="Top">
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer />
          </div>
        </div>
      </div>
      <Frame65 />
      <Products />
    </div>
  );
}

function Frame51() {
  return (
    <div className="flex flex-row items-center self-stretch">
      <div className="[word-break:break-word] content-stretch flex flex-col h-full items-start not-italic relative shrink-0 w-[92px] whitespace-nowrap">
        <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] relative shrink-0 text-[#e4e5e8] text-[14px]">Adidas</p>
        <p className="font-['Sarabun:Regular',sans-serif] leading-[13px] relative shrink-0 text-[#a7a7a7] text-[10px]">Performance</p>
      </div>
    </div>
  );
}

function RightSide1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Right side">
      <div className="bg-white relative rounded-[9999px] shrink-0 size-[32px]" data-name="Brand Avatar">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <BrandProfilePicture className="flex-[1_0_0] h-full min-w-px relative" />
          </div>
        </div>
      </div>
      <Frame51 />
    </div>
  );
}

function LeftSide1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Left side">
      <div className="bg-[#18191d] h-[40px] max-w-[289px] min-w-[178px] relative rounded-[9999px] shrink-0 w-[178px]" data-name="Account Name">
        <div className="flex flex-row items-center justify-center max-w-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-between max-w-[inherit] min-w-[inherit] pl-[4px] pr-[16px] py-[4px] relative size-full">
            <RightSide1 />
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

function IconButtonContainer1() {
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

function Statuses1() {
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

function RightSide2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="Right Side">
      <IconButtonContainer1 />
      <div className="bg-[#18191d] h-[40px] relative rounded-[9999px] shrink-0" data-name="Spacious Status (finance widget)">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[12px] relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] text-center whitespace-nowrap">$0.00</p>
            <Frame />
          </div>
        </div>
      </div>
      <Statuses1 />
    </div>
  );
}

function IconContainer5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Icon container">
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

function Frame66() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[8px] px-[20px] relative size-full">
          <div className="h-px relative shrink-0 w-[20px]" data-name="separator">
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

function IconContainer6() {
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

function IconContainer7() {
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

function IconContainer8() {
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

function IconContainer9() {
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

function IconContainer10() {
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

function Products1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Products">
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer6 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="font-['Sarabun:Bold',sans-serif] leading-[13px]">Engage</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer7 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Discover</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer8 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Optimize</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer9 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Protect</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer10 />
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[10px] text-center tracking-[0.2px] w-[54px]">
              <p className="leading-[13px]">Insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px relative" data-name="Top">
      <div className="relative shrink-0 size-[64px]" data-name="Side Nav / Product items">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center py-[16px] relative size-full">
            <IconContainer5 />
          </div>
        </div>
      </div>
      <Frame66 />
      <Products1 />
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
              <p className="leading-[20px]">Contracts</p>
            </div>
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
          <div className="bg-[#414a5f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#9ac0ff] text-[16px]">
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
          <div className="bg-[#25282f] h-[40px] relative rounded-[9999px] shrink-0 w-full" data-name="VNext Primary">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center pl-[16px] pr-[8px] py-[6px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[16px]">
                  <p className="leading-[20px]">Reports</p>
                </div>
              </div>
            </div>
          </div>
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
          <Secondary />
        </div>
      </div>
    </div>
  );
}

function SecondarySideNav() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Secondary side nav">
      <Items />
    </div>
  );
}

function NavExpanded() {
  return (
    <div className="absolute bg-[#121212] bottom-[-593px] left-0 top-0 w-[1440px]" data-name="Nav Expanded">
      <VNextTopNav />
      <div className="absolute bg-[#323742] bottom-0 left-0 top-[70px]" data-name="VNext Side Nav">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#323742] flex-[1_0_0] min-h-px relative" data-name="Side Nav / Products">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col items-start relative size-full">
                <Top />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#323742] h-[2062px] left-0 top-0 w-[1440px]" data-name="Nav Expanded">
        <div className="absolute bg-[#323742] h-[64px] left-0 right-0 top-0" data-name="VNext Desktop Top Nav">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
              <LeftSide1 />
              <RightSide2 />
            </div>
          </div>
        </div>
        <div className="absolute bg-[#323742] bottom-0 left-0 top-[64px]" data-name="VNext Side Nav">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center relative size-full">
              <div className="bg-[#323742] h-full relative shrink-0" data-name="Side Nav / Products">
                <div className="overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex flex-col items-start relative size-full">
                    <Top1 />
                  </div>
                </div>
              </div>
              <SecondarySideNav />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressBarCircle() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Progress bar circle">
      <svg className="absolute block inset-0 size-full" fill="none" height="32" preserveAspectRatio="none" viewBox="0 0 32 32" width="32">
        <path d={svgPaths.p4373480} fill="#595959" id="Progress circle" />
      </svg>
      <div className="absolute bottom-1/2 flex items-center justify-center left-1/2 right-0 top-0" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Progress circle">
            <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
              <path d={svgPaths.pa4b3300} fill="#14B1F7" id="Progress circle" />
            </svg>
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Sarabun:Regular',sans-serif] leading-[13px] left-[calc(50%+0.5px)] not-italic text-[10px] text-center text-white top-[calc(50%-7px)] whitespace-nowrap">25%</p>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative">
      <ProgressBarCircle />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-white">Complete your account set up</p>
      <div className="bg-[#2d3239] h-[32px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
              <p className="leading-[18px]">Return to Checklist</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Frame41 />
    </div>
  );
}

function Bank() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Bank">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g clipPath="url(#clip0_0_4852)" id="Bank">
          <g id="Vector" />
          <path d="M1.5 6H14.5L8 2L1.5 6Z" id="Vector_2" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 6V11" id="Vector_3" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 6V11" id="Vector_4" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 6V11" id="Vector_5" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 6V11" id="Vector_6" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 11H14" id="Vector_7" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1 13H15" id="Vector_8" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_0_4852">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Applications() {
  return (
    <div className="bg-[#102a46] content-stretch flex items-center justify-between p-[8px] relative rounded-[16px] shrink-0 size-[32px]" data-name="Applications">
      <Bank />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Fill out your finance contact</p>
      <div className="relative shrink-0" data-name="Finance Badge">
        <div className="content-stretch flex items-start relative size-full">
          <div className="bg-[#550d1e] h-[24px] relative rounded-[4px] shrink-0" data-name="vnext badge">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff574d] text-[12px] whitespace-nowrap">
                  <p className="leading-[15px]">Past due</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative">
      <Applications />
      <Frame49 />
      <div className="bg-[#2d3239] h-[32px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
              <p className="leading-[18px]">Add Contact</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Frame42 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[0_10.14%]">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 12.7538 16" width="12.7538">
        <g id="Group 4941">
          <path d={svgPaths.p18832f80} fill="#14B1F7" id="Vector" />
          <path d={svgPaths.p21f2a180} fill="#14B1F7" id="Vector_2" />
          <path d={svgPaths.p30ba6200} fill="#14B1F7" id="Vector_3" />
          <path d={svgPaths.p21a9c500} fill="#14B1F7" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
      <Group13 />
    </div>
  );
}

function Applications1() {
  return (
    <div className="bg-[#102a46] content-stretch flex items-center justify-between p-[8px] relative rounded-[16px] shrink-0 size-[32px]" data-name="Applications">
      <Icon />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-white underline whitespace-nowrap">Dismiss</p>
      <div className="bg-[#2d3239] h-[32px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-[#2d3239] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
              <p className="leading-[18px]">View Campaign</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-white">Review 3 applications for Top Island Getaways campaign</p>
      <Frame50 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Applications1 />
      <Frame43 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#121212] content-stretch flex flex-col gap-[16px] items-start relative rounded-[8px] shrink-0 w-full">
      <Frame44 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-full" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none h-[100cqw]">
          <div className="bg-[#818181] h-full relative w-px" />
        </div>
      </div>
      <Frame45 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-full" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none h-[100cqw]">
          <div className="bg-[#818181] h-full relative w-px" />
        </div>
      </div>
      <Frame46 />
      <div className="flex h-px items-center justify-center relative shrink-0 w-full" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none h-[100cqw]">
          <div className="bg-[#818181] h-full relative w-px" />
        </div>
      </div>
    </div>
  );
}

function Campaigns() {
  return (
    <div className="bg-[#121212] relative rounded-[8px] shrink-0 w-full" data-name="Campaigns">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
          <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[23px] not-italic relative shrink-0 text-[18px] text-white w-full">To Do List</p>
          <Frame6 />
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Sarabun:SemiBold',sans-serif] h-[20px] leading-[18px] not-italic relative shrink-0 text-[14px] text-center text-white underline w-full">View All</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#818181] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">
        <p className="leading-[23px]">Program Health</p>
      </div>
      <div className="relative rounded-[9999px] shrink-0" data-name="AI Activation Button">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[rgba(255,255,255,0)] h-[32px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
              <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
                  <div className="relative shrink-0 size-[16px]" data-name="Icon Container">
                    <div className="content-stretch flex items-start relative size-full">
                      <div className="flex-[1_0_0] h-full min-w-px relative" data-name="ai-insights">
                        <div className="absolute h-[16.25px] left-[1.75px] top-0 w-[14.25px]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" height="16.2502" preserveAspectRatio="none" viewBox="0 0 14.2501 16.2502" width="14.2501">
                            <g id="Vector">
                              <path d={svgPaths.p1f556df2} fill="#E4E5E8" />
                              <path d={svgPaths.p224f4100} fill="#E4E5E8" />
                              <path d={svgPaths.p279ae380} fill="#E4E5E8" />
                              <path d={svgPaths.p2cc52f00} fill="#E4E5E8" />
                              <path d={svgPaths.p32d01c00} fill="#E4E5E8" />
                              <path d={svgPaths.pece9a00} fill="#E4E5E8" />
                              <path d={svgPaths.p1018f000} fill="#E4E5E8" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
                    <p className="leading-[18px]">Explore with AI</p>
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

function WidgetHeader() {
  return (
    <div className="relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Widget Header">
      <div aria-hidden className="absolute border-[#818181] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center p-[16px] relative size-full">
          <Frame58 />
        </div>
      </div>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="h-[32px] relative rounded-[8px] shrink-0 w-[219px]" data-name="Date">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">Jan 01, 2025 - Jan 07, 2025</p>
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
      <div className="bg-[#121212] h-[32px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[14px] text-center text-white">
              <p className="leading-[18px]">Edit</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="[word-break:break-word] col-1 font-['Sarabun:Regular',sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 not-italic place-items-start relative row-1 text-[#a7a7a7] text-[11px] text-center">
      <div className="col-1 flex flex-col h-[24.072px] justify-center ml-0 mt-[176.53px] relative row-1 w-[30.398px]">
        <p className="leading-[normal]">0</p>
      </div>
      <div className="col-1 flex flex-col h-[24.072px] justify-center ml-0 mt-[88.26px] relative row-1 w-[30.398px]">
        <p className="leading-[normal]">2.5K</p>
      </div>
      <div className="col-1 flex flex-col h-[24.072px] justify-center ml-0 mt-0 relative row-1 w-[30.398px]">
        <p className="leading-[normal]">5K</p>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <Group8 />
    </div>
  );
}

function Group7() {
  return (
    <div className="[word-break:break-word] col-1 font-['Sarabun:Regular',sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[28.69px] mt-[193.93px] not-italic place-items-start relative row-1 text-[#a7a7a7] text-[12px]">
      <div className="col-1 flex flex-col h-[24.072px] justify-center ml-0 mt-0 relative row-1 w-[45.049px]">
        <p className="leading-[normal]">Jan 01</p>
      </div>
      <div className="col-1 flex flex-col h-[24.072px] justify-center ml-[750.26px] mt-0 relative row-1 text-center w-[45.049px]">
        <p className="leading-[normal]">Jan 07</p>
      </div>
    </div>
  );
}

function Group14() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Group6 />
      <Group7 />
      <div className="col-1 h-[2px] ml-[29.17px] mt-[13.01px] relative row-1 w-[795px]" data-name="Line MIddle">
        <div className="absolute inset-[42.85%_0_0_0]">
          <svg className="block size-full" fill="none" height="1.14306" preserveAspectRatio="none" viewBox="0 0 795.032 1.14306" width="795.032">
            <path d={svgPaths.p29409780} id="Line MIddle" stroke="#F5F5F5" strokeLinecap="square" />
          </svg>
        </div>
      </div>
      <div className="col-1 h-[2px] ml-[29.17px] mt-[100.01px] relative row-1 w-[795px]" data-name="Line MIddle">
        <div className="absolute inset-[42.85%_0_0_0]">
          <svg className="block size-full" fill="none" height="1.14306" preserveAspectRatio="none" viewBox="0 0 795.032 1.14306" width="795.032">
            <path d={svgPaths.p29409780} id="Line MIddle" stroke="#F5F5F5" strokeLinecap="square" />
          </svg>
        </div>
      </div>
      <div className="col-1 h-[145.022px] ml-[28.69px] mt-[48.81px] relative row-1 w-[794.94px]" data-name="areaChart">
        <svg className="absolute block inset-0 size-full" fill="none" height="145.022" preserveAspectRatio="none" viewBox="0 0 794.94 145.022" width="794.94">
          <path clipRule="evenodd" d={svgPaths.p2ca5f80} fill="#56B5FF" fillRule="evenodd" id="areaChart" />
        </svg>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#2f3138] flex-[1_0_0] h-[88px] min-w-px relative rounded-[8px]">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-center justify-center not-italic p-[10px] relative size-full text-white whitespace-nowrap">
          <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[14px] text-ellipsis">Clicks</p>
          <p className="font-['Sarabun:Bold',sans-serif] leading-[20px] relative shrink-0 text-[16px]">11,834</p>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-center justify-center not-italic p-[10px] relative size-full text-white whitespace-nowrap">
          <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[14px] text-ellipsis">Actions</p>
          <p className="font-['Sarabun:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px]">4,779</p>
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[8px]">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-center justify-center not-italic p-[10px] relative size-full text-white whitespace-nowrap">
          <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[14px] text-ellipsis">Action Cost</p>
          <p className="font-['Sarabun:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px]">$3,296.09</p>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-center justify-center not-italic p-[10px] relative size-full text-white whitespace-nowrap">
          <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[14px] text-ellipsis">Revenue</p>
          <p className="font-['Sarabun:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px]">$123,486.09</p>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-center justify-center not-italic p-[10px] relative size-full text-white whitespace-nowrap">
          <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[14px] text-ellipsis">Total Cost</p>
          <p className="font-['Sarabun:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px]">$5,398.09</p>
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-center justify-center not-italic p-[10px] relative size-full text-white whitespace-nowrap">
          <p className="font-['Sarabun:SemiBold',sans-serif] leading-[18px] overflow-hidden relative shrink-0 text-[14px] text-ellipsis">CR</p>
          <p className="font-['Sarabun:Regular',sans-serif] leading-[20px] overflow-hidden relative shrink-0 text-[16px] text-ellipsis">1.95%</p>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex h-[88px] items-start relative shrink-0 w-full">
      <Frame11 />
      <Frame13 />
      <Frame12 />
      <Frame14 />
      <Frame16 />
      <Frame17 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <Group14 />
      <Frame15 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame56 />
      <Frame57 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[20px] px-[20px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-[864px]">
      <div aria-hidden className="absolute border-[#757575] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
      <Frame60 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[864px]">
      <WidgetHeader />
      <Frame54 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">
        <p className="leading-[23px]">Program Performance</p>
      </div>
      <div className="relative rounded-[9999px] shrink-0" data-name="AI Activation Button">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="bg-[rgba(255,255,255,0)] h-[32px] min-w-[65px] relative rounded-[9999px] shrink-0" data-name="Tertiary Button">
              <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
                  <div className="relative shrink-0 size-[16px]" data-name="Icon Container">
                    <div className="content-stretch flex items-start relative size-full">
                      <div className="flex-[1_0_0] h-full min-w-px relative" data-name="ai-insights">
                        <div className="absolute h-[16.25px] left-[1.75px] top-0 w-[14.25px]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" height="16.2502" preserveAspectRatio="none" viewBox="0 0 14.2501 16.2502" width="14.2501">
                            <g id="Vector">
                              <path d={svgPaths.p1f556df2} fill="#E4E5E8" />
                              <path d={svgPaths.p224f4100} fill="#E4E5E8" />
                              <path d={svgPaths.p279ae380} fill="#E4E5E8" />
                              <path d={svgPaths.p2cc52f00} fill="#E4E5E8" />
                              <path d={svgPaths.p32d01c00} fill="#E4E5E8" />
                              <path d={svgPaths.pece9a00} fill="#E4E5E8" />
                              <path d={svgPaths.p1018f000} fill="#E4E5E8" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[14px] text-center">
                    <p className="leading-[18px]">Explore with AI</p>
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

function WidgetHeader1() {
  return (
    <div className="relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Widget Header">
      <div aria-hidden className="absolute border-[#818181] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center p-[16px] relative size-full">
          <Frame59 />
        </div>
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <div className="h-[40px] relative rounded-[8px] shrink-0" data-name="Select Input">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[7px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#e4e5e8] text-[14px] text-ellipsis whitespace-nowrap">
              <p className="leading-[18px] overflow-hidden text-ellipsis">Top Performing Partners</p>
            </div>
            <div className="relative shrink-0 size-[10px]" data-name="VNext icon">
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
        <div aria-hidden className="absolute border border-[#606672] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <div className="h-[40px] relative rounded-[8px] shrink-0 w-[217px]" data-name="Date">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">Jan 01, 2025 - Jan 07, 2025</p>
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
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ac0ff] text-[12px] whitespace-nowrap">
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[15px] underline">Show compare</p>
      </div>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame64 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Frame63 />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Partner</p>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Partner avatar">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture} />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#9ac0ff] text-[0px] text-ellipsis whitespace-nowrap">
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[15px] overflow-hidden text-[12px] text-ellipsis underline">Katie Corio</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="relative shrink-0 size-[24px]" data-name="Brand Profile Picture">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandNerdWallet} />
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#9ac0ff] text-[0px] text-ellipsis whitespace-nowrap">
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[15px] overflow-hidden text-[12px] text-ellipsis underline">NerdWallet</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Partner avatar">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture1} />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#9ac0ff] text-[0px] text-ellipsis whitespace-nowrap">
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[15px] overflow-hidden text-[12px] text-ellipsis underline">{`Simon & Schuster`}</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="relative shrink-0 size-[24px]" data-name="Brand Profile Picture">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandCnnDigital} />
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#9ac0ff] text-[0px] text-ellipsis whitespace-nowrap">
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[15px] overflow-hidden text-[12px] text-ellipsis underline">CNN Digital</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Partner avatar">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center relative size-full">
            <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture2} />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#9ac0ff] text-[0px] text-ellipsis whitespace-nowrap">
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[15px] overflow-hidden text-[12px] text-ellipsis underline">Hachette</p>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[165px]" data-name="Column">
      <div className="bg-[#25282f] h-[64px] min-w-[60px] relative rounded-tl-[8px] shrink-0 w-full" data-name="Heading">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none rounded-tl-[8px]" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[16px] relative size-full">
            <Label />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Profile">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <Container />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Profile">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <Container1 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Profile">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <Container2 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Profile">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <Container3 />
          </div>
        </div>
      </div>
      <div className="bg-[#18191d] h-[50px] relative shrink-0 w-full" data-name="Profile">
        <div aria-hidden className="absolute border-[#323742] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] py-[16px] relative size-full">
            <Container4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Impressions</p>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Clicks</p>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Actions</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Action Cost</p>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Total Cost</p>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Sarabun:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e4e5e8] text-[13px] whitespace-nowrap">Revenue</p>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Container">
        <div className="content-stretch flex items-start relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="sort-down">
            <div className="absolute inset-[0_28.57%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 5.14242 12" width="5.14242">
                <path d={svgPaths.p1c013c00} fill="#E4E5E8" id="Vector" />
              </svg>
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
      <div className="flex-[1_0_0] min-w-px relative" data-name="Column">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[16px] relative size-full">
                <Label1 />
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">123,456</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">12,235</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">5,200</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">54,003</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">21,403</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Column">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[16px] relative size-full">
                <Label2 />
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">123,456</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">12,235</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">5,200</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">54,003</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">21,403</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Column">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[16px] relative size-full">
                <Label3 />
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">123,456</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">12,235</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">5,200</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">54,003</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">21,403</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Column">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[16px] relative size-full">
                <Label4 />
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$10,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$7,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$2,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$1,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$500</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Column">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[16px] relative size-full">
                <Label5 />
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$10,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$7,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$2,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$1,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$500</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Column">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="bg-[#25282f] h-[64px] min-w-[60px] relative rounded-tr-[8px] shrink-0 w-full" data-name="Heading">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none rounded-tr-[8px]" />
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-end justify-center min-w-[inherit] p-[16px] relative size-full">
                <Label6 />
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$10,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$7,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$2,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$1,000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#18191d] min-w-[60px] relative shrink-0 w-full" data-name="Table Text Cell">
            <div aria-hidden className="absolute border-[#323742] border-b border-l border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end min-w-[inherit] p-[16px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] h-[18px] justify-center leading-[0] min-w-px not-italic relative text-[#e4e5e8] text-[13px] text-right">
                  <p className="leading-[normal]">$500</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pages() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Pages">
      <div className="bg-[#2d3239] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Pagination arrow">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
              <div className="content-stretch flex items-start relative size-full">
                <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-left">
                  <div className="absolute inset-[0_26.67%_0_13.34%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="11.9998" preserveAspectRatio="none" viewBox="0 0 7.19982 11.9998" width="7.19982">
                      <path d={svgPaths.p3caf3600} fill="#E4E5E8" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Page 1</p>
      </div>
      <div className="bg-[#2d3239] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Pagination arrow">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
              <div className="content-stretch flex items-start relative size-full">
                <div className="aspect-[12/12] flex-[1_0_0] min-w-px relative" data-name="arrow-right">
                  <div className="absolute inset-[0_20%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="11.9998" preserveAspectRatio="none" viewBox="0 0 7.19982 11.9998" width="7.19982">
                      <path d={svgPaths.p56b5700} fill="#E4E5E8" id="Vector" />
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

function DataTable() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Data Table">
      <Table />
      <div className="relative shrink-0 w-full" data-name="Pagination">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-between relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[14px] whitespace-nowrap">
              <p className="leading-[18px]">1 - 10 of 100</p>
            </div>
            <Pages />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame62 />
      <DataTable />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[20px] pl-[16px] pr-[20px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-[864px]">
      <div aria-hidden className="absolute border-[#757575] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
      <Frame61 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[864px]">
      <WidgetHeader1 />
      <Frame55 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Sarabun:SemiBold',sans-serif] items-center justify-between leading-[0] not-italic relative shrink-0 text-white w-[816px] whitespace-nowrap">
      <div className="flex flex-col justify-center relative shrink-0 text-[18px]">
        <p className="leading-[23px]">Partners you’ll love</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[14px]">
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[18px] underline">View All</p>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[144px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-0.5px)] size-[149px] top-[calc(50%+0.5px)]" data-name="Screenshot 2024-04-22 at 12.47">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[191.95%] left-[-38.93%] max-w-none top-[-20.13%] w-[181.21%]" src={imgScreenshot20240422At1247} />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">Krista Horton</p>
      <div className="relative shrink-0 size-[16px]" data-name="marketplace-verified">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
          <g id="badge-with-check-mark">
            <path d={svgPaths.p2421d600} fill="#12A7EA" id="Shape" />
          </g>
        </svg>
        <div className="absolute inset-1/4" data-name="Check">
          <div className="absolute inset-[10%_0_8.75%_0]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 8 6.5" width="8">
              <path clipRule="evenodd" d={svgPaths.p1d4a4100} fill="url(#paint0_linear_0_4604)" fillRule="evenodd" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4604" x1="2.8" x2="7.06724" y1="6.5" y2="-2.09416">
                  <stop stopColor="white" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconContainer11() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="icon container">
      <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
        <div className="flex flex-row justify-end size-full">
          <div className="content-stretch flex items-start justify-end relative size-full">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[2px]" data-name="sizing-l">
              <div className="absolute inset-[20.62%_28.4%_20.62%_33.18%]" data-name="L">
                <svg className="absolute block inset-0 size-full" fill="none" height="7.05" preserveAspectRatio="none" viewBox="0 0 4.61 7.05" width="4.61">
                  <path d={svgPaths.p1eb74230} fill="#121212" id="L" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame31 />
      <div className="relative shrink-0" data-name="Partner Size">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconContainer11 />
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Large</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <Frame19 />
      <Frame36 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[144px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[41.84%_20.41%_42.32%_18.37%]" data-name="Forbes-Black 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgForbesBlack1} />
        </div>
        <div className="absolute inset-[-5.64%_-7.01%_-7.93%_-7.25%]" data-name="Screenshot 2024-04-22 at 12.47">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[194.63%] left-[-36.35%] max-w-none top-[-16.46%] w-[177.18%]" src={imgScreenshot20240422At1248} />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">A Pinch of Healthy</p>
      <div className="relative shrink-0 size-[16px]" data-name="marketplace-verified">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
          <g id="badge-with-check-mark">
            <path d={svgPaths.p2421d600} fill="#12A7EA" id="Shape" />
          </g>
        </svg>
        <div className="absolute inset-1/4" data-name="Check">
          <div className="absolute inset-[10%_0_8.75%_0]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 8 6.5" width="8">
              <path clipRule="evenodd" d={svgPaths.p1d4a4100} fill="url(#paint0_linear_0_4604)" fillRule="evenodd" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4604" x1="2.8" x2="7.06724" y1="6.5" y2="-2.09416">
                  <stop stopColor="white" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame24 />
    </div>
  );
}

function IconContainer12() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="icon container">
      <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
        <div className="flex flex-row justify-end size-full">
          <div className="content-stretch flex items-start justify-end relative size-full">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[2px]" data-name="sizing-l">
              <div className="absolute inset-[20.62%_28.4%_20.62%_33.18%]" data-name="L">
                <svg className="absolute block inset-0 size-full" fill="none" height="7.05" preserveAspectRatio="none" viewBox="0 0 4.61 7.05" width="4.61">
                  <path d={svgPaths.p1eb74230} fill="#121212" id="L" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame25 />
      <div className="relative shrink-0" data-name="Partner Size">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconContainer12 />
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Large</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <Frame20 />
      <Frame35 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[19.39%]">
      <div className="absolute bg-[#185f7d] inset-[19.39%] rounded-[4px]" />
      <div className="absolute inset-[36.22%_19.39%_35.89%_19.39%] rounded-[4px]" data-name="BI_blue_background_vertical 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full" src={imgBiBlueBackgroundVertical1} />
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[144px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Group />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-0.5px)] size-[149px] top-[calc(50%+0.5px)]" data-name="Screenshot 2024-04-22 at 12.47">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[193.96%] left-[-38.26%] max-w-none top-[-24.72%] w-[181.21%]" src={imgScreenshot20240422At1249} />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">Sarah</p>
      <div className="relative shrink-0 size-[16px]" data-name="marketplace-verified">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
          <g id="badge-with-check-mark">
            <path d={svgPaths.p2421d600} fill="#12A7EA" id="Shape" />
          </g>
        </svg>
        <div className="absolute inset-1/4" data-name="Check">
          <div className="absolute inset-[10%_0_8.75%_0]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 8 6.5" width="8">
              <path clipRule="evenodd" d={svgPaths.p1d4a4100} fill="url(#paint0_linear_0_4604)" fillRule="evenodd" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4604" x1="2.8" x2="7.06724" y1="6.5" y2="-2.09416">
                  <stop stopColor="white" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame26 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame32 />
    </div>
  );
}

function IconContainer13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="icon container">
      <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
        <div className="flex flex-row justify-end size-full">
          <div className="content-stretch flex items-start justify-end relative size-full">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[2px]" data-name="sizing-l">
              <div className="absolute inset-[20.62%_28.4%_20.62%_33.18%]" data-name="L">
                <svg className="absolute block inset-0 size-full" fill="none" height="7.05" preserveAspectRatio="none" viewBox="0 0 4.61 7.05" width="4.61">
                  <path d={svgPaths.p1eb74230} fill="#121212" id="L" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame33 />
      <div className="relative shrink-0" data-name="Partner Size">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconContainer13 />
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Large</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <Frame21 />
      <Frame37 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[144px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[19.39%]" data-name="cauf2hzuag3akduqzixm 1">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-[-16.49%] max-w-none size-[131.96%] top-[-15.98%]" src={imgCauf2Hzuag3Akduqzixm1} />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[163.537px] left-[calc(50%+0.27px)] top-[calc(50%-0.23px)] w-[164.534px]" data-name="Screenshot 2024-04-22 at 12.47">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[192.62%] left-[-38.93%] max-w-none top-[-25.5%] w-[180.54%]" src={imgScreenshot20240422At1250} />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">HollyStrand</p>
      <div className="relative shrink-0 size-[16px]" data-name="marketplace-verified">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
          <g id="badge-with-check-mark">
            <path d={svgPaths.p2421d600} fill="#12A7EA" id="Shape" />
          </g>
        </svg>
        <div className="absolute inset-1/4" data-name="Check">
          <div className="absolute inset-[10%_0_8.75%_0]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 8 6.5" width="8">
              <path clipRule="evenodd" d={svgPaths.p1d4a4100} fill="url(#paint0_linear_0_4604)" fillRule="evenodd" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4604" x1="2.8" x2="7.06724" y1="6.5" y2="-2.09416">
                  <stop stopColor="white" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame27 />
    </div>
  );
}

function IconContainer14() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="icon container">
      <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
        <div className="flex flex-row justify-end size-full">
          <div className="content-stretch flex items-start justify-end relative size-full">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[2px]" data-name="sizing-l">
              <div className="absolute inset-[20.62%_28.4%_20.62%_33.18%]" data-name="L">
                <svg className="absolute block inset-0 size-full" fill="none" height="7.05" preserveAspectRatio="none" viewBox="0 0 4.61 7.05" width="4.61">
                  <path d={svgPaths.p1eb74230} fill="#121212" id="L" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame28 />
      <div className="relative shrink-0" data-name="Partner Size">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconContainer14 />
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Large</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <Frame22 />
      <Frame38 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[144px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[19.39%] rounded-[4px]" data-name="cauf2hzuag3akduqzixm 1">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
            <img alt="" className="absolute left-[-16.49%] max-w-none size-[131.96%] top-[-15.98%]" src={imgCauf2Hzuag3Akduqzixm2} />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[163.537px] left-[calc(50%+0.27px)] top-[calc(50%-0.23px)] w-[164.534px]" data-name="Screenshot 2024-04-22 at 12.47">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[196.64%] left-[-44.3%] max-w-none top-[-17.45%] w-[185.23%]" src={imgScreenshot20240422At1251} />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Sarabun:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">Natalie Borton</p>
      <div className="relative shrink-0 size-[16px]" data-name="marketplace-verified">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
          <g id="badge-with-check-mark">
            <path d={svgPaths.p2421d600} fill="#12A7EA" id="Shape" />
          </g>
        </svg>
        <div className="absolute inset-1/4" data-name="Check">
          <div className="absolute inset-[10%_0_8.75%_0]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 8 6.5" width="8">
              <path clipRule="evenodd" d={svgPaths.p1d4a4100} fill="url(#paint0_linear_0_4604)" fillRule="evenodd" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4604" x1="2.8" x2="7.06724" y1="6.5" y2="-2.09416">
                  <stop stopColor="white" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame30 />
    </div>
  );
}

function IconContainer15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="icon container">
      <div className="relative shrink-0 size-[12px]" data-name="VNext icon">
        <div className="flex flex-row justify-end size-full">
          <div className="content-stretch flex items-start justify-end relative size-full">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[2px]" data-name="sizing-l">
              <div className="absolute inset-[20.62%_28.4%_20.62%_33.18%]" data-name="L">
                <svg className="absolute block inset-0 size-full" fill="none" height="7.05" preserveAspectRatio="none" viewBox="0 0 4.61 7.05" width="4.61">
                  <path d={svgPaths.p1eb74230} fill="#121212" id="L" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame29 />
      <div className="relative shrink-0" data-name="Partner Size">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconContainer15 />
            <p className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Large</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
      <Frame23 />
      <Frame39 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[24px] items-center overflow-clip relative shrink-0 w-full">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function HighRevenuePotentialPartnersCardView() {
  return (
    <div className="bg-[#121212] relative rounded-[8px] shrink-0 w-full" data-name="High Revenue Potential Partners / Card View">
      <div aria-hidden className="absolute border border-[#818181] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
        <Frame8 />
        <Frame7 />
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e4e5e8] text-[18px] whitespace-nowrap">
        <p className="leading-[23px]">Maximize influencer marketing ROI with</p>
      </div>
      <div className="h-[23px] relative shrink-0 w-[136.296px]" data-name="image 143">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage143} />
      </div>
    </div>
  );
}

function Workflows() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="workflows">
      <Frame48 />
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#a7a7a7] text-[14px] w-[min-content]">
        <p className="leading-[18px]">Discover the right creators for your business and enhance your program with comprehensive performance insights, streamlining every step from recruitment to evolution.</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="bg-black relative rounded-[50px] shrink-0" data-name="primary">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center pb-[9px] pt-[7px] px-[15px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
              <p className="leading-[24px]">Get Started</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[608px]">
      <Workflows />
      <Frame9 />
    </div>
  );
}

function Cloud() {
  return (
    <div className="absolute contents inset-[7.37%_-1.14%_74.13%_58.27%]" style={{ containerType: "size" }} data-name="Cloud 2">
      <div className="absolute flex inset-[7.54%_-1%_74.29%_58.41%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 4">
            <svg className="absolute block inset-0 size-full" fill="none" height="22.3503" preserveAspectRatio="none" viewBox="0 0 58.764 22.3503" width="58.764">
              <path clipRule="evenodd" d={svgPaths.p18f87780} fill="white" fillRule="evenodd" id="Fill 4" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[7.37%_-1.14%_74.13%_58.27%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 4 Copy">
            <svg className="absolute block inset-0 size-full" fill="none" height="22.7612" preserveAspectRatio="none" viewBox="0 0 59.1577 22.7612" width="59.1577">
              <path clipRule="evenodd" d={svgPaths.p1858d500} fill="#595959" fillRule="evenodd" id="Fill 4 Copy" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function MasterStickersObject() {
  return (
    <div className="absolute contents inset-[7.37%_-1.14%_74.13%_58.27%]" style={{ containerType: "size" }} data-name="Master/Stickers/Object 4">
      <Cloud />
    </div>
  );
}

function Cloud1() {
  return (
    <div className="absolute contents inset-[74.27%_49.03%_3.24%_-1.14%]" data-name="Cloud 2">
      <div className="absolute inset-[74.47%_49.2%_3.44%_-0.97%]" data-name="Fill 4">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.1681" preserveAspectRatio="none" viewBox="0 0 71.4311 27.1681" width="71.4311">
          <path clipRule="evenodd" d={svgPaths.p26459f00} fill="white" fillRule="evenodd" id="Fill 4" />
        </svg>
      </div>
      <div className="absolute inset-[74.27%_49.03%_3.24%_-1.14%]" data-name="Fill 4 Copy">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.6675" preserveAspectRatio="none" viewBox="0 0 71.9097 27.6675" width="71.9097">
          <path clipRule="evenodd" d={svgPaths.p1b8c1580} fill="#595959" fillRule="evenodd" id="Fill 4 Copy" />
        </svg>
      </div>
    </div>
  );
}

function MasterStickersObject1() {
  return (
    <div className="absolute contents inset-[74.27%_49.03%_3.24%_-1.14%]" data-name="Master/Stickers/Object 5">
      <Cloud1 />
    </div>
  );
}

function TShirt() {
  return (
    <div className="absolute contents inset-[34.64%_51.44%_41.94%_15.8%]" style={{ containerType: "size" }} data-name="t-shirt">
      <div className="absolute flex inset-[34.64%_51.44%_41.94%_15.8%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(0.114599cqw,99.8929cqh)] skew-x-[0.1deg] w-[99.8854cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.458px_-21.528px] mask-size-[52.837px_49.339px] relative size-full" style={{ maskImage: `url("${imgTShirt}")` }} data-name="T-Shirt">
            <svg className="absolute block inset-0 size-full" fill="none" height="28.7725" preserveAspectRatio="none" viewBox="0 0 45.1523 28.7725" width="45.1523">
              <path clipRule="evenodd" d={svgPaths.p30d84500} fill="#F77300" fillRule="evenodd" id="T-Shirt" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.38%_56.1%_44.57%_42.01%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(1.18602cqw,99.9898cqh)] skew-x-[0.1deg] w-[98.814cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-41.625px_-29.823px] mask-size-[52.837px_49.339px] relative size-full" style={{ maskImage: `url("${imgTShirt}")` }} data-name="Fill 15">
            <svg className="absolute block inset-0 size-full" fill="none" height="17.2715" preserveAspectRatio="none" viewBox="0 0 2.58223 17.2715" width="2.58223">
              <path clipRule="evenodd" d={svgPaths.p3a3e5800} fill="#090E2B" fillRule="evenodd" id="Fill 15" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[42.82%_73.56%_44.91%_24.07%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(0.828858cqw,99.9853cqh)] skew-x-[0.1deg] w-[99.1711cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16.866px_-31.593px] mask-size-[52.837px_49.339px] relative size-full" style={{ maskImage: `url("${imgTShirt}")` }} data-name="Fill 17">
            <svg className="absolute block inset-0 size-full" fill="none" height="15.0877" preserveAspectRatio="none" viewBox="0 0 3.24349 15.0877" width="3.24349">
              <path clipRule="evenodd" d={svgPaths.p21741af0} fill="#090E2B" fillRule="evenodd" id="Fill 17" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-[8.8%_41.91%_34.41%_3.89%]" style={{ containerType: "size" }} data-name="Mask group">
      <TShirt />
    </div>
  );
}

function HeadLongHairHat() {
  return (
    <div className="absolute contents inset-[2.11%_49.97%_56.35%_2.48%]" data-name="Head/Long Hair Hat">
      <div className="absolute inset-[2.11%_62.05%_85.3%_24.38%]" data-name="Path 10">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.4869" preserveAspectRatio="none" viewBox="0 0 18.7336 15.4869" width="18.7336">
          <path clipRule="evenodd" d={svgPaths.p39d50f00} fill="#FCCC38" fillRule="evenodd" id="Path 10" />
        </svg>
      </div>
      <div className="absolute inset-[2.73%_49.97%_74.93%_14.88%]" data-name="Fill 1">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.4869" preserveAspectRatio="none" viewBox="0 0 48.5046 27.4869" width="48.5046">
          <path clipRule="evenodd" d={svgPaths.p31305900} fill="#FCCC38" fillRule="evenodd" id="Fill 1" />
        </svg>
      </div>
      <div className="absolute inset-[9.51%_53.91%_56.35%_2.48%]" data-name="Fill 3">
        <svg className="absolute block inset-0 size-full" fill="none" height="41.9898" preserveAspectRatio="none" viewBox="0 0 60.1833 41.9898" width="60.1833">
          <path clipRule="evenodd" d={svgPaths.p1c62f600} fill="#090E2B" fillRule="evenodd" id="Fill 3" />
        </svg>
      </div>
      <div className="absolute inset-[12.33%_56.68%_70.36%_26.53%]" data-name="Combined Shape">
        <svg className="absolute block inset-0 size-full" fill="none" height="21.2818" preserveAspectRatio="none" viewBox="0 0 23.1818 21.2818" width="23.1818">
          <path clipRule="evenodd" d={svgPaths.p434b800} fill="#E7B7AC" fillRule="evenodd" id="Combined Shape" />
        </svg>
      </div>
      <div className="absolute inset-[19.43%_70.55%_78.61%_27.47%]" data-name="Fill 8">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.40915" preserveAspectRatio="none" viewBox="0 0 2.7341 2.40915" width="2.7341">
          <path clipRule="evenodd" d={svgPaths.p2fbcdc40} fill="#090E2B" fillRule="evenodd" id="Fill 8" />
        </svg>
      </div>
      <div className="absolute inset-[9.51%_56%_78.97%_29.14%]" data-name="Fill 9">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.166" preserveAspectRatio="none" viewBox="0 0 20.5097 14.166" width="20.5097">
          <path clipRule="evenodd" d={svgPaths.p310d78c0} fill="#090E2B" fillRule="evenodd" id="Fill 9" />
        </svg>
      </div>
      <div className="absolute inset-[21.89%_68.81%_73.37%_26.62%]" data-name="Fill 11">
        <svg className="absolute block inset-0 size-full" fill="none" height="5.83074" preserveAspectRatio="none" viewBox="0 0 6.31634 5.83074" width="6.31634">
          <path clipRule="evenodd" d={svgPaths.p281eb600} fill="white" fillRule="evenodd" id="Fill 11" />
        </svg>
      </div>
      <div className="absolute inset-[27.58%_64.24%_70.44%_32.21%]" data-name="Fill 4">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.43151" preserveAspectRatio="none" viewBox="0 0 4.90119 2.43151" width="4.90119">
          <path clipRule="evenodd" d={svgPaths.p13ce4130} fill="#090E2B" fillRule="evenodd" id="Fill 4" />
        </svg>
      </div>
    </div>
  );
}

function Eye() {
  return (
    <div className="absolute contents inset-[16.19%_62.76%_79.39%_32.67%]" data-name="eye1">
      <div className="absolute inset-[16.19%_62.76%_82.15%_32.67%]" data-name="Fill 1">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.03361" preserveAspectRatio="none" viewBox="0 0 6.30555 2.03361" width="6.30555">
          <path clipRule="evenodd" d={svgPaths.p3ad4d100} fill="#090E2B" fillRule="evenodd" id="Fill 1" />
        </svg>
      </div>
      <div className="absolute inset-[18.59%_62.9%_79.39%_33.63%]" data-name="Fill 6">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.49525" preserveAspectRatio="none" viewBox="0 0 4.80087 2.49525" width="4.80087">
          <path clipRule="evenodd" d={svgPaths.p183acf00} fill="white" fillRule="evenodd" id="Fill 6" />
        </svg>
      </div>
      <div className="absolute inset-[18.45%_62.95%_80.24%_33.6%]" data-name="Fill 8">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.61928" preserveAspectRatio="none" viewBox="0 0 4.7604 1.61928" width="4.7604">
          <path clipRule="evenodd" d={svgPaths.p18c6c080} fill="#090E2B" fillRule="evenodd" id="Fill 8" />
        </svg>
      </div>
      <div className="absolute inset-[18.57%_63.74%_79.75%_34.48%]" data-name="Fill 10">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.06718" preserveAspectRatio="none" viewBox="0 0 2.45427 2.06718" width="2.45427">
          <path clipRule="evenodd" d={svgPaths.p26c72800} fill="#090E2B" fillRule="evenodd" id="Fill 10" />
        </svg>
      </div>
    </div>
  );
}

function Eye1() {
  return (
    <div className="absolute contents inset-[16.73%_57.68%_79.39%_39.2%]" data-name="eye2">
      <div className="absolute inset-[16.73%_57.68%_82.01%_39.2%]" data-name="Fill 4">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.54507" preserveAspectRatio="none" viewBox="0 0 4.30579 1.54507" width="4.30579">
          <path clipRule="evenodd" d={svgPaths.p20d0d180} fill="#090E2B" fillRule="evenodd" id="Fill 4" />
        </svg>
      </div>
      <div className="absolute inset-[18.78%_57.71%_79.39%_39.75%]" data-name="Fill 12">
        <svg className="absolute block inset-0 size-full" fill="none" height="2.24441" preserveAspectRatio="none" viewBox="0 0 3.50326 2.24441" width="3.50326">
          <path clipRule="evenodd" d={svgPaths.p8bbe400} fill="white" fillRule="evenodd" id="Fill 12" />
        </svg>
      </div>
      <div className="absolute inset-[18.9%_58.47%_79.72%_40.14%]" data-name="Fill 14">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.70587" preserveAspectRatio="none" viewBox="0 0 1.91824 1.70587" width="1.91824">
          <path clipRule="evenodd" d={svgPaths.p37cd03b0} fill="#090E2B" fillRule="evenodd" id="Fill 14" />
        </svg>
      </div>
      <div className="absolute inset-[18.69%_57.71%_80.16%_39.77%]" data-name="Fill 22">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.41622" preserveAspectRatio="none" viewBox="0 0 3.48356 1.41622" width="3.48356">
          <path clipRule="evenodd" d={svgPaths.p203be300} fill="#090E2B" fillRule="evenodd" id="Fill 22" />
        </svg>
      </div>
    </div>
  );
}

function ExpressionsSmile() {
  return (
    <div className="absolute contents inset-[16.19%_57.68%_73.86%_32.67%]" data-name="Expressions/Smile">
      <Eye />
      <Eye1 />
      <div className="absolute inset-[20.81%_60.16%_76.51%_38.27%]" data-name="nose">
        <svg className="absolute block inset-0 size-full" fill="none" height="3.29683" preserveAspectRatio="none" viewBox="0 0 2.15833 3.29683" width="2.15833">
          <path clipRule="evenodd" d={svgPaths.p332fd740} fill="#090E2B" fillRule="evenodd" id="nose" />
        </svg>
      </div>
      <div className="absolute inset-[24.94%_59.79%_73.86%_36.63%]" data-name="Fill 18">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.47599" preserveAspectRatio="none" viewBox="0 0 4.94408 1.47599" width="4.94408">
          <path clipRule="evenodd" d={svgPaths.p22383940} fill="#090E2B" fillRule="evenodd" id="Fill 18" />
        </svg>
      </div>
    </div>
  );
}

function Expressions() {
  return (
    <div className="absolute contents inset-[16.19%_57.68%_73.86%_32.67%]" data-name="Expressions">
      <ExpressionsSmile />
    </div>
  );
}

function GlassRoundBlack() {
  return (
    <div className="absolute contents inset-[16.17%_55.61%_76.98%_31.48%]" data-name="Glass/Round Black">
      <div className="absolute inset-[16.39%_62.12%_76.98%_31.48%]" data-name="Fill 1">
        <svg className="absolute block inset-0 size-full" fill="none" height="8.15372" preserveAspectRatio="none" viewBox="0 0 8.83262 8.15372" width="8.83262">
          <path clipRule="evenodd" d={svgPaths.p26110000} fill="#407BFF" fillRule="evenodd" id="Fill 1" />
        </svg>
      </div>
      <div className="absolute inset-[16.17%_55.61%_77.88%_38.64%]" data-name="Fill 3">
        <svg className="absolute block inset-0 size-full" fill="none" height="7.32453" preserveAspectRatio="none" viewBox="0 0 7.93439 7.32453" width="7.93439">
          <path clipRule="evenodd" d={svgPaths.pd942280} fill="#407BFF" fillRule="evenodd" id="Fill 3" />
        </svg>
      </div>
      <div className="absolute inset-[17.87%_60.89%_81.5%_37.25%]" data-name="Stroke 7">
        <svg className="absolute block inset-0 size-full" fill="none" height="0.77801" preserveAspectRatio="none" viewBox="0 0 2.57828 0.77801" width="2.57828">
          <path clipRule="evenodd" d={svgPaths.p2e7f8a00} fill="#407BFF" fillRule="evenodd" id="Stroke 7" />
        </svg>
      </div>
    </div>
  );
}

function Glass() {
  return (
    <div className="absolute contents inset-[16.17%_55.61%_76.98%_31.48%]" data-name="Glass">
      <GlassRoundBlack />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[2.11%_49.97%_56.35%_2.48%]">
      <HeadLongHairHat />
      <Expressions />
      <Glass />
    </div>
  );
}

function MasterCharacterAvatarColors() {
  return (
    <div className="absolute contents inset-[2.11%_41.91%_34.41%_2.48%]" data-name="Master/Character/Avatar [colors]">
      <div className="absolute inset-[25.03%_59.73%_60.48%_22.69%]" data-name="neck">
        <svg className="absolute block inset-0 size-full" fill="none" height="17.8277" preserveAspectRatio="none" viewBox="0 0 24.2523 17.8277" width="24.2523">
          <path clipRule="evenodd" d={svgPaths.p2de8f600} fill="#E7B7AC" fillRule="evenodd" id="neck" />
        </svg>
      </div>
      <MaskGroup />
      <Group1 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[2.11%_41.91%_34.41%_2.48%]">
      <div className="absolute inset-[8.77%_46.13%_43.96%_8.23%]">
        <svg className="absolute block inset-0 size-full" fill="none" height="58.1359" preserveAspectRatio="none" viewBox="0 0 62.9765 58.1359" width="62.9765">
          <path d={svgPaths.p28419e00} id="Ellipse 1335" stroke="url(#paint0_linear_0_4574)" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4574" x1="0" x2="62.9765" y1="29.0679" y2="29.0679">
              <stop stopColor="#F77300" />
              <stop offset="1" stopColor="#EB0987" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <MasterCharacterAvatarColors />
    </div>
  );
}

function TShirt1() {
  return (
    <div className="absolute contents inset-[79.8%_21.77%_2.3%_50.67%]" style={{ containerType: "size" }} data-name="t-shirt">
      <div className="absolute flex inset-[79.8%_21.77%_2.3%_50.67%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.273px_-23.076px] mask-size-[40.837px_38.134px] relative size-full" style={{ maskImage: `url("${imgNeck}")` }} data-name="T-Shirt">
            <svg className="absolute block inset-0 size-full" fill="none" height="22.0139" preserveAspectRatio="none" viewBox="0 0 38.027 22.0139" width="38.027">
              <path clipRule="evenodd" d={svgPaths.p3dcb36c0} fill="black" fillRule="evenodd" id="T-Shirt" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[85.6%_43.84%_2.49%_54.56%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6.643px_-30.21px] mask-size-[40.837px_38.134px] relative size-full" style={{ maskImage: `url("${imgNeck}")` }} data-name="Fill 15">
            <svg className="absolute block inset-0 size-full" fill="none" height="14.6445" preserveAspectRatio="none" viewBox="0 0 2.20027 14.6445" width="2.20027">
              <path clipRule="evenodd" d={svgPaths.pfcf9bf0} fill="#090E2B" fillRule="evenodd" id="Fill 15" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[86.81%_28.63%_2.79%_69.37%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-27.079px_-31.691px] mask-size-[40.837px_38.134px] relative size-full" style={{ maskImage: `url("${imgNeck}")` }} data-name="Fill 17">
            <svg className="absolute block inset-0 size-full" fill="none" height="12.7925" preserveAspectRatio="none" viewBox="0 0 2.75945 12.7925" width="2.75945">
              <path clipRule="evenodd" d={svgPaths.p3394e0f0} fill="#090E2B" fillRule="evenodd" id="Fill 17" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[72.75%_21.77%_2.3%_50.67%]" style={{ containerType: "size" }}>
      <div className="absolute flex inset-[72.75%_27.42%_14.96%_57.68%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-10.938px_-14.404px] mask-size-[40.837px_38.134px] relative size-full" style={{ maskImage: `url("${imgNeck}")` }} data-name="neck">
            <svg className="absolute block inset-0 size-full" fill="none" height="15.1171" preserveAspectRatio="none" viewBox="0 0 20.565 15.1171" width="20.565">
              <path clipRule="evenodd" d={svgPaths.p3ce972f1} fill="#E7B7AC" fillRule="evenodd" id="neck" />
            </svg>
          </div>
        </div>
      </div>
      <TShirt1 />
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute contents inset-[61.04%_20.66%_7.96%_49.75%]" style={{ containerType: "size" }} data-name="Mask group">
      <Group4 />
    </div>
  );
}

function HeadShortHairDark() {
  return (
    <div className="absolute contents inset-[55.79%_28.91%_21.39%_54.61%]" style={{ containerType: "size" }} data-name="Head/Short Hair Dark">
      <div className="absolute flex inset-[59.77%_29.86%_21.39%_54.95%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Combined Shape">
            <svg className="absolute block inset-0 size-full" fill="none" height="23.1696" preserveAspectRatio="none" viewBox="0 0 20.9606 23.1696" width="20.9606">
              <path clipRule="evenodd" d={svgPaths.p44aad00} fill="#E7B7AC" fillRule="evenodd" id="Combined Shape" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[69.96%_30.78%_28.72%_67.54%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 8">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.62096" preserveAspectRatio="none" viewBox="0 0 2.31693 1.62096" width="2.31693">
              <path clipRule="evenodd" d={svgPaths.p3d4ed280} fill="#090E2B" fillRule="evenodd" id="Fill 8" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[70.63%_31.72%_28.42%_67.66%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 10">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.16572" preserveAspectRatio="none" viewBox="0 0 0.856776 1.16572" width="0.856776">
              <path clipRule="evenodd" d={svgPaths.p309c3e80} fill="#090E2B" fillRule="evenodd" id="Fill 10" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[76.64%_34.8%_21.64%_61.32%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 12">
            <svg className="absolute block inset-0 size-full" fill="none" height="2.11505" preserveAspectRatio="none" viewBox="0 0 5.35711 2.11505" width="5.35711">
              <path clipRule="evenodd" d={svgPaths.pf182700} fill="#090E2B" fillRule="evenodd" id="Fill 12" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[55.79%_28.91%_28.54%_54.61%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 3">
            <svg className="absolute block inset-0 size-full" fill="none" height="19.2776" preserveAspectRatio="none" viewBox="0 0 22.7383 19.2776" width="22.7383">
              <path clipRule="evenodd" d={svgPaths.p9bc1700} fill="#090E2B" fillRule="evenodd" id="Fill 3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Head() {
  return (
    <div className="absolute contents inset-[55.79%_28.91%_21.39%_54.61%]" style={{ containerType: "size" }} data-name="Head">
      <HeadShortHairDark />
    </div>
  );
}

function ExpressionsRelaxed() {
  return (
    <div className="absolute contents inset-[66.62%_36.09%_24.66%_56.05%]" style={{ containerType: "size" }} data-name="Expressions/Relaxed">
      <div className="absolute flex inset-[73.18%_38.84%_24.66%_57.17%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 1">
            <svg className="absolute block inset-0 size-full" fill="none" height="2.66273" preserveAspectRatio="none" viewBox="0 0 5.50549 2.66273" width="5.50549">
              <path clipRule="evenodd" d={svgPaths.p2e4262f0} fill="#C88C7E" fillRule="evenodd" id="Fill 1" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[70.4%_41.17%_27.52%_57.63%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="nose">
            <svg className="absolute block inset-0 size-full" fill="none" height="2.56166" preserveAspectRatio="none" viewBox="0 0 1.6588 2.56166" width="1.6588">
              <path clipRule="evenodd" d={svgPaths.p16a2d280} fill="#090E2B" fillRule="evenodd" id="nose" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[69.09%_37.68%_29.49%_56.39%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="eye">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.74675" preserveAspectRatio="none" viewBox="0 0 8.18961 1.74675" width="8.18961">
              <path clipRule="evenodd" d={svgPaths.p3b97eff0} fill="#090E2B" fillRule="evenodd" id="eye" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[66.62%_36.09%_31.8%_56.05%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="eybrow">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.94218" preserveAspectRatio="none" viewBox="0 0 10.8363 1.94218" width="10.8363">
              <path clipRule="evenodd" d={svgPaths.p1b73ea80} fill="#090E2B" fillRule="evenodd" id="eybrow" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Expressions1() {
  return (
    <div className="absolute contents inset-[66.62%_36.09%_24.66%_56.05%]" style={{ containerType: "size" }} data-name="Expressions">
      <ExpressionsRelaxed />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[55.79%_28.91%_21.39%_54.61%]" style={{ containerType: "size" }}>
      <Head />
      <Expressions1 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[55.79%_20.66%_7.96%_49.75%]" style={{ containerType: "size" }}>
      <MaskGroup1 />
      <Group3 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[54.81%_18.21%_7.96%_46.52%]">
      <div className="absolute inset-[54.81%_18.21%_8.66%_46.52%]">
        <svg className="absolute block inset-0 size-full" fill="none" height="44.9325" preserveAspectRatio="none" viewBox="0 0 48.6738 44.9325" width="48.6738">
          <path d={svgPaths.pb201660} id="Ellipse 1336" stroke="url(#paint0_linear_0_4528)" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4528" x1="0" x2="48.6738" y1="22.4663" y2="22.4663">
              <stop stopColor="#238BDC" />
              <stop offset="1" stopColor="#D73184" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <Group5 />
    </div>
  );
}

function TShirt2() {
  return (
    <div className="absolute contents inset-[36.3%_13.59%_52.29%_71.48%]" style={{ containerType: "size" }} data-name="t-shirt">
      <div className="absolute flex inset-[36.3%_13.59%_52.29%_71.48%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-7px_-23.496px] mask-size-[33.264px_31.063px] relative size-full" style={{ maskImage: `url("${imgNeck1}")` }} data-name="T-Shirt">
            <svg className="absolute block inset-0 size-full" fill="none" height="14.0354" preserveAspectRatio="none" viewBox="0 0 20.6131 14.0354" width="20.6131">
              <path clipRule="evenodd" d={svgPaths.p1e0fa900} fill="#FCCC38" fillRule="evenodd" id="T-Shirt" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[40%_27.15%_52.41%_71.86%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-7.536px_-28.044px] mask-size-[33.264px_31.063px] relative size-full" style={{ maskImage: `url("${imgNeck1}")` }} data-name="Fill 15">
            <svg className="absolute block inset-0 size-full" fill="none" height="9.33693" preserveAspectRatio="none" viewBox="0 0 1.35273 9.33693" width="1.35273">
              <path clipRule="evenodd" d={svgPaths.p14308f00} fill="#090E2B" fillRule="evenodd" id="Fill 15" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[40.76%_17.8%_52.61%_80.97%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-20.101px_-28.988px] mask-size-[33.264px_31.063px] relative size-full" style={{ maskImage: `url("${imgNeck1}")` }} data-name="Fill 17">
            <svg className="absolute block inset-0 size-full" fill="none" height="8.15613" preserveAspectRatio="none" viewBox="0 0 1.69651 8.15613" width="1.69651">
              <path clipRule="evenodd" d={svgPaths.p14a6d000} fill="#090E2B" fillRule="evenodd" id="Fill 17" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function MasterCharacterAvatarColors1() {
  return (
    <div className="absolute contents inset-[31.8%_13.59%_52.29%_71.48%]" style={{ containerType: "size" }} data-name="Master/Character/Avatar [colors]">
      <div className="absolute flex inset-[31.8%_17.06%_60.36%_73.78%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-10.177px_-17.966px] mask-size-[33.264px_31.063px] relative size-full" style={{ maskImage: `url("${imgNeck1}")` }} data-name="neck">
            <svg className="absolute block inset-0 size-full" fill="none" height="9.63825" preserveAspectRatio="none" viewBox="0 0 12.6434 9.63825" width="12.6434">
              <path clipRule="evenodd" d={svgPaths.p2c27ed80} fill="#E7B7AC" fillRule="evenodd" id="neck" />
            </svg>
          </div>
        </div>
      </div>
      <TShirt2 />
    </div>
  );
}

function AlluraAvatarColors() {
  return (
    <div className="absolute contents inset-[31.8%_13.59%_52.29%_71.48%]" style={{ containerType: "size" }} data-name="Allura Avatar [colors]">
      <MasterCharacterAvatarColors1 />
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="absolute contents inset-[15.34%_7.72%_55.69%_64.63%]" data-name="Mask group">
      <AlluraAvatarColors />
    </div>
  );
}

function HeadPonytailDark() {
  return (
    <div className="absolute contents inset-[14.42%_13.79%_64.67%_71.28%]" style={{ containerType: "size" }} data-name="Head/Ponytail Dark">
      <div className="absolute flex inset-[20.43%_18.15%_64.67%_71.31%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Combined Shape">
            <svg className="absolute block inset-0 size-full" fill="none" height="18.3266" preserveAspectRatio="none" viewBox="0 0 14.55 18.3266" width="14.55">
              <path clipRule="evenodd" d={svgPaths.p302d4a00} fill="#E7B7AC" fillRule="evenodd" id="Combined Shape" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[14.42%_13.79%_69.87%_71.28%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 3">
            <svg className="absolute block inset-0 size-full" fill="none" height="19.3288" preserveAspectRatio="none" viewBox="0 0 20.6098 19.3288" width="20.6098">
              <path clipRule="evenodd" d={svgPaths.p19f0e240} fill="#090E2B" fillRule="evenodd" id="Fill 3" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[18.33%_19.99%_79.89%_77.25%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 6">
            <svg className="absolute block inset-0 size-full" fill="none" height="2.18297" preserveAspectRatio="none" viewBox="0 0 3.81235 2.18297" width="3.81235">
              <path clipRule="evenodd" d={svgPaths.p22554380} fill="#407BFF" fillRule="evenodd" id="Fill 6" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[29%_18.67%_69.78%_80.18%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 10">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.50243" preserveAspectRatio="none" viewBox="0 0 1.5913 1.50243" width="1.5913">
              <path clipRule="evenodd" d={svgPaths.p93f3380} fill="#090E2B" fillRule="evenodd" id="Fill 10" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[33.35%_22.02%_65.06%_75.89%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 12">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.95667" preserveAspectRatio="none" viewBox="0 0 2.8902 1.95667" width="2.8902">
              <path clipRule="evenodd" d={svgPaths.p23590500} fill="#090E2B" fillRule="evenodd" id="Fill 12" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Head1() {
  return (
    <div className="absolute contents inset-[14.42%_13.79%_64.67%_71.28%]" style={{ containerType: "size" }} data-name="Head">
      <HeadPonytailDark />
    </div>
  );
}

function Eye2() {
  return (
    <div className="absolute contents inset-[26.06%_22.28%_71.21%_74.99%]" style={{ containerType: "size" }} data-name="eye1">
      <div className="absolute flex inset-[26.06%_22.28%_72.92%_74.99%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 1">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.25959" preserveAspectRatio="none" viewBox="0 0 3.76606 1.25959" width="3.76606">
              <path clipRule="evenodd" d={svgPaths.p383abc80} fill="#090E2B" fillRule="evenodd" id="Fill 1" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[27.54%_22.85%_71.21%_75.08%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 6">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.54551" preserveAspectRatio="none" viewBox="0 0 2.86737 1.54551" width="2.86737">
              <path clipRule="evenodd" d={svgPaths.p2a58a680} fill="white" fillRule="evenodd" id="Fill 6" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[27.45%_22.83%_71.73%_75.11%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 8">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.00295" preserveAspectRatio="none" viewBox="0 0 2.8432 1.00295" width="2.8432">
              <path clipRule="evenodd" d={svgPaths.pd31500} fill="#090E2B" fillRule="evenodd" id="Fill 8" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[27.53%_23.36%_71.43%_75.58%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 10">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.28037" preserveAspectRatio="none" viewBox="0 0 1.46584 1.28037" width="1.46584">
              <path clipRule="evenodd" d={svgPaths.p9618a00} fill="#090E2B" fillRule="evenodd" id="Fill 10" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Eye3() {
  return (
    <div className="absolute contents inset-[26.39%_26.18%_71.21%_71.96%]" style={{ containerType: "size" }} data-name="eye2">
      <div className="absolute flex inset-[26.39%_26.18%_72.83%_71.96%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 4">
            <svg className="absolute block inset-0 size-full" fill="none" height="0.956993" preserveAspectRatio="none" viewBox="0 0 2.5717 0.956993" width="2.5717">
              <path clipRule="evenodd" d={svgPaths.pe181500} fill="#090E2B" fillRule="evenodd" id="Fill 4" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[27.66%_26.5%_71.21%_71.98%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 12">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.39015" preserveAspectRatio="none" viewBox="0 0 2.09238 1.39015" width="2.09238">
              <path clipRule="evenodd" d={svgPaths.p2a43c980} fill="white" fillRule="evenodd" id="Fill 12" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[27.73%_26.74%_71.41%_72.43%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 14">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.05658" preserveAspectRatio="none" viewBox="0 0 1.14569 1.05658" width="1.14569">
              <path clipRule="evenodd" d={svgPaths.p1978ed00} fill="#090E2B" fillRule="evenodd" id="Fill 14" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[27.6%_26.52%_71.69%_71.98%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 22">
            <svg className="absolute block inset-0 size-full" fill="none" height="0.877178" preserveAspectRatio="none" viewBox="0 0 2.08062 0.877178" width="2.08062">
              <path clipRule="evenodd" d={svgPaths.p50b4b00} fill="#090E2B" fillRule="evenodd" id="Fill 22" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpressionsHappy() {
  return (
    <div className="absolute contents inset-[26.06%_22.28%_67.57%_71.96%]" style={{ containerType: "size" }} data-name="Expressions/Happy">
      <Eye2 />
      <Eye3 />
      <div className="absolute flex inset-[31.24%_24.66%_67.57%_73.15%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="Fill 18">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.4598" preserveAspectRatio="none" viewBox="0 0 3.02681 1.4598" width="3.02681">
              <path clipRule="evenodd" d={svgPaths.p2e076c00} fill="#090E2B" fillRule="evenodd" id="Fill 18" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[29.25%_25.78%_69.35%_73.42%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
          <div className="relative size-full" data-name="nose">
            <svg className="absolute block inset-0 size-full" fill="none" height="1.72362" preserveAspectRatio="none" viewBox="0 0 1.10505 1.72362" width="1.10505">
              <path clipRule="evenodd" d={svgPaths.p39416c00} fill="#090E2B" fillRule="evenodd" id="nose" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Expressions2() {
  return (
    <div className="absolute contents inset-[26.06%_22.28%_67.57%_71.96%]" style={{ containerType: "size" }} data-name="Expressions">
      <ExpressionsHappy />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[14.42%_13.79%_64.67%_71.28%]">
      <Head1 />
      <Expressions2 />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[14.42%_7.72%_55.69%_64.63%]">
      <div className="absolute inset-[22.3%_11.59%_57.39%_68.54%]">
        <svg className="absolute block inset-0 size-full" fill="none" height="24.9826" preserveAspectRatio="none" viewBox="0 0 27.4197 24.9826" width="27.4197">
          <path d={svgPaths.p18bdb700} id="Ellipse 1337" stroke="#238BDC" />
        </svg>
      </div>
      <MaskGroup2 />
      <Group2 />
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[2.11%_-1.14%_3.24%_-1.14%]">
      <MasterStickersObject />
      <MasterStickersObject1 />
      <Group9 />
      <Group10 />
      <Group11 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="flex flex-row items-center self-stretch">
      <div className="h-full overflow-clip relative shrink-0 w-[138px]">
        <Group12 />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#292929] relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden className="absolute border border-[#818181] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center pl-[24px] pr-[64px] py-[20px] relative size-full">
          <Frame10 />
          <Frame40 />
          <div className="absolute h-[32px] max-w-[32px] min-w-[32px] right-[16px] rounded-[9999px] top-[16px]" data-name="Tertiary Icon Button">
            <div className="flex flex-row items-center justify-center max-w-[inherit] min-w-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center justify-center max-w-[inherit] min-w-[inherit] px-[16px] relative size-full">
                <div className="relative shrink-0" data-name="Icon Container">
                  <div className="content-stretch flex items-start relative size-full">
                    <div className="relative shrink-0 size-[16px]" data-name="triple-dots-horizontal">
                      <div className="absolute inset-[37.5%_0.02%_37.5%_0]" data-name="triple dot">
                        <svg className="absolute block inset-0 size-full" fill="none" height="4" preserveAspectRatio="none" viewBox="0 0 15.9962 4" width="15.9962">
                          <g id="triple dot">
                            <path clipRule="evenodd" d={svgPaths.p22020400} fill="white" fillRule="evenodd" />
                            <path clipRule="evenodd" d={svgPaths.p299ac9c0} fill="white" fillRule="evenodd" />
                            <path clipRule="evenodd" d={svgPaths.p1ad8e380} fill="white" fillRule="evenodd" />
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
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center py-[48px] relative shrink-0 w-[864px]">
      <p className="[word-break:break-word] capitalize font-['Sarabun:Bold',sans-serif] leading-[33px] min-w-full not-italic relative shrink-0 text-[26px] text-white w-[min-content]">Welcome back, Christine</p>
      <Campaigns />
      <Frame52 />
      <Frame53 />
      <HighRevenuePotentialPartnersCardView />
      <Frame18 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="-translate-y-1/2 absolute bg-[#121212] content-stretch flex flex-col h-[1405px] items-center right-0 top-[calc(50%+32px)] w-[1124px]">
      <Frame34 />
    </div>
  );
}

function AskImpactBubble() {
  return (
    <div className="absolute left-[1368px] size-[48px] top-[1403px]" data-name="ask impact bubble 7">
      <svg className="absolute block inset-0 size-full" fill="none" height="48" preserveAspectRatio="none" viewBox="0 0 48 48" width="48">
        <g id="ask impact bubble 7">
          <rect fill="black" fillOpacity="0.01" height="47" rx="23.5" width="47" x="0.5" y="0.5" />
          <rect height="47" rx="23.5" stroke="url(#paint0_linear_0_4451)" width="47" x="0.5" y="0.5" />
          <circle cx="24" cy="24" fill="url(#paint1_linear_0_4451)" id="Ellipse 1534" r="20" />
          <g id="Mask group">
            <mask height="40" id="mask0_0_4451" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="40" x="4" y="4">
              <circle cx="24" cy="24" fill="url(#paint2_linear_0_4451)" id="Ellipse 1535" r="20" />
            </mask>
            <g mask="url(#mask0_0_4451)">
              <circle cx="55.502" cy="37.5027" fill="url(#paint3_linear_0_4451)" id="Ellipse 117" opacity="0.8" r="34" transform="rotate(143.919 55.502 37.5027)" />
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p11228e00} fill="white" fillRule="evenodd" />
                <path d={svgPaths.p197ff100} fill="white" />
                <path clipRule="evenodd" d={svgPaths.p18c76180} fill="white" fillRule="evenodd" />
                <path d={svgPaths.p3209580} fill="white" />
                <path d={svgPaths.pd2a7100} fill="white" />
              </g>
            </g>
          </g>
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_4451" x1="0" x2="48" y1="24" y2="24">
            <stop offset="0.2" stopColor="#625DF5" />
            <stop offset="1" stopColor="#06D1A3" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_0_4451" x1="4" x2="44" y1="24" y2="24">
            <stop offset="0.2" stopColor="#625DF5" />
            <stop offset="1" stopColor="#06D1A3" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_0_4451" x1="4" x2="44" y1="24" y2="24">
            <stop offset="0.2" stopColor="#625DF5" />
            <stop offset="1" stopColor="#06D1A3" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_0_4451" x1="45.502" x2="33.002" y1="47.0027" y2="59.5027">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function DashboardDefaultByPartner() {
  return (
    <div className="bg-[#121212] overflow-clip relative rounded-[8px] size-full" data-name="Dashboard - Default By Partner">
      <NavExpanded />
      <Frame47 />
      <AskImpactBubble />
    </div>
  );
}