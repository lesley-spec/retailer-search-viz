import svgPaths from "./svg-lyn4mut6v6";
import imgPartnerProfilePicture from "./d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgPage1 from "./2b80f3837e159fcceaad3675b212a8c15f62f7e5.png";

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Title">
      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="ask impact">
        <div className="relative shrink-0 size-[16px]" data-name="impact AI logo">
          <div className="absolute inset-[1.79%_0]" data-name="sparkle">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15.4281">
              <g id="sparkle">
                <path d={svgPaths.p3e48f100} fill="var(--fill-0, #625DF5)" />
                <path d={svgPaths.p6cf9500} fill="var(--fill-0, #625DF5)" />
              </g>
            </svg>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['Sarabun:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">ask impact</p>
        </div>
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0 w-[247.5px]" data-name="Buttons">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="relative shrink-0 size-[16px]" data-name="Nav-help">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p22921500} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Button">
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="new-chat">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="Vector">
                <path d={svgPaths.p3674cd00} fill="var(--fill-0, #25282F)" />
                <path d={svgPaths.p2dc9480} fill="var(--fill-0, #25282F)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Button">
        <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="expanded">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15.9999">
              <g id="Vector">
                <path d={svgPaths.pef08d00} fill="var(--fill-0, #25282F)" />
                <path d={svgPaths.pdc24100} fill="var(--fill-0, #25282F)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[10px] items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Close button">
        <div className="content-stretch flex items-start relative shrink-0 size-[12px]" data-name="VNext icon">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-name="X - thin">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p1d40f000} fill="var(--fill-0, #25282F)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AskImpactChatHeader() {
  return (
    <div className="relative shrink-0 w-full" data-name="ask impact/Chat Header">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] relative size-full">
          <Title />
          <Buttons />
        </div>
      </div>
    </div>
  );
}

function InputText() {
  return (
    <div className="bg-[#f0f1f3] content-stretch flex items-center max-w-[355px] p-[16px] relative rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] shrink-0 w-[303px]" data-name="Input text">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#25282f] text-[14px]">
        <p className="leading-[24px]">Build a dashboard of my top performing partners</p>
      </div>
    </div>
  );
}

