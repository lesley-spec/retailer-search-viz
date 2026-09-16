import svgPaths from "./svg-4wrmt235rl";

function Title() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Title">
      <p className="capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[#25282f] text-[16px]">Trend Over Time</p>
      <div className="h-[32px] relative rounded-[8px] shrink-0" data-name="Select Input">
        <div className="content-stretch flex gap-[8px] h-full items-center overflow-clip px-[12px] py-[3px] relative rounded-[inherit]">
          <div className="flex flex-col font-['Sarabun:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#25282f] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[18px] overflow-hidden text-ellipsis">Products Sold</p>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 size-[10px]" data-name="VNext icon">
            <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="arrow-down">
              <div className="absolute inset-[25.39%_0_14.61%_0]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99985 5.99985">
                  <path d={svgPaths.pc248880} fill="var(--fill-0, #25282F)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    </div>
  );
}

function DotContainer() {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <circle cx="3" cy="7.5" fill="var(--fill-0, #1D66DE)" id="Color" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#25282f] text-[12px] whitespace-nowrap">Products Sold</p>
    </div>
  );
}

function Chart() {
  return (
    <div className="absolute inset-[0_1px_41px_0]" data-name="Chart">
      <div className="absolute bottom-[0.31px] content-stretch flex gap-[8px] h-[12px] items-center justify-center left-px right-px" data-name="y axis + chart line">
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#25282f] text-[11px] text-right w-[32px]">0</p>
        <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 930 1">
              <line id="Chart line" stroke="var(--stroke-0, #E0E9F0)" x2="930" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] h-[12px] items-center justify-center left-px right-px top-[calc(50%+6.19px)]" data-name="y axis + chart line">
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#25282f] text-[11px] text-right w-[32px]">10</p>
        <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 930 1">
              <line id="Chart line" stroke="var(--stroke-0, #E0E9F0)" x2="930" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[8px] h-[12px] items-center justify-center left-px right-px top-[0.69px]" data-name="y axis + chart line">
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[#25282f] text-[11px] text-right w-[32px]">20</p>
        <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 930 1">
              <line id="Chart line" stroke="var(--stroke-0, #E0E9F0)" x2="930" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute inset-[21.23%_0.5px_1.71%_40.5px]" data-name="areaChart">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 931 216.524">
          <path clipRule="evenodd" d={svgPaths.p62b4e00} fill="var(--fill-0, #1D66DE)" fillRule="evenodd" id="areaChart" />
        </svg>
      </div>
    </div>
  );
}

function Area() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Area">
      <div className="-translate-x-1/2 absolute bottom-[0.31px] content-stretch flex gap-[16px] items-start justify-center left-[calc(50%-2px)]" data-name="Legend Group">
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Legend">
          <DotContainer />
          <Label />
        </div>
      </div>
      <Chart />
      <div className="absolute bottom-[23.91px] content-stretch flex font-['Sarabun:Regular',sans-serif] h-[14px] items-center justify-between leading-[normal] left-[41.48px] not-italic right-[1.52px] text-[#25282f] text-[11px] whitespace-nowrap" data-name="X-axis">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-ellipsis">Dec 01</p>
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-ellipsis text-right">Feb 28</p>
      </div>
    </div>
  );
}

export default function Widget() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="Widget">
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <Title />
        <Area />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}