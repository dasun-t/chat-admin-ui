import svgPaths from "./svg-wm7nzutq2v";

function LightGradient16() {
  return <div className="bg-white h-[1117px] w-[1728px]" data-name="Light Gradient 16" />;
}

function Image() {
  return (
    <div className="h-[0.1px] relative shrink-0 w-full" data-name="image">
      <div className="absolute left-0 right-0 top-0" data-name="shape2" style={{ bottom: "-1.2019e+06%" }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2568 1202">
          <path d={svgPaths.p1e76a700} fill="url(#paint0_linear_286_29)" id="shape2" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_286_29" x1="1284" x2="1284" y1="0" y2="1202">
              <stop offset="0.111628" stopColor="#BD00FF" />
              <stop offset="0.851224" stopColor="#27CDF1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute left-0 right-[1.78%] top-[221000%]" data-name="shape1" style={{ bottom: "-1.6024e+06%" }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2523 1382">
          <path d={svgPaths.p299d2500} fill="url(#paint0_linear_286_31)" id="shape1" opacity="0.8" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_286_31" x1="1614.4" x2="467.461" y1="111.013" y2="1820.44">
              <stop stopColor="#00FCDE" />
              <stop offset="1" stopColor="#8E3AFA" stopOpacity="0.96" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Blur() {
  return <div className="backdrop-blur-[300px] backdrop-filter basis-0 bg-[rgba(255,255,255,0.01)] grow min-h-px min-w-px shrink-0 w-full" data-name="blur" />;
}

function GradientBackground() {
  return (
    <div className="basis-0 bg-white content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px relative shrink-0 w-full" data-name="gradient-background">
      <Image />
      <Blur />
    </div>
  );
}

function GradientMesh02() {
  return (
    <div className="content-stretch flex flex-col gap-2.5 h-[1659px] items-start justify-start opacity-[0.39] relative w-[2568px]" data-name="gradient-mesh-02">
      <GradientBackground />
    </div>
  );
}

export default function SproutBgNew() {
  return (
    <div className="bg-white relative size-full" data-name="Sprout BG New">
      <div className="absolute flex h-[1117px] items-center justify-center left-0 top-0 w-[1728px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <LightGradient16 />
        </div>
      </div>
      <div className="absolute flex h-[1659px] items-center justify-center left-[-420px] top-[-271px] w-[2568px]">
        <div className="flex-none rotate-[180deg]">
          <GradientMesh02 />
        </div>
      </div>
    </div>
  );
}