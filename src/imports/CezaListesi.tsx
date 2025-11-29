import svgPaths from "./svg-4n6wcj7gja";

function Search() {
  return (
    <div className="relative size-[15px]" data-name="search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g clipPath="url(#clip0_22_241)" id="search">
          <path d={svgPaths.p5d64880} id="Vector" stroke="var(--stroke-0, #A5A5A5)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_22_241">
            <rect fill="white" height="15" width="15" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SearchButton() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[5px] h-[25px] items-center px-[10px] py-[5px] relative rounded-[5px] w-[315px]" data-name="Search button">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "15", "--transform-inner-height": "15" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Search />
        </div>
      </div>
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[18px] justify-center leading-[0] relative shrink-0 text-[10px] text-black tracking-[-0.5px] w-[277px]">
        <p className="leading-[19px]">Adam yaralama...</p>
      </div>
    </div>
  );
}

function Plus() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="plus">
          <path d="M2.5 6H9.5M6 9.5L6 2.5" id="Vector" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function EkipOlusturma() {
  return (
    <div className="bg-[rgba(74,222,128,0.6)] h-[20px] relative rounded-[3px] w-[94px]" data-name="Ekip Oluşturma">
      <div className="content-stretch flex gap-[2px] h-[20px] items-center justify-center overflow-clip relative rounded-[inherit] w-[94px]">
        <Plus />
        <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[12px] justify-center leading-[0] relative shrink-0 text-[#23ad55] text-[12px] tracking-[-0.6px] w-[70px]">
          <p className="leading-[19px]">Ceza Oluştur</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-dashed border-green-600 inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative size-full" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g clipPath="url(#clip0_22_218)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p1593bfc0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          <path d="M7 10.5L11.6667 15.1667" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          <path d="M15.1667 11.6667L10.5 7" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          <path d="M3.5 24.5H11.6667" id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          <path d={svgPaths.p2314f680} id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_22_218">
            <rect fill="white" height="28" width="28" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DepartmentLspd() {
  return (
    <div className="bg-[rgba(0,56,255,0.3)] h-[95px] relative rounded-[5px] shrink-0 w-full" data-name="DEPARTMENT - LSPD">
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[95px] items-center justify-center px-[3px] py-[5px] relative w-full">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "87.25", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[#0038ff] text-[12px] text-center text-nowrap tracking-[-0.6px]">
                <p className="leading-[19px] whitespace-pre">Küçük Cezalar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DepartmentBcso() {
  return (
    <div className="bg-[rgba(220,195,34,0.5)] h-[90px] relative rounded-[5px] shrink-0 w-full" data-name="DEPARTMENT - BCSO">
      <div aria-hidden="true" className="absolute border border-[#a69000] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[90px] items-center justify-center px-[3px] py-[5px] relative w-full">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "75.390625", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[#ae9700] text-[12px] text-center text-nowrap tracking-[-0.6px]">
                <p className="leading-[19px] whitespace-pre">Orta Cezalar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DepartmentBcso1() {
  return (
    <div className="bg-[rgba(255,0,0,0.5)] h-[96px] relative rounded-[5px] shrink-0 w-full" data-name="DEPARTMENT - BCSO">
      <div aria-hidden="true" className="absolute border border-[red] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[96px] items-center justify-center px-[3px] py-[5px] relative w-full">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "86.21875", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[12px] text-center text-nowrap text-white tracking-[-0.6px]">
                <p className="leading-[19px] whitespace-pre">Büyük Cezalar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FiltersButtons() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[313px] items-center justify-center left-[548px] top-[27px] w-[21px]" data-name="Filters - Buttons">
      <DepartmentLspd />
      <DepartmentBcso />
      <DepartmentBcso1 />
    </div>
  );
}

export default function CezaListesi() {
  return (
    <div className="relative size-full" data-name="ceza-listesi">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "365", "--transform-inner-height": "675.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[676px] rounded-[18px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] w-[365px]" />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[624px] top-[51px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "157.984375", "--transform-inner-height": "22.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[23px] leading-[19px] relative text-[24px] text-black tracking-[-1.2px] w-[158px]">Cezalar</p>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[584px] top-[25px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "315", "--transform-inner-height": "25" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <SearchButton />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[625px] top-[246px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "93.984375", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <EkipOlusturma />
        </div>
      </div>
      <div className="absolute flex inset-[5.48%_3.7%_86.85%_92.16%] items-center justify-center">
        <div className="flex-none rotate-[90deg] size-[28px]">
          <Frame />
        </div>
      </div>
      <FiltersButtons />
    </div>
  );
}