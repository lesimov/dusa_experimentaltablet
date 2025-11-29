import svgPaths from "./svg-cxksucpdb9";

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
        <p className="leading-[19px]">Muhittin...</p>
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
    <div className="bg-[rgba(74,222,128,0.6)] h-[20px] relative rounded-[3px] w-[92px]" data-name="Ekip Oluşturma">
      <div className="content-stretch flex gap-[2px] h-[20px] items-center justify-center overflow-clip relative rounded-[inherit] w-[92px]">
        <Plus />
        <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[12px] justify-center leading-[0] relative shrink-0 text-[#23ad55] text-[12px] tracking-[-0.6px] w-[65px]">
          <p className="leading-[19px]">Çalışan Ekle</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-dashed border-green-600 inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-px size-[29px] top-px" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 29">
        <g clipPath="url(#clip0_26_224)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.pe31c800} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.p392c2100} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.p3e77300} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.p151b9b00} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        </g>
        <defs>
          <clipPath id="clip0_26_224">
            <rect fill="white" height="29" width="29" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconHomeSimpleDoor() {
  return (
    <div className="overflow-clip relative size-full" data-name="Icon / Home-simple-door">
      <Frame />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-[6px] rounded-[8px] size-[68px] top-[6px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[123.58%] left-[-20%] max-w-none top-[-2.44%] w-[140%]" src="c0c2796b8ff4ab183ca5d6a6ce1cf2555120bd3c.png" />
      </div>
      <div className="overflow-clip relative rounded-[inherit] size-[68px]">
        <div className="absolute flex h-[10px] items-center justify-center left-[2px] top-0 w-[63px]">
          <div className="flex-none rotate-[180deg]">
            <div className="h-[10px] relative w-[63px]">
              <div className="absolute bottom-0 left-[4.07%] right-[4.9%] top-0" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 10">
                  <path d={svgPaths.p38b01900} fill="var(--fill-0, #0038FF)" id="Rectangle 35" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[10px] justify-center leading-[0] left-[33.5px] text-[7px] text-center text-white top-[5px] tracking-[-0.35px] translate-x-[-50%] translate-y-[-50%] w-[45px]">
          <p className="leading-[10px]">Sergeant II</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[23.5px] ml-0 mt-[6.25px] relative w-[8px]">
        <div className="absolute inset-[-2.13%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 25">
            <path d={svgPaths.p2aea4600} id="Vector 4" stroke="url(#paint0_linear_26_279)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_279" x1="5" x2="-2.5" y1="-0.5" y2="17.5">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[67px] mt-[6.25px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_277)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_277" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11px] justify-center leading-[0] ml-[9px] mt-[5.5px] relative text-[#0038ff] text-[10px] tracking-[-0.5px] translate-y-[-50%] w-[58px]">
        <p className="leading-[19px]">İsim / Soyisim</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[13px] justify-center leading-[0] ml-[5px] mt-[17.25px] relative text-[14px] text-black tracking-[-0.7px] translate-y-[-50%] w-[122px]">
        <p className="leading-[10px]">Muhittin Böcek</p>
      </div>
    </div>
  );
}

function Layer() {
  return (
    <div className="h-[10px] relative w-[9px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
        <g clipPath="url(#clip0_26_257)" id="Layer_1">
          <path d={svgPaths.p3e179200} fill="var(--fill-0, #0038FF)" id="Vector" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p2a353580} fill="var(--fill-0, #0038FF)" id="Vector_2" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.pfb36900} fill="var(--fill-0, #0038FF)" id="Vector_3" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p3a2ebe00} fill="var(--fill-0, #0038FF)" id="Vector_4" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p2ea2ab00} fill="var(--fill-0, #0038FF)" id="Vector_5" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p813870} fill="var(--fill-0, #0038FF)" id="Vector_6" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p99870} fill="var(--fill-0, #0038FF)" id="Vector_7" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p26fac500} fill="var(--fill-0, #0038FF)" id="Vector_8" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p1f3d6600} fill="var(--fill-0, #0038FF)" id="Vector_9" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p34609200} fill="var(--fill-0, #0038FF)" id="Vector_10" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p22a2f630} fill="var(--fill-0, #0038FF)" id="Vector_11" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p3057080} fill="var(--fill-0, #0038FF)" id="Vector_12" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
        </g>
        <defs>
          <clipPath id="clip0_26_257">
            <rect fill="white" height="10" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DepartmentLspd() {
  return (
    <div className="bg-[rgba(0,56,255,0.3)] box-border content-stretch flex flex-col gap-[2px] h-[53px] items-center justify-center px-[3px] py-[5px] relative rounded-[5px] w-[18px]" data-name="DEPARTMENT - LSPD">
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "9", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Layer />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "29", "--transform-inner-height": "14" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[14px] justify-center leading-[0] relative text-[#0038ff] text-[11px] text-center w-[29px]">
            <p className="leading-[19px]">LSPD</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[27.957px] ml-0 mt-[1.19px] relative w-[8px]">
        <div className="absolute inset-[-1.79%_-6.25%]" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 29">
            <path d={svgPaths.p392690} id="Vector 4" stroke="url(#paint0_linear_26_275)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_275" x1="5" x2="-5.00026" y1="-0.689655" y2="19.4848">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[60px] mt-[1.49px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_238)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_238" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11.897px] justify-end leading-[0] ml-[9px] mt-[11.9px] relative text-[#0038ff] text-[10px] tracking-[-0.5px] translate-y-[-100%] w-[74px]">
        <p className="leading-[19px]">Departmanı</p>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[8px] mt-[10.7px] relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "18", "--transform-inner-height": "53" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <DepartmentLspd />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] h-[63px] items-start justify-center leading-[0] left-[79px] top-[8px] w-[136px]">
      <Group />
      <Group1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_26_249)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p2af6e8c0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M3.75 1.66667V7.08333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M6.25 2.91667V5.20833" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d={svgPaths.p19f21200} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M7.91667 7.5V7.50536" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
        </g>
        <defs>
          <clipPath id="clip0_26_249">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ButtonGoster() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-px h-[14px] items-center justify-center left-[247px] overflow-clip px-[6px] py-0 rounded-[3px] shadow-[0px_0px_4.9px_-1px_rgba(0,0,0,0.25)] top-[8px] w-[51px]" data-name="BUTTON - GÖSTER">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[10px] justify-center leading-[0] relative shrink-0 text-[8px] text-black tracking-[-0.4px] w-[25px]">
        <p className="leading-[19px]">Göster</p>
      </div>
      <Frame1 />
    </div>
  );
}