function UserInput() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-end relative shrink-0 w-full" data-name="User input">
      <InputText />
      <div className="content-stretch flex items-center overflow-clip relative rounded-[9999px] shrink-0 size-[32px]" data-name="Partner avatar">
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Partner Profile Picture">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPartnerProfilePicture} />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[16px] shrink-0">
      <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#25282f] text-[14px] w-[470px]">
        <p className="leading-[24px]">I have created your dashboard. Here is a sneak peak. View the dashboard and make edits or ask me to help you refine the report.</p>
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px relative w-full" data-name="Main">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[470px]" data-name="ask impact/User Query">
        <UserInput />
      </div>
      <Frame />
      <div className="aspect-[470/244] pointer-events-none relative rounded-[8px] shrink-0 w-full" data-name="Page 1">
        <div className="absolute inset-0 overflow-hidden rounded-[8px]">
          <img alt="" className="absolute h-[166.99%] left-0 max-w-none top-0 w-full" src={imgPage1} />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 rounded-[8px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[330px]" data-name="Button Group">
        <div className="bg-[#1d66de] content-stretch flex gap-[8px] h-[40px] items-center justify-center min-w-[65px] px-[16px] relative rounded-[9999px] shrink-0 w-[138px]" data-name="Primary Button">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[14px] text-center text-white">
            <p className="leading-[19px]">View Dashboard</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Ask impact/Response Actions mvp">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Feedback">
          <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
            <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icon Container">
              <div className="flex-[1_0_0] min-w-px overflow-clip relative self-stretch" data-name="thumbs-up-outline">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[13.299px] left-[calc(50%-0.3px)] top-[calc(50%-0.35px)] w-[15.4px]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4003 13.2995">
                    <path d={svgPaths.p3eb15f00} fill="var(--fill-0, #25282F)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
            <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
              <div className="relative shrink-0 size-[16px]" data-name="thumbs-down-outline">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[13.3px] left-[calc(50%-0.3px)] top-[calc(50%-0.35px)] w-[15.4px]" data-name="Vector (Stroke)">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4003 13.3003">
                    <path d={svgPaths.pce7e600} fill="var(--fill-0, #25282F)" id="Vector (Stroke)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[8px] items-center justify-center min-w-[32px] px-[16px] relative rounded-[9999px] shrink-0 size-[32px]" data-name="Tertiary Icon Button">
          <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
            <div className="relative shrink-0 size-[16px]" data-name="ai-insights">
              <div className="absolute h-[16.25px] left-[1.75px] top-0 w-[14.25px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.2501 16.2502">
                  <g id="Vector">
                    <path d={svgPaths.p1f556df2} fill="var(--fill-0, #25282F)" />
                    <path d={svgPaths.p224f4100} fill="var(--fill-0, #25282F)" />
                    <path d={svgPaths.p279ae380} fill="var(--fill-0, #25282F)" />
                    <path d={svgPaths.p2cc52f00} fill="var(--fill-0, #25282F)" />
                    <path d={svgPaths.p32d01c00} fill="var(--fill-0, #25282F)" />
                    <path d={svgPaths.pece9a00} fill="var(--fill-0, #25282F)" />
                    <path d={svgPaths.p1018f000} fill="var(--fill-0, #25282F)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionsBar() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Actions bar">
      <div className="bg-[#d2e0f8] content-stretch flex gap-[8px] items-center justify-center min-w-[40px] px-[16px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Primary Icon Button">
        <div className="content-stretch flex items-start relative shrink-0" data-name="Icon Container">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="arrow-up">
            <div className="absolute flex inset-[0_9.37%_0_9.38%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="-scale-x-100 flex-none h-[100cqw] rotate-90 w-[100cqh]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 13">
                    <path d={svgPaths.p38205e80} fill="var(--fill-0, #A0B4D8)" id="Vector" />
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

function AskInput() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Ask input">
      <div aria-hidden="true" className="absolute border border-[#8a959d] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start justify-center p-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Sarabun:Regular',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#a7a7a7] text-[14px] w-[461px]">
            <p className="leading-[24px]">Ask me anything...</p>
          </div>
          <ActionsBar />
        </div>
      </div>
    </div>
  );
}

function MainContainer() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[778px] items-start overflow-clip p-[16px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[502px]" data-name="Main Container">
      <AskImpactChatHeader />
      <Main />
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="ask impact/Chat Input">
        <AskInput />
        <div className="content-stretch flex items-center justify-center py-[8px] relative shrink-0 w-full" data-name="AI Response Transparency">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Mulish:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#606672] text-[0px] text-center">
            <p className="text-[12px]">
              <span className="leading-[15px]">{`This feature is powered by AI and can make mistakes. `}</span>
              <span className="[word-break:break-word] font-['Sarabun:Regular',sans-serif] leading-[15px] not-italic">Check important info</span>
              <span className="leading-[15px]">{` and `}</span>
              <span className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Sarabun:Bold',sans-serif] leading-[15px] not-italic underline">share feedback</span>
              <span className="leading-[15px]">{` to help us improve. `}</span>
              <span className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Sarabun:Bold',sans-serif] leading-[15px] not-italic underline">Learn more</span>
              <span className="leading-[15px]">{` about features, best practices and tips & tricks.`}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AskImpact() {
  return (
    <div className="bg-[rgba(0,0,0,0)] relative rounded-[16px] size-full" data-name="ask impact">
      <div className="content-stretch flex items-start overflow-clip pt-[16px] px-[16px] relative rounded-[inherit] size-full">
        <MainContainer />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#625df5] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}