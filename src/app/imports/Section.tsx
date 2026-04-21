import svgPaths from "./svg-qtw54rltx1";

function Svg() {
  return (
    <div className="relative shrink-0 size-6" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p1d712500} fill="var(--fill-0, white)" id="h112" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return <div className="absolute bg-gradient-to-t from-[#00000000] left-0 rounded-[16px] size-14 to-[#ffffff33] top-0" data-name="FRAME" />;
}

function Frame1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_8px_16px_0px_rgba(255,102,170,0.3)] shrink-0 size-14" data-name="FRAME">
      <Svg />
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-12 relative shrink-0 w-[179px]" data-name="FRAME">
      <div className="-webkit-box absolute bg-clip-text bg-gradient-to-r css-gyncsy flex-col font-['Inter:Medium',_sans-serif] font-medium from-[#1f2937] h-12 justify-center leading-[24px] left-0 not-italic overflow-ellipsis overflow-hidden text-[16px] to-[#4b5563] top-6 translate-y-[-50%] w-[143.75px]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="mb-0">Total Number of</p>
        <p>AI Agents</p>
      </div>
    </div>
  );
}

function FrameExtraText() {
  return (
    <div className="content-stretch flex h-9 items-center justify-start relative shrink-0 w-[179px]" data-name="FRAME-extraText">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Bold',_sans-serif] font-bold from-[#333333] h-full justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[42px] text-nowrap to-[#666666]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[36px] whitespace-pre">0</p>
      </div>
    </div>
  );
}

function FrameExtra() {
  return (
    <div className="content-stretch flex flex-col gap-2 h-[92px] items-start justify-start relative shrink-0 w-[179px]" data-name="FRAME-extra">
      <Frame2 />
      <FrameExtraText />
    </div>
  );
}

function FrameExtra1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-6 h-[172px] items-start justify-start left-[26px] top-[26px] w-[179px]" data-name="FRAME-extra">
      <Frame1 />
      <FrameExtra />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-white h-56 left-[74.5px] rounded-[16px] top-0.5 w-[360px]" data-name="FRAME">
      <div className="h-56 overflow-clip relative w-[360px]">
        <FrameExtra1 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ffe5f0] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_8px_24px_0px_rgba(255,0,102,0.12),0px_2px_6px_0px_rgba(255,0,102,0.08)]" />
    </div>
  );
}

function Frame4() {
  return <div className="absolute h-[220px] left-0 top-0 w-[227px]" data-name="FRAME" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 227 220\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(11.35 0 0 11 113.5 110)\\\'><stop stop-color=\\\'rgba(154,128,230,1)\\\' offset=\\\'0.0044053\\\'/><stop stop-color=\\\'rgba(0,0,0,0)\\\' offset=\\\'0.0044053\\\'/><stop stop-color=\\\'rgba(0,0,0,0)\\\' offset=\\\'0.0044053\\\'/></radialGradient></defs></svg>')" }} />;
}

function Frame5() {
  return (
    <div className="absolute h-[220px] left-[5px] opacity-5 top-0 w-[227px]" data-name="FRAME">
      <Frame4 />
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-6" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p2c936e00} id="h124" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.25" />
          <circle cx="3.75" cy="6.75" id="h125" r="0.75" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="1.5" />
          <circle cx="3.75" cy="12" id="h126" r="0.75" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="1.5" />
          <circle cx="3.75" cy="17.25" id="h127" r="0.75" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="box-border content-stretch flex items-center justify-center relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_4px_12px_0px_rgba(154,127,242,0.25)] shrink-0 size-14" data-name="FRAME">
      <Svg1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="h-12 relative shrink-0 w-[173px]" data-name="FRAME">
      <div className="-webkit-box absolute bg-clip-text bg-gradient-to-r css-bn9h6r flex-col font-['Inter:Medium',_sans-serif] font-medium from-[#1f2937] h-12 justify-center leading-[0] left-0 not-italic overflow-ellipsis overflow-hidden text-[16px] to-[#6b7280] top-6 translate-y-[-50%] via-50% via-[#4b5563] w-[124px]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[24px]">Total Number of Sessions</p>
      </div>
    </div>
  );
}

function FrameExtraText1() {
  return (
    <div className="content-stretch flex h-9 items-center justify-start relative shrink-0 w-[173px]" data-name="FRAME-extraText">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Bold',_sans-serif] font-bold from-[#333333] h-full justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[42px] text-nowrap to-[#666666]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[36px] whitespace-pre">0</p>
      </div>
    </div>
  );
}

function FrameExtra2() {
  return (
    <div className="content-stretch flex flex-col gap-2 h-[92px] items-start justify-start relative shrink-0" data-name="FRAME-extra">
      <Frame7 />
      <FrameExtraText1 />
    </div>
  );
}

function FrameExtra3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-6 h-[172px] items-start justify-start left-8 top-[26px] w-[173px]" data-name="FRAME-extra">
      <Frame6 />
      <FrameExtra2 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute bg-white h-56 left-[486.5px] rounded-[16px] top-0.5 w-[361px]" data-name="FRAME">
      <div className="h-56 overflow-clip relative w-[361px]">
        <Frame5 />
        <FrameExtra3 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#e1d6ff] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_8px_0px_rgba(106,66,202,0.08),0px_1px_3px_0px_rgba(106,66,202,0.05)]" />
    </div>
  );
}

