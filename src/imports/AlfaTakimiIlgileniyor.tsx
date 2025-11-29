import svgPaths from "./svg-ilqqbhinrn";

function Frame() {
  return (
    <div className="bg-[#0038ff] h-[12px] relative rounded-tl-[20px] rounded-tr-[20px] w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[4px] h-[12px] items-center justify-center px-[12px] py-0 relative w-full">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[9px] justify-center leading-[0] relative shrink-0 text-[8px] text-center text-white tracking-[-0.4px] w-[112px]">
            <p className="leading-[19px]">Alfa Takımı İlgileniyor</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AlfaTakimiIlgileniyor() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[3.5px] pt-0 px-0 relative size-full" data-name="Alfa Takımı İlgileniyor">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "25.984375", "--transform-inner-height": "8.484375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[8.5px] relative w-[26px]">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 9">
                <path d={svgPaths.p25132980} fill="var(--fill-0, #0038FF)" id="Vector 8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-full" style={{ "--transform-inner-width": "1186.359375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <Frame />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "25.484375", "--transform-inner-height": "8.484375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <div className="h-[8.5px] relative w-[25.5px]">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 9">
                <path d={svgPaths.p9651180} fill="var(--fill-0, #0038FF)" id="Vector 9" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}