function Profile() {
  return (
    <div className="bg-white h-[80px] relative rounded-[10px] w-[316px]" data-name="PROFILE 1">
      <div className="h-[80px] overflow-clip relative rounded-[inherit] w-[316px]">
        <Frame5 />
        <Frame6 />
        <ButtonGoster />
        <div className="absolute h-[64px] left-[309px] top-[8px] w-[6px]">
          <div className="absolute bottom-[7.49%] left-0 right-0 top-[7.48%]" style={{ "--fill-0": "rgba(74, 222, 128, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 55">
              <path d={svgPaths.p3814cd80} fill="var(--fill-0, #4ADE80)" id="Rectangle 30" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#0038ff] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute left-[6px] rounded-[8px] size-[68px] top-[6px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[123.58%] left-[-20%] max-w-none top-[-2.44%] w-[140%]" src="c0c2796b8ff4ab183ca5d6a6ce1cf2555120bd3c.png" />
      </div>
      <div className="overflow-clip relative rounded-[inherit] size-[68px]">
        <div className="absolute flex h-[10px] items-center justify-center left-[2px] top-0 w-[63px]">
          <div className="flex-none rotate-[180deg]">
            <div className="h-[10px] relative w-[63px]">
              <div className="absolute bottom-0 left-[4.07%] right-[4.9%] top-0" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 10">
                  <path d={svgPaths.p38b01900} fill="var(--fill-0, #0038FF)" id="Rectangle 35" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[10px] justify-center leading-[0] left-[33.5px] text-[7px] text-center text-white top-[5px] tracking-[-0.35px] translate-x-[-50%] translate-y-[-50%] w-[45px]">
          <p className="leading-[10px]">Sergeant II</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[23.5px] ml-0 mt-[6.25px] relative w-[8px]">
        <div className="absolute inset-[-2.13%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 25">
            <path d={svgPaths.p2aea4600} id="Vector 4" stroke="url(#paint0_linear_26_279)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_279" x1="5" x2="-2.5" y1="-0.5" y2="17.5">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[67px] mt-[6.25px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_277)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_277" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11px] justify-center leading-[0] ml-[9px] mt-[5.5px] relative text-[#0038ff] text-[10px] tracking-[-0.5px] translate-y-[-50%] w-[58px]">
        <p className="leading-[19px]">İsim / Soyisim</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[13px] justify-center leading-[0] ml-[5px] mt-[17.25px] relative text-[14px] text-black tracking-[-0.7px] translate-y-[-50%] w-[122px]">
        <p className="leading-[10px]">Muhittin Kıraç</p>
      </div>
    </div>
  );
}

function Layer1() {
  return (
    <div className="h-[10px] relative w-[9px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
        <g clipPath="url(#clip0_26_257)" id="Layer_1">
          <path d={svgPaths.p3e179200} fill="var(--fill-0, #0038FF)" id="Vector" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p2a353580} fill="var(--fill-0, #0038FF)" id="Vector_2" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.pfb36900} fill="var(--fill-0, #0038FF)" id="Vector_3" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p3a2ebe00} fill="var(--fill-0, #0038FF)" id="Vector_4" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p2ea2ab00} fill="var(--fill-0, #0038FF)" id="Vector_5" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p813870} fill="var(--fill-0, #0038FF)" id="Vector_6" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p99870} fill="var(--fill-0, #0038FF)" id="Vector_7" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p26fac500} fill="var(--fill-0, #0038FF)" id="Vector_8" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p1f3d6600} fill="var(--fill-0, #0038FF)" id="Vector_9" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p34609200} fill="var(--fill-0, #0038FF)" id="Vector_10" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p22a2f630} fill="var(--fill-0, #0038FF)" id="Vector_11" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p3057080} fill="var(--fill-0, #0038FF)" id="Vector_12" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
        </g>
        <defs>
          <clipPath id="clip0_26_257">
            <rect fill="white" height="10" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DepartmentLspd1() {
  return (
    <div className="bg-[rgba(0,56,255,0.3)] box-border content-stretch flex flex-col gap-[2px] h-[53px] items-center justify-center px-[3px] py-[5px] relative rounded-[5px] w-[18px]" data-name="DEPARTMENT - LSPD">
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "9", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Layer1 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "29", "--transform-inner-height": "14" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[14px] justify-center leading-[0] relative text-[#0038ff] text-[11px] text-center w-[29px]">
            <p className="leading-[19px]">LSPD</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[27.957px] ml-0 mt-[1.19px] relative w-[8px]">
        <div className="absolute inset-[-1.79%_-6.25%]" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 29">
            <path d={svgPaths.p392690} id="Vector 4" stroke="url(#paint0_linear_26_275)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_275" x1="5" x2="-5.00026" y1="-0.689655" y2="19.4848">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[60px] mt-[1.49px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]" style={{ "--fill-0": "rgba(0, 56, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_238)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_238" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#0038FF" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11.897px] justify-end leading-[0] ml-[9px] mt-[11.9px] relative text-[#0038ff] text-[10px] tracking-[-0.5px] translate-y-[-100%] w-[74px]">
        <p className="leading-[19px]">Departmanı</p>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[8px] mt-[10.7px] relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "18", "--transform-inner-height": "53" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <DepartmentLspd1 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] h-[63px] items-start justify-center leading-[0] left-[79px] top-[8px] w-[136px]">
      <Group2 />
      <Group3 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_26_249)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p2af6e8c0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M3.75 1.66667V7.08333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M6.25 2.91667V5.20833" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d={svgPaths.p19f21200} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M7.91667 7.5V7.50536" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
        </g>
        <defs>
          <clipPath id="clip0_26_249">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ButtonGoster1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-px h-[14px] items-center justify-center left-[247px] overflow-clip px-[6px] py-0 rounded-[3px] shadow-[0px_0px_4.9px_-1px_rgba(0,0,0,0.25)] top-[8px] w-[51px]" data-name="BUTTON - GÖSTER">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[10px] justify-center leading-[0] relative shrink-0 text-[8px] text-black tracking-[-0.4px] w-[25px]">
        <p className="leading-[19px]">Göster</p>
      </div>
      <Frame2 />
    </div>
  );
}

function Profile1() {
  return (
    <div className="bg-white h-[80px] relative rounded-[10px] w-[316px]" data-name="PROFILE 1">
      <div className="h-[80px] overflow-clip relative rounded-[inherit] w-[316px]">
        <Frame7 />
        <Frame8 />
        <ButtonGoster1 />
        <div className="absolute h-[64px] left-[309px] top-[8px] w-[6px]">
          <div className="absolute bottom-[7.49%] left-0 right-0 top-[7.48%]" style={{ "--fill-0": "rgba(255, 0, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 55">
              <path d={svgPaths.p3814cd80} fill="var(--fill-0, #FF0000)" id="Rectangle 30" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#0038ff] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute left-[6px] rounded-[8px] size-[68px] top-[6px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[105.38%] left-[-22.06%] max-w-none top-[0.03%] w-[144.12%]" src="34603f2effda207851634f6f36ddceaaf0658c7f.png" />
      </div>
      <div className="overflow-clip relative rounded-[inherit] size-[68px]">
        <div className="absolute flex h-[10px] items-center justify-center left-[2px] top-0 w-[63px]">
          <div className="flex-none rotate-[180deg]">
            <div className="h-[10px] relative w-[63px]">
              <div className="absolute bottom-0 left-[4.07%] right-[4.9%] top-0" style={{ "--fill-0": "rgba(230, 134, 78, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 10">
                  <path d={svgPaths.p38b01900} fill="var(--fill-0, #E6864E)" id="Rectangle 35" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[10px] justify-center leading-[0] left-[33.5px] text-[7px] text-center text-white top-[5px] tracking-[-0.35px] translate-x-[-50%] translate-y-[-50%] w-[45px]">
          <p className="leading-[10px]">Sheriff</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e6864e] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_26_249)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p2af6e8c0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M3.75 1.66667V7.08333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M6.25 2.91667V5.20833" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d={svgPaths.p19f21200} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M7.91667 7.5V7.50536" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
        </g>
        <defs>
          <clipPath id="clip0_26_249">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ButtonGoster2() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-px h-[14px] items-center justify-center left-[247px] overflow-clip px-[6px] py-0 rounded-[3px] shadow-[0px_0px_4.9px_-1px_rgba(0,0,0,0.25)] top-[8px] w-[51px]" data-name="BUTTON - GÖSTER">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[10px] justify-center leading-[0] relative shrink-0 text-[8px] text-black tracking-[-0.4px] w-[25px]">
        <p className="leading-[19px]">Göster</p>
      </div>
      <Frame3 />
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[23.5px] ml-0 mt-[6.25px] relative w-[8px]">
        <div className="absolute inset-[-2.13%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 25">
            <path d={svgPaths.p2aea4600} id="Vector 4" stroke="url(#paint0_linear_26_285)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_285" x1="5" x2="-2.5" y1="-0.5" y2="17.5">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[67px] mt-[6.25px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_271)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_271" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11px] justify-center leading-[0] ml-[9px] mt-[5.5px] relative text-[#e67240] text-[10px] tracking-[-0.5px] translate-y-[-50%] w-[58px]">
        <p className="leading-[19px]">İsim / Soyisim</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[13px] justify-center leading-[0] ml-[5px] mt-[17.25px] relative text-[14px] text-black tracking-[-0.7px] translate-y-[-50%] w-[122px]">
        <p className="leading-[10px]">Muhittin Sucu</p>
      </div>
    </div>
  );
}

function Layer2() {
  return (
    <div className="relative size-[10px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_26_240)" id="Layer_1">
          <path d={svgPaths.p373bf000} fill="var(--fill-0, #E67240)" id="Vector" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
          <path d={svgPaths.p3d41400} fill="var(--fill-0, #E67240)" id="Vector_2" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
          <path d={svgPaths.p30476080} fill="var(--fill-0, #E67240)" id="Vector_3" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
        </g>
        <defs>
          <clipPath id="clip0_26_240">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DepartmentLspd2() {
  return (
    <div className="bg-[rgba(230,134,78,0.6)] box-border content-stretch flex flex-col gap-[2px] h-[55px] items-center justify-center px-[3px] py-[5px] relative rounded-[5px] w-[18px]" data-name="DEPARTMENT - LSPD">
      <div aria-hidden="true" className="absolute border border-[#e67240] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "10", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Layer2 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "14" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[14px] justify-center leading-[0] relative text-[#e67240] text-[11px] text-center w-[34px]">
            <p className="leading-[19px]">BCSO</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[27.957px] ml-0 mt-[1.19px] relative w-[8px]">
        <div className="absolute inset-[-1.79%_-6.25%]" style={{ "--fill-0": "rgba(230, 114, 64, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 29">
            <path d={svgPaths.p392690} id="Vector 4" stroke="url(#paint0_linear_26_222)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_222" x1="5" x2="-5.00026" y1="-0.689655" y2="19.4848">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[60px] mt-[1.49px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]" style={{ "--fill-0": "rgba(230, 114, 64, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_283)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_283" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11.897px] justify-end leading-[0] ml-[9px] mt-[11.9px] relative text-[#e67240] text-[10px] tracking-[-0.5px] translate-y-[-100%] w-[74px]">
        <p className="leading-[19px]">Departmanı</p>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[8px] mt-[10.7px] relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "18", "--transform-inner-height": "55" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <DepartmentLspd2 />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] h-[63px] items-start justify-center leading-[0] left-[79px] top-[8px] w-[136px]">
      <Group4 />
      <Group5 />
    </div>
  );
}

function Profile2() {
  return (
    <div className="bg-white h-[80px] relative rounded-[10px] w-[316px]" data-name="PROFILE 1">
      <div className="h-[80px] overflow-clip relative rounded-[inherit] w-[316px]">
        <Frame9 />
        <ButtonGoster2 />
        <div className="absolute h-[64px] left-[309px] top-[8px] w-[6px]">
          <div className="absolute bottom-[7.49%] left-0 right-0 top-[7.48%]" style={{ "--fill-0": "rgba(74, 222, 128, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 55">
              <path d={svgPaths.p3814cd80} fill="var(--fill-0, #4ADE80)" id="Rectangle 30" />
            </svg>
          </div>
        </div>
        <Frame10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e67240] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute left-[6px] rounded-[8px] size-[68px] top-[6px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[105.38%] left-[-22.06%] max-w-none top-[0.03%] w-[144.12%]" src="34603f2effda207851634f6f36ddceaaf0658c7f.png" />
      </div>
      <div className="overflow-clip relative rounded-[inherit] size-[68px]">
        <div className="absolute flex h-[10px] items-center justify-center left-[2px] top-0 w-[63px]">
          <div className="flex-none rotate-[180deg]">
            <div className="h-[10px] relative w-[63px]">
              <div className="absolute bottom-0 left-[4.07%] right-[4.9%] top-0" style={{ "--fill-0": "rgba(230, 134, 78, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 10">
                  <path d={svgPaths.p38b01900} fill="var(--fill-0, #E6864E)" id="Rectangle 35" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[10px] justify-center leading-[0] left-[33.5px] text-[7px] text-center text-white top-[5px] tracking-[-0.35px] translate-x-[-50%] translate-y-[-50%] w-[45px]">
          <p className="leading-[10px]">Sheriff</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e6864e] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_26_249)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p2af6e8c0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M3.75 1.66667V7.08333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M6.25 2.91667V5.20833" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d={svgPaths.p19f21200} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
          <path d="M7.91667 7.5V7.50536" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.7" />
        </g>
        <defs>
          <clipPath id="clip0_26_249">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ButtonGoster3() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-px h-[14px] items-center justify-center left-[247px] overflow-clip px-[6px] py-0 rounded-[3px] shadow-[0px_0px_4.9px_-1px_rgba(0,0,0,0.25)] top-[8px] w-[51px]" data-name="BUTTON - GÖSTER">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[10px] justify-center leading-[0] relative shrink-0 text-[8px] text-black tracking-[-0.4px] w-[25px]">
        <p className="leading-[19px]">Göster</p>
      </div>
      <Frame4 />
    </div>
  );
}

function Group6() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[23.5px] ml-0 mt-[6.25px] relative w-[8px]">
        <div className="absolute inset-[-2.13%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 25">
            <path d={svgPaths.p2aea4600} id="Vector 4" stroke="url(#paint0_linear_26_285)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_285" x1="5" x2="-2.5" y1="-0.5" y2="17.5">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[67px] mt-[6.25px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_271)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_271" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11px] justify-center leading-[0] ml-[9px] mt-[5.5px] relative text-[#e67240] text-[10px] tracking-[-0.5px] translate-y-[-50%] w-[58px]">
        <p className="leading-[19px]">İsim / Soyisim</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[13px] justify-center leading-[0] ml-[5px] mt-[17.25px] relative text-[14px] text-black tracking-[-0.7px] translate-y-[-50%] w-[122px]">
        <p className="leading-[10px]">Muhittin Deli</p>
      </div>
    </div>
  );
}

function Layer3() {
  return (
    <div className="relative size-[10px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_26_240)" id="Layer_1">
          <path d={svgPaths.p373bf000} fill="var(--fill-0, #E67240)" id="Vector" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
          <path d={svgPaths.p3d41400} fill="var(--fill-0, #E67240)" id="Vector_2" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
          <path d={svgPaths.p30476080} fill="var(--fill-0, #E67240)" id="Vector_3" stroke="var(--stroke-0, #E67240)" strokeWidth="0.1" />
        </g>
        <defs>
          <clipPath id="clip0_26_240">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DepartmentLspd3() {
  return (
    <div className="bg-[rgba(230,134,78,0.6)] box-border content-stretch flex flex-col gap-[2px] h-[55px] items-center justify-center px-[3px] py-[5px] relative rounded-[5px] w-[18px]" data-name="DEPARTMENT - LSPD">
      <div aria-hidden="true" className="absolute border border-[#e67240] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "10", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Layer3 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "14" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[14px] justify-center leading-[0] relative text-[#e67240] text-[11px] text-center w-[34px]">
            <p className="leading-[19px]">BCSO</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[27.957px] ml-0 mt-[1.19px] relative w-[8px]">
        <div className="absolute inset-[-1.79%_-6.25%]" style={{ "--fill-0": "rgba(230, 114, 64, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 29">
            <path d={svgPaths.p392690} id="Vector 4" stroke="url(#paint0_linear_26_222)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_222" x1="5" x2="-5.00026" y1="-0.689655" y2="19.4848">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-0 ml-[60px] mt-[1.49px] relative w-[44.5px]">
        <div className="absolute inset-[-0.5px_-1.12%]" style={{ "--fill-0": "rgba(230, 114, 64, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
            <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_283)" strokeLinecap="round" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_283" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                <stop stopColor="#E67240" />
                <stop offset="1" stopColor="white" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[11.897px] justify-end leading-[0] ml-[9px] mt-[11.9px] relative text-[#e67240] text-[10px] tracking-[-0.5px] translate-y-[-100%] w-[74px]">
        <p className="leading-[19px]">Departmanı</p>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[8px] mt-[10.7px] relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "18", "--transform-inner-height": "55" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <DepartmentLspd3 />
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] h-[63px] items-start justify-center leading-[0] left-[79px] top-[8px] w-[136px]">
      <Group6 />
      <Group7 />
    </div>
  );
}

function Profile3() {
  return (
    <div className="bg-white h-[80px] relative rounded-[10px] w-[316px]" data-name="PROFILE 1">
      <div className="h-[80px] overflow-clip relative rounded-[inherit] w-[316px]">
        <Frame11 />
        <ButtonGoster3 />
        <div className="absolute h-[64px] left-[309px] top-[8px] w-[6px]">
          <div className="absolute bottom-[7.49%] left-0 right-0 top-[7.48%]" style={{ "--fill-0": "rgba(255, 0, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 55">
              <path d={svgPaths.p3814cd80} fill="var(--fill-0, #FF0000)" id="Rectangle 30" />
            </svg>
          </div>
        </div>
        <Frame12 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e67240] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function All() {
  return (
    <div className="bg-[#d9d9d9] h-[35px] relative rounded-[5px] shrink-0 w-full" data-name="ALL">
      <div aria-hidden="true" className="absolute border border-[#a5a5a5] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[35px] items-center justify-center px-[3px] py-[5px] relative w-full">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "21.125", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[#a5a5a5] text-[10px] text-center text-nowrap">
                <p className="leading-[19px] whitespace-pre">ALL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Layer4() {
  return (
    <div className="h-[13px] relative w-[11px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13">
        <g clipPath="url(#clip0_6_364)" id="Layer_1">
          <path d={svgPaths.p2d75b900} fill="var(--fill-0, #0038FF)" id="Vector" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p26c33880} fill="var(--fill-0, #0038FF)" id="Vector_2" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p303c500} fill="var(--fill-0, #0038FF)" id="Vector_3" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p3add3780} fill="var(--fill-0, #0038FF)" id="Vector_4" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p1965b000} fill="var(--fill-0, #0038FF)" id="Vector_5" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p16f13980} fill="var(--fill-0, #0038FF)" id="Vector_6" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p234e670} fill="var(--fill-0, #0038FF)" id="Vector_7" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p21af6380} fill="var(--fill-0, #0038FF)" id="Vector_8" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p114a89f0} fill="var(--fill-0, #0038FF)" id="Vector_9" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p1929a000} fill="var(--fill-0, #0038FF)" id="Vector_10" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p12d70a00} fill="var(--fill-0, #0038FF)" id="Vector_11" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
          <path d={svgPaths.p388dc500} fill="var(--fill-0, #0038FF)" id="Vector_12" stroke="var(--stroke-0, #0038FF)" strokeWidth="0.1" />
        </g>
        <defs>
          <clipPath id="clip0_6_364">
            <rect fill="white" height="13" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DepartmentLspd4() {
  return (
    <div className="bg-[rgba(0,56,255,0.3)] h-[60px] relative rounded-[5px] shrink-0 w-full" data-name="DEPARTMENT - LSPD">
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center px-[3px] py-[5px] relative w-full">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11", "--transform-inner-height": "13" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <Layer4 />
            </div>
          </div>
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34.671875", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[#0038ff] text-[12px] text-center text-nowrap">
                <p className="leading-[19px] whitespace-pre">LSPD</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Layer5() {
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

function DepartmentBcso() {
  return (
    <div className="bg-[rgba(230,134,78,0.6)] h-[62px] relative rounded-[5px] shrink-0 w-full" data-name="DEPARTMENT - BCSO">
      <div aria-hidden="true" className="absolute border border-[#e67240] border-dashed inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[62px] items-center justify-center px-[3px] py-[5px] relative w-full">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "13", "--transform-inner-height": "13" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <Layer5 />
            </div>
          </div>
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "37.328125", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative text-[#e67240] text-[12px] text-center text-nowrap">
                <p className="leading-[19px] whitespace-pre">BCSO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Plus1() {
  return (
    <div className="relative shrink-0 size-[6px]" data-name="plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
        <g clipPath="url(#clip0_26_231)" id="plus">
          <path d="M1.25 3H4.75M3 4.75L3 1.25" id="Vector" stroke="var(--stroke-0, #A5A5A5)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_26_231">
            <rect fill="white" height="6" width="6" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#d9d9d9] content-stretch flex items-center justify-center overflow-clip relative rounded-[2px] size-[10px]" data-name="Button">
      <Plus1 />
    </div>
  );
}

function FiltersButtons() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[6px] h-[185px] items-center justify-center left-[538px] top-[33px] w-[21px]" data-name="Filters - Buttons">
      <All />
      <DepartmentLspd4 />
      <DepartmentBcso />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "10", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Button />
        </div>
      </div>
    </div>
  );
}

function FiltrelerBaslik() {
  return (
    <div className="absolute contents left-[542px] top-[27px]" data-name="Filtreler Başlık">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[542px] top-[27px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "8", "--transform-inner-height": "23.5" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[23.5px] relative w-[8px]">
            <div className="absolute inset-[-2.13%_-6.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 25">
                <path d={svgPaths.p2aea4600} id="Vector 4" stroke="url(#paint0_linear_26_234)" strokeLinecap="round" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_234" x1="5" x2="-2.5" y1="-0.5" y2="17.5">
                    <stop stopColor="#A5A5A5" />
                    <stop offset="1" stopColor="white" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[565.5px] top-[70px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "44.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[44.5px]">
            <div className="absolute inset-[-0.5px_-1.12%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 1">
                <path d="M0.5 0.5H45" id="Vector 5" stroke="url(#paint0_linear_26_245)" strokeLinecap="round" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_26_245" x1="0.5" x2="34.5" y1="2.5" y2="-3">
                    <stop stopColor="#A5A5A5" />
                    <stop offset="1" stopColor="white" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[564px] top-[53.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "35", "--transform-inner-height": "5" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[5px] justify-center leading-[0] relative text-[#a5a5a5] text-[10px] tracking-[-0.5px] w-[35px]">
            <p className="leading-[19px]">Filtreler</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Filtreleme() {
  return (
    <div className="absolute contents left-[538px] top-[27px]" data-name="Filtreleme">
      <FiltersButtons />
      <FiltrelerBaslik />
    </div>
  );
}

export default function CalisanArama() {
  return (
    <div className="relative size-full" data-name="çalışan-arama">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "365", "--transform-inner-height": "676" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[676px] rounded-[18px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] w-[365px]" />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[624px] top-[51px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "158", "--transform-inner-height": "23" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[23px] leading-[19px] relative text-[24px] text-black tracking-[-1.2px] w-[158px]">Çalışanlar</p>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[584px] top-[25px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "315", "--transform-inner-height": "25" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <SearchButton />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[625px] top-[248px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "92", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <EkipOlusturma />
        </div>
      </div>
      <div className="absolute flex inset-[5.21%_3.7%_86.58%_91.86%] items-center justify-center">
        <div className="flex-none rotate-[90deg] size-[30px]">
          <IconHomeSimpleDoor />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[446px] top-[24px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "316", "--transform-inner-height": "80" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Profile />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[274px] top-[24px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "316", "--transform-inner-height": "80" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Profile1 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[360px] top-[24px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "316", "--transform-inner-height": "80" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Profile2 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[188px] top-[24px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "316", "--transform-inner-height": "80" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Profile3 />
        </div>
      </div>
      <Filtreleme />
    </div>
  );
}