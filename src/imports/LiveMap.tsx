import svgPaths from "./svg-9txwqib8hr";

function Frame() {
  return (
    <div className="h-[23px] relative shrink-0 w-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 23">
        <g clipPath="url(#clip0_6_302)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p3b0f0580} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2d189900} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p32d09500} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p1d9ebd80} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12.0001 9.93131V9.93994" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p20243380} id="Vector_7" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_6_302">
            <rect fill="white" height="23" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default function LiveMap() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="Live Map">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[6px] items-center p-[10px] relative size-full">
          <Frame />
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#040404] text-[12px] tracking-[-0.6px] w-[107px]">
            <p className="leading-[20px]">Live Map</p>
          </div>
        </div>
      </div>
    </div>
  );
}