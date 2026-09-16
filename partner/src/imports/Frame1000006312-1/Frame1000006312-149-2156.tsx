function Title() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-start min-h-px min-w-px relative" data-name="Title">
      <p className="capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[#121212] text-[16px]">{`Campaign Efficiency `}</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[51px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51 20">
        <g id="Frame 1000006798">
          <circle cx="5" cy="10" fill="var(--fill-0, #0077DB)" id="bubble4" r="4.5" stroke="var(--stroke-0, #0077DB)" />
          <circle cx="20.5" cy="10" fill="var(--fill-0, #0077DB)" id="bubble4_2" r="7" stroke="var(--stroke-0, #0077DB)" />
          <circle cx="41" cy="10" fill="var(--fill-0, #0077DB)" id="bubble3" r="9.5" stroke="var(--stroke-0, #0077DB)" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#606672] text-[11px] whitespace-nowrap">$0</p>
      <Frame1 />
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#606672] text-[11px] whitespace-nowrap">$30K</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#606672] text-[11px] whitespace-nowrap">Action Earnings</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end pr-[18px] relative w-full">
          <Frame2 />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Title />
      <Frame4 />
    </div>
  );
}

function YAxis() {
  return (
    <div className="content-stretch flex flex-col h-full items-end justify-between px-[4px] relative shrink-0" data-name="yAxis">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#757575] text-[11px] whitespace-nowrap">$10</p>
      <div className="flex h-[19px] items-center justify-center relative shrink-0 w-[14px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative text-[#757575] text-[11px] whitespace-nowrap">EPC</p>
        </div>
      </div>
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#757575] text-[11px] whitespace-nowrap">$0</p>
    </div>
  );
}