function Frame9() {
  return <div className="absolute bg-[rgba(0,0,0,0)] h-[220px] left-0.5 opacity-10 rounded-[16px] shadow-[0px_0px_15px_5px_rgba(102,173,255,0.2)] top-0.5 w-[227px]" data-name="FRAME" />;
}

function Svg2() {
  return (
    <div className="relative shrink-0 size-6" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p25563a80} fill="var(--fill-0, white)" id="h140" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="box-border content-stretch flex items-center justify-center relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_4px_12px_0px_rgba(51,153,255,0.25)] shrink-0 size-14" data-name="FRAME">
      <Svg2 />
    </div>
  );
}

function Frame11() {
  return <div className="absolute bg-gradient-to-r blur-xl filter from-[#66adff0d] h-[92px] left-0 rounded-[8px] to-[#00000000] top-0 w-[179px]" data-name="FRAME" />;
}

function Frame12() {
  return (
    <div className="absolute h-12 left-0 top-0 w-[179px]" data-name="FRAME">
      <div className="-webkit-box absolute bg-clip-text bg-gradient-to-r css-bn9h6r flex-col font-['Inter:Medium',_sans-serif] font-medium from-[#1f2937] h-12 justify-center leading-[0] left-0 not-italic overflow-ellipsis overflow-hidden text-[16px] to-[#6b7280] top-6 translate-y-[-50%] via-50% via-[#4b5563] w-[124px]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[24px]">Total Number of Unique Visitors</p>
      </div>
    </div>
  );
}

function FrameExtraText2() {
  return (
    <div className="absolute content-stretch flex h-9 items-center justify-start left-0 top-14 w-[179px]" data-name="FRAME-extraText">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Bold',_sans-serif] font-bold from-[#333333] h-full justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[42px] text-nowrap to-[#666666]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[36px] whitespace-pre">0</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="h-[92px] relative shrink-0 w-[179px]" data-name="FRAME">
      <Frame11 />
      <Frame12 />
      <FrameExtraText2 />
    </div>
  );
}

function FrameExtra4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-6 items-start justify-start left-[26px] top-[26px] w-[179px]" data-name="FRAME-extra">
      <Frame10 />
      <Frame13 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute bg-white h-56 left-[899.5px] rounded-[16px] top-0 w-[361px]" data-name="FRAME">
      <div className="h-56 overflow-clip relative w-[361px]">
        <Frame9 />
        <FrameExtra4 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#cfe7ff] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_16px_0px_rgba(0,85,170,0.06),0px_1px_4px_0px_rgba(0,85,170,0.03),0px_0px_20px_0px_rgba(102,173,255,0.08)]" />
    </div>
  );
}

function Frame15() {
  return (
    <div className="h-[222px] relative shrink-0 w-[1310px]" data-name="FRAME">
      <Frame3 />
      <Frame8 />
      <Frame14 />
    </div>
  );
}

function Svg3() {
  return (
    <div className="relative shrink-0 size-6" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p2f7c8280} id="h153" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p16882500} id="h154" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return <div className="absolute bg-gradient-to-t from-[#00000000] left-0 rounded-[16px] size-14 to-[#ffffff4d] top-0" data-name="FRAME" />;
}

function Frame17() {
  return (
    <div className="box-border content-stretch flex items-center justify-center relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_6px_12px_0px_rgba(255,153,51,0.3)] shrink-0 size-14" data-name="FRAME">
      <Svg3 />
      <Frame16 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-12 relative shrink-0 w-[179px]" data-name="FRAME">
      <div className="-webkit-box absolute bg-clip-text bg-gradient-to-r css-bn9h6r flex-col font-['Inter:Medium',_sans-serif] font-medium from-[#1f2937] h-12 justify-center leading-[24px] left-0 not-italic overflow-ellipsis overflow-hidden text-[16px] to-[#6b7280] top-6 translate-y-[-50%] via-50% via-[#4b5563] w-[159.391px]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="mb-0">{`Total Number of `}</p>
        <p>Live Agents</p>
      </div>
    </div>
  );
}

function FrameExtraText3() {
  return (
    <div className="content-stretch flex h-9 items-center justify-start relative shrink-0 w-[179px]" data-name="FRAME-extraText">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Bold',_sans-serif] font-bold from-[#333333] h-full justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[42px] text-nowrap to-[#666666]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[36px] whitespace-pre">0</p>
      </div>
    </div>
  );
}

function FrameExtra5() {
  return (
    <div className="content-stretch flex flex-col gap-2 h-[92px] items-start justify-start relative shrink-0 w-[179px]" data-name="FRAME-extra">
      <Frame18 />
      <FrameExtraText3 />
    </div>
  );
}

function FrameExtra6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-6 h-[172px] items-start justify-start left-[26px] top-[26px] w-[179px]" data-name="FRAME-extra">
      <Frame17 />
      <FrameExtra5 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="backdrop-blur-sm backdrop-filter bg-[rgba(255,255,255,0.95)] h-56 relative rounded-[16px] shrink-0 w-[361px]" data-name="FRAME">
      <div className="h-56 overflow-clip relative w-[361px]">
        <FrameExtra6 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ffdfc4] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_24px_0px_rgba(255,102,0,0.08)]" />
    </div>
  );
}

export default function Section() {
  return (
    <div className="content-stretch flex gap-3.5 items-start justify-center relative size-full" data-name="Section">
      <Frame15 />
      <Frame19 />
    </div>
  );
}