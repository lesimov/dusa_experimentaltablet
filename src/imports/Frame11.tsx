import svgPaths from "./svg-cpebyjdk3s";

function Frame1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[40px] h-[100px] items-center justify-center px-[3px] py-[5px] relative rounded-[6px] shrink-0 w-[12px]">
      <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31.546875", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative text-[7px] text-black text-nowrap tracking-[-0.35px]">
            <p className="leading-[10px] whitespace-pre">01.01.0000</p>
          </div>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "10", "--transform-inner-height": "11" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[11px] w-[10px]" />
        </div>
      </div>
    </div>
  );
}

function Layer() {
  return (
    <div className="relative size-[6px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
        <g clipPath="url(#clip0_6_211)" id="Layer_1">
          <path d={svgPaths.p206a8f00} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p2bde6a00} id="Vector_2" stroke="var(--stroke-0, black)" strokeMiterlimit="10" strokeWidth="0.5" />
        </g>
        <defs>
          <clipPath id="clip0_6_211">
            <rect fill="white" height="6" width="6" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Sabitle() {
  return (
    <div className="absolute bg-yellow-500 left-[111px] rounded-[10px] size-[10px] top-[71px]" data-name="Sabitle">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[2px] top-[3px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "6", "--transform-inner-height": "6" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Layer />
        </div>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-white box-border content-center flex flex-wrap gap-[5px] items-center relative rounded-[6px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] size-full">
      <Frame1 />
      <Sabitle />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[94px] top-[45px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "79", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[12px] justify-center leading-[0] relative text-[12px] text-black tracking-[-0.6px] w-[79px]">
            <p className="leading-[19px]">Dikkat Edilmeli</p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[15px] top-[6px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "86", "--transform-inner-height": "76" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:Regular',sans-serif] font-normal h-[76px] leading-[12px] relative text-[10px] text-black tracking-[-0.5px] w-[86px]">En yakın arkadaşı mafya lideri</p>
        </div>
      </div>
    </div>
  );
}