function XLines() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start justify-between pl-px pr-[8px] py-[6px]" data-name="xLines">
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0.17%_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 601 1">
            <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="602" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0.17%_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 601 1">
            <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="602" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0.17%_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 601 1">
            <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="602" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0.17%_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 601 1">
            <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="602" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 602 1">
            <line id="Line" stroke="var(--stroke-0, #F2F3F4)" x2="602" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function YLines() {
  return (
    <div className="absolute content-stretch flex inset-0 items-start justify-between pl-px pr-[8px] py-[6px]" data-name="yLines">
      <div className="flex h-0 items-center justify-center relative self-center shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #F2F3F4)" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-0 items-center justify-center relative self-center shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-0 items-center justify-center relative self-center shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-0 items-center justify-center relative self-center shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 259 1">
                <line id="Line" stroke="var(--stroke-0, #F2F3F4)" strokeDasharray="2" x2="259" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-0 items-center justify-center relative self-center shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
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
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.7806 10.7806">
          <circle cx="5.39031" cy="5.39031" fill="var(--fill-0, #0077DB)" id="bubble0" r="4.89031" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[87.34%] right-[5.34%] top-[calc(50%+8.97px)]" data-name="bubble1">
        <div className="absolute inset-[-6.8%_-9.07%_-11.34%_-9.07%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52.1026 52.1026">
            <g filter="url(#filter0_d_149_1976)" id="bubble1">
              <circle cx="26.0513" cy="25.0513" fill="var(--fill-0, #0077DB)" r="22.0513" />
              <circle cx="26.0513" cy="25.0513" r="21.5513" stroke="var(--stroke-0, #0077DB)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="52.1026" id="filter0_d_149_1976" width="52.1026" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_149_1976" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_149_1976" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[27.27%] right-[71.27%] top-[calc(50%+99.87px)]" data-name="bubble2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.82051 8.82051">
          <circle cx="4.41026" cy="4.41026" fill="var(--fill-0, #0077DB)" id="bubble2" r="3.91026" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[19.4%] right-[75.4%] top-[calc(50%-45.57px)]" data-name="bubble3">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.3618 31.3618">
          <circle cx="15.6809" cy="15.6809" fill="var(--fill-0, #0077DB)" id="bubble3" r="15.1809" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[8.58%] right-[88.58%] top-[calc(50%-97.08px)]" data-name="bubble4">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.151 17.151">
          <circle cx="8.5755" cy="8.5755" fill="var(--fill-0, #0077DB)" id="bubble4" r="8.0755" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[61.87%] right-[31.87%] top-[calc(50%+24.12px)]" data-name="bubble5">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.7322 37.7322">
          <circle cx="18.8661" cy="18.8661" fill="var(--fill-0, #0077DB)" id="bubble5" r="18.3661" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[65.82%] right-[31.82%] top-[calc(50%+72.6px)]" data-name="bubble6">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.2108 14.2108">
          <circle cx="7.10541" cy="7.10541" fill="var(--fill-0, #0077DB)" id="bubble6" r="6.60541" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[81.03%] right-[13.03%] top-[calc(50%-57.69px)]" data-name="bubble7">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.7721 35.7721">
          <circle cx="17.886" cy="17.886" fill="var(--fill-0, #0077DB)" id="bubble7" r="17.386" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[93.15%] right-[5.15%] top-[calc(50%-110.32px)]" data-name="bubble8">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2906 10.2906">
          <circle cx="5.1453" cy="5.1453" fill="var(--fill-0, #0077DB)" id="bubble8" r="4.6453" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[11.58%] right-[85.58%] top-[calc(50%+102.13px)]" data-name="bubble9">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.151 17.151">
          <circle cx="8.5755" cy="8.5755" fill="var(--fill-0, #0077DB)" id="bubble4" r="8.0755" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[72.62%] right-[20.62%] top-[calc(50%+81.69px)]" data-name="bubble10">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.6724 40.6724">
          <circle cx="20.3362" cy="20.3362" fill="var(--fill-0, #0077DB)" id="bubble10" r="19.8362" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[23.9%] right-[75.29%] top-[calc(50%+33.5px)]" data-name="bubble0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.92635 4.92635">
          <circle cx="2.46318" cy="2.46318" fill="var(--fill-0, #0077DB)" id="bubble0" r="1.96318" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[52.7%] right-[43.7%] top-[calc(50%+33.5px)]" data-name="bubble1">
        <div className="absolute inset-[-13.84%_-18.45%_-23.07%_-18.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.6759 29.6759">
            <g filter="url(#filter0_d_149_1960)" id="bubble1">
              <circle cx="14.838" cy="13.838" fill="var(--fill-0, #0077DB)" r="10.838" />
              <circle cx="14.838" cy="13.838" r="10.338" stroke="var(--stroke-0, #0077DB)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="29.6759" id="filter0_d_149_1960" width="29.6759" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_149_1960" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_149_1960" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[22.42%] right-[76.92%] top-[calc(50%+79px)]" data-name="bubble2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.94108 3.94108">
          <circle cx="1.97054" cy="1.97054" fill="var(--fill-0, #0077DB)" id="bubble2" r="1.47054" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[18.49%] right-[78.89%] top-[calc(50%+5.5px)]" data-name="bubble3">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7643 15.7643">
          <circle cx="7.88216" cy="7.88216" fill="var(--fill-0, #0077DB)" id="bubble3" r="7.38216" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[12.93%] right-[85.6%] top-[calc(50%-20px)]" data-name="bubble4">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.86743 8.86743">
          <circle cx="4.43372" cy="4.43372" fill="var(--fill-0, #0077DB)" id="bubble4" r="3.93372" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[39.77%] right-[56.96%] top-[calc(50%+41px)]" data-name="bubble5">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7054 19.7054">
          <circle cx="9.8527" cy="9.8527" fill="var(--fill-0, #0077DB)" id="bubble5" r="9.3527" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[41.9%] right-[56.96%] top-[calc(50%+65.5px)]" data-name="bubble6">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.89689 6.89689">
          <circle cx="3.44845" cy="3.44845" fill="var(--fill-0, #0077DB)" id="bubble6" r="2.94845" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[49.43%] right-[47.46%] top-[calc(50%-0.5px)]" data-name="bubble7">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7201 18.7201">
          <circle cx="9.36007" cy="9.36007" fill="var(--fill-0, #0077DB)" id="bubble7" r="8.86007" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[55.65%] right-[43.54%] top-[calc(50%-27px)]" data-name="bubble8">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.92635 4.92635">
          <circle cx="2.46318" cy="2.46318" fill="var(--fill-0, #0077DB)" id="bubble8" r="1.96318" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[14.57%] right-[84.12%] top-[calc(50%+80px)]" data-name="bubble9">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.88216 7.88216">
          <circle cx="3.94108" cy="3.94108" fill="var(--fill-0, #0077DB)" id="bubble9" r="3.44108" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[45.34%] right-[51.39%] top-[calc(50%+70px)]" data-name="bubble10">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7054 19.7054">
          <circle cx="9.8527" cy="9.8527" fill="var(--fill-0, #0077DB)" id="bubble10" r="9.3527" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[33.39%] right-[65.79%] top-[calc(50%-33.5px)]" data-name="bubble0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.92635 4.92635">
          <circle cx="2.46318" cy="2.46318" fill="var(--fill-0, #0077DB)" id="bubble0" r="1.96318" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[62.19%] right-[34.21%] top-[calc(50%-33.5px)]" data-name="bubble1">
        <div className="absolute inset-[-13.84%_-18.45%_-23.07%_-18.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.6759 29.6759">
            <g filter="url(#filter0_d_149_1960)" id="bubble1">
              <circle cx="14.838" cy="13.838" fill="var(--fill-0, #0077DB)" r="10.838" />
              <circle cx="14.838" cy="13.838" r="10.338" stroke="var(--stroke-0, #0077DB)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="29.6759" id="filter0_d_149_1960" width="29.6759" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_149_1960" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_149_1960" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[31.91%] right-[67.43%] top-[calc(50%+12px)]" data-name="bubble2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.94108 3.94108">
          <circle cx="1.97054" cy="1.97054" fill="var(--fill-0, #0077DB)" id="bubble2" r="1.47054" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[27.99%] right-[69.39%] top-[calc(50%-61.5px)]" data-name="bubble3">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7643 15.7643">
          <circle cx="7.88216" cy="7.88216" fill="var(--fill-0, #0077DB)" id="bubble3" r="7.38216" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[22.42%] right-[76.1%] top-[calc(50%-87px)]" data-name="bubble4">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.86743 8.86743">
          <circle cx="4.43372" cy="4.43372" fill="var(--fill-0, #0077DB)" id="bubble4" r="3.93372" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[49.26%] right-[47.46%] top-[calc(50%-26px)]" data-name="bubble5">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7054 19.7054">
          <circle cx="9.8527" cy="9.8527" fill="var(--fill-0, #0077DB)" id="bubble5" r="9.3527" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[51.39%] right-[47.46%] top-[calc(50%-1.5px)]" data-name="bubble6">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.89689 6.89689">
          <circle cx="3.44845" cy="3.44845" fill="var(--fill-0, #0077DB)" id="bubble6" r="2.94845" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[58.92%] right-[37.97%] top-[calc(50%-67.5px)]" data-name="bubble7">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7201 18.7201">
          <circle cx="9.36007" cy="9.36007" fill="var(--fill-0, #0077DB)" id="bubble7" r="8.86007" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[65.14%] right-[34.04%] top-[calc(50%-94px)]" data-name="bubble8">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.92635 4.92635">
          <circle cx="2.46318" cy="2.46318" fill="var(--fill-0, #0077DB)" id="bubble8" r="1.96318" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[24.06%] right-[74.63%] top-[calc(50%+13px)]" data-name="bubble9">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.88216 7.88216">
          <circle cx="3.94108" cy="3.94108" fill="var(--fill-0, #0077DB)" id="bubble9" r="3.44108" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[54.83%] right-[41.9%] top-[calc(50%+3px)]" data-name="bubble10">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7054 19.7054">
          <circle cx="9.8527" cy="9.8527" fill="var(--fill-0, #0077DB)" id="bubble10" r="9.3527" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.777777671813965/9.777777671813965] left-[14.57%] right-[84.62%] top-[calc(50%+23.5px)]" data-name="bubble0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.92635 4.92635">
          <circle cx="2.46318" cy="2.46318" fill="var(--fill-0, #0077DB)" id="bubble0" r="1.96318" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[40/40] left-[43.37%] right-[53.03%] top-[calc(50%+23.5px)]" data-name="bubble1">
        <div className="absolute inset-[-13.84%_-18.45%_-23.07%_-18.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.6759 29.6759">
            <g filter="url(#filter0_d_149_1960)" id="bubble1">
              <circle cx="14.838" cy="13.838" fill="var(--fill-0, #0077DB)" r="10.838" />
              <circle cx="14.838" cy="13.838" r="10.338" stroke="var(--stroke-0, #0077DB)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="29.6759" id="filter0_d_149_1960" width="29.6759" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="2" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.792157 0 0 0 0 0.811765 0 0 0 0 0.827451 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_149_1960" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_149_1960" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[13.09%] right-[86.25%] top-[calc(50%+69px)]" data-name="bubble2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.94108 3.94108">
          <circle cx="1.97054" cy="1.97054" fill="var(--fill-0, #0077DB)" id="bubble2" r="1.47054" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[28.44444465637207/28.44444465637207] left-[9.17%] right-[88.22%] top-[calc(50%-4.5px)]" data-name="bubble3">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7643 15.7643">
          <circle cx="7.88216" cy="7.88216" fill="var(--fill-0, #0077DB)" id="bubble3" r="7.38216" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[3.6%] right-[94.93%] top-[calc(50%-30px)]" data-name="bubble4">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.86743 8.86743">
          <circle cx="4.43372" cy="4.43372" fill="var(--fill-0, #0077DB)" id="bubble4" r="3.93372" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[34.22222137451172/34.22222137451172] left-[30.44%] right-[66.28%] top-[calc(50%+31px)]" data-name="bubble5">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7054 19.7054">
          <circle cx="9.8527" cy="9.8527" fill="var(--fill-0, #0077DB)" id="bubble5" r="9.3527" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[12.88888931274414/12.88888931274414] left-[32.57%] right-[66.28%] top-[calc(50%+55.5px)]" data-name="bubble6">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.89689 6.89689">
          <circle cx="3.44845" cy="3.44845" fill="var(--fill-0, #0077DB)" id="bubble6" r="2.94845" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[32.44444274902344/32.44444274902344] left-[40.1%] right-[56.79%] top-[calc(50%-10.5px)]" data-name="bubble7">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7201 18.7201">
          <circle cx="9.36007" cy="9.36007" fill="var(--fill-0, #0077DB)" id="bubble7" r="8.86007" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[9.333333015441895/9.333333015441895] left-[46.32%] right-[52.86%] top-[calc(50%-37px)]" data-name="bubble8">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.92635 4.92635">
          <circle cx="2.46318" cy="2.46318" fill="var(--fill-0, #0077DB)" id="bubble8" r="1.96318" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15.55555534362793/15.55555534362793] left-[5.24%] right-[93.45%] top-[calc(50%+70px)]" data-name="bubble9">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.88216 7.88216">
          <circle cx="3.94108" cy="3.94108" fill="var(--fill-0, #0077DB)" id="bubble9" r="3.44108" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[36.88888931274414/36.88888931274414] left-[36.01%] right-[60.72%] top-[calc(50%+60px)]" data-name="bubble10">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.7054 19.7054">
          <circle cx="9.8527" cy="9.8527" fill="var(--fill-0, #0077DB)" id="bubble10" r="9.3527" stroke="var(--stroke-0, #0077DB)" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[11.11111068725586/11.11111068725586] left-[37.98%] right-[59.98%] top-[calc(50%-136.47px)]" data-name="bubble11">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.2507 12.2507">
          <circle cx="6.12536" cy="6.12536" fill="var(--fill-0, #8979FF)" fillOpacity="0.6" id="bubble11" opacity="0.8" r="5.62536" stroke="var(--stroke-0, #8979FF)" />
        </svg>
      </div>
    </div>
  );
}

function GraphiGrid() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px overflow-clip relative" data-name="Graphi&Grid">
      <XLines />
      <YLines />
      <Bubbles />
    </div>
  );
}

function MainChart() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center mb-[-2px] min-h-px min-w-px relative w-full" data-name="MainChart">
      <YAxis />
      <GraphiGrid />
    </div>
  );
}

function XLabelBox() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="xLabelBox">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#757575] text-[11px] text-center whitespace-nowrap">0%</p>
    </div>
  );
}

function XLabelBox1() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox2() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox3() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox4() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="xLabelBox">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#757575] text-[11px] text-center whitespace-nowrap">Conversion Rate</p>
    </div>
  );
}

function XLabelBox6() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox7() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox8() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox9() {
  return <div className="h-[14px] shrink-0 w-[16px]" data-name="xLabelBox" />;
}

function XLabelBox10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="xLabelBox">
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#757575] text-[11px] text-center whitespace-nowrap">12%</p>
    </div>
  );
}

function XAxis() {
  return (
    <div className="mb-[-2px] relative shrink-0 w-full" data-name="xAxis">
      <div className="content-stretch flex items-start justify-between pb-[8px] pl-[21px] relative w-full">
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
  );
}

function ChartAxis() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px pb-[2px] relative w-full" data-name="Chart&Axis">
      <MainChart />
      <XAxis />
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
      <p className="font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#25282f] text-[12px] whitespace-nowrap">Campaign</p>
    </div>
  );
}

function ScatterChart() {
  return (
    <div className="bg-white h-[323px] relative shrink-0 w-full" data-name="ScatterChart">
      <div className="content-stretch flex flex-col items-start p-[8px] relative size-full">
        <ChartAxis />
        <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="Legend">
          <DotContainer />
          <Label />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <Frame5 />
      <ScatterChart />
    </div>
  );
}

function Widget() {
  return (
    <div className="bg-white flex-[1_0_0] h-[402px] min-h-px min-w-px relative rounded-[8px]" data-name="Widget">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <Frame6 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e9f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex items-start relative size-full">
      <Widget />
    </div>
  );
}