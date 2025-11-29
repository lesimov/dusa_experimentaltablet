import svgPaths from "./svg-zwyws73ol3";

function Layer() {
  return (
    <div className="relative size-[13px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g clipPath="url(#clip0_6_411)" id="Layer_1">
          <path d={svgPaths.p39249900} fill="var(--fill-0, #E67240)" id="Vector" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
          <path d={svgPaths.p2c5acc80} fill="var(--fill-0, #E67240)" id="Vector_2" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
          <path d={svgPaths.p393e9780} fill="var(--fill-0, #E67240)" id="Vector_3" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
        </g>
        <defs>
          <clipPath id="clip0_6_411">
            <rect fill="white" height="13" width="13" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default function DepartmentBcso() {
  return (
    <div className="bg-[rgba(230,134,78,0.6)] relative rounded-[5px] size-full" data-name="DEPARTMENT - BCSO">
      <div aria-hidden="true" className="absolute border border-[#e67240] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-row items-center justify-center size-full gap-[3px] px-[3px] py-[5px]">
        <div className="flex items-center justify-center">
          <Layer />
        </div>
        <div className="flex items-center justify-center">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[#e67240] text-[12px] text-center text-nowrap">
            <p className="leading-[19px] whitespace-pre">BCSO</p>
          </div>
        </div>
      </div>
    </div>
  );
}