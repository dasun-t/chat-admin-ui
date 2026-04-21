import svgPaths from "./svg-xiv6885l3y";

function Image() {
  return (
    <div
      className="h-[0.1px] relative shrink-0 w-full"
      data-name="image"
    >
      {/* Shape 2 - Purple to Cyan gradient */}
      <div
        className="absolute left-0 right-0 top-0"
        data-name="shape2"
        style={{ bottom: "-1.2019e+06%" }}
      >
        <svg
          className="block w-full h-full"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 2568 1202"
        >
          <path
            d={svgPaths.p1e76a700}
            fill="url(#shape2Gradient)"
            id="shape2"
          />
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="shape2Gradient"
              x1="1284"
              x2="1284"
              y1="0"
              y2="1202"
            >
              <stop offset="0.111628" stopColor="#BD00FF" />
              <stop
                offset="0.851224"
                stopColor="#27CDF1"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Shape 1 - Cyan to Purple gradient */}
      <div
        className="absolute left-0 right-[1.78%] top-[221000%]"
        data-name="shape1"
        style={{ bottom: "-1.6024e+06%" }}
      >
        <svg
          className="block w-full h-full"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 2523 1382"
        >
          <path
            d={svgPaths.p299d2500}
            fill="url(#shape1Gradient)"
            id="shape1"
            opacity="0.8"
          />
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="shape1Gradient"
              x1="1614.4"
              x2="467.461"
              y1="111.013"
              y2="1820.44"
            >
              <stop stopColor="#00FCDE" />
              <stop
                offset="1"
                stopColor="#8E3AFA"
                stopOpacity="0.96"
              />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Blur() {
  return (
    <div
      className="backdrop-blur-[300px] backdrop-filter basis-0 bg-[rgba(255,255,255,0.01)] grow min-h-px min-w-px shrink-0 w-full"
      data-name="blur"
    />
  );
}

function GradientBackground() {
  return (
    <div
      className="basis-0 bg-white content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px relative shrink-0 w-full"
      data-name="gradient-background"
    >
      <Image />
      <Blur />
    </div>
  );
}

function GradientMesh() {
  return (
    <div
      className="content-stretch flex flex-col gap-2.5 w-full h-full items-start justify-start opacity-[0.39] relative"
      data-name="gradient-mesh"
    >
      <GradientBackground />
    </div>
  );
}

export default function SproutBg() {
  return (
    <div
      className="fixed inset-0 w-full h-full bg-background pointer-events-none z-[-1] opacity-30"
      data-name="Sprout BG"
      style={{ backgroundAttachment: "fixed" }}
    >
      {/* Main gradient mesh layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div className="w-full h-full rotate-180">
          <GradientMesh />
        </div>
      </div>
    </div>
  );
}