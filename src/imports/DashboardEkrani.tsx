import svgPaths from "./svg-vjtfbl4ldq";
// TODO: Aşağıdaki görseller Figma'dan alınmalı:
// - 760e28b557c524f05f0a2bb2d47898976d13892a.png (Profil fotoğrafı 1)
// - 837aee611f6fe25d9652f071f0e94e56bbeab99b.png (Rectangle 38)
import imgProfilFotografi from "@/assets/c0c2796b8ff4ab183ca5d6a6ce1cf2555120bd3c.png";
import imgProfilFotografi2 from "@/assets/34603f2effda207851634f6f36ddceaaf0658c7f.png";
const imgProfilFotografi1 = imgProfilFotografi;
const imgRectangle38 = '';

function PaperPlane({ className }: { className?: string }) {
  return (
    <div className={className} data-name="paper-plane">
      <div className="absolute inset-[12.5%_20.83%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-7.14%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
            <path d={svgPaths.pe1aa680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return <div className="absolute bg-[red] h-[133px] left-[729px] shadow-[0px_-1px_22.5px_0px_#ff0404] top-[11px] w-[4px]" />;
}

function IconHomeSimpleDoor() {
  return (
    <div className="relative size-[21px]" data-name="Icon / Home-simple-door">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="Icon / Home-simple-door">
          <path d={svgPaths.pfc8da00} fill="var(--fill-0, black)" id="Union" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.4" />
        </g>
      </svg>
    </div>
  );
}

function X() {
  return (
    <div className="absolute left-[740px] size-[12px] top-[132px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="X">
          <circle cx="6" cy="6" fill="var(--fill-0, #FF0000)" fillOpacity="0.5" id="Ellipse 2" r="6" transform="rotate(90 6 6)" />
          <path d={svgPaths.p3c1b2f00} fill="var(--fill-0, black)" id="Vector (Stroke)" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.2" />
        </g>
      </svg>
    </div>
  );
}

function Sekme() {
  return (
    <div className="absolute contents left-[729px] top-0" data-name="Sekme_1">
      <Frame6 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[729px] top-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "155", "--transform-inner-height": "35" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[35px] relative rounded-tl-[15px] rounded-tr-[15px] w-[155px]">
            <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-tl-[15px] rounded-tr-[15px]" />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[736px] top-[12px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconHomeSimpleDoor />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[736px] top-[79px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "88", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] relative text-[#040404] text-[12px] tracking-[-0.6px] w-[88px]">
            <p className="leading-[10px]">Dashboard</p>
          </div>
        </div>
      </div>
      <X />
    </div>
  );
}

function Frame8() {
  return <div className="absolute bg-[red] h-[133px] left-[729px] opacity-40 shadow-[0px_-1px_22.5px_0px_#ff0404] top-[166px] w-[4px]" />;
}

function IconHomeSimpleDoor1() {
  return (
    <div className="opacity-40 relative size-[21px]" data-name="Icon / Home-simple-door">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="Icon / Home-simple-door">
          <path d={svgPaths.p1ac94200} id="Vector" stroke="var(--stroke-0, #111928)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function X1() {
  return (
    <div className="absolute left-[740px] opacity-40 size-[12px] top-[287px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="X">
          <circle cx="6" cy="6" fill="var(--fill-0, #FF0000)" fillOpacity="0.5" id="Ellipse 2" r="6" transform="rotate(90 6 6)" />
          <path d={svgPaths.p3c1b2f00} fill="var(--fill-0, black)" id="Vector (Stroke)" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.2" />
        </g>
      </svg>
    </div>
  );
}

function Sekme1() {
  return (
    <div className="absolute contents left-[729px] top-[155px]" data-name="Sekme_2">
      <Frame8 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[729px] top-[155px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "155", "--transform-inner-height": "35" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[35px] opacity-40 relative rounded-tl-[15px] rounded-tr-[15px] w-[155px]">
            <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-tl-[15px] rounded-tr-[15px]" />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[736px] top-[163px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconHomeSimpleDoor1 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[736px] top-[231px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "88", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] opacity-40 relative text-[#040404] text-[12px] tracking-[-0.6px] w-[88px]">
            <p className="leading-[10px]">Veritabanı</p>
          </div>
        </div>
      </div>
      <X1 />
    </div>
  );
}

function Frame9() {
  return <div className="absolute bg-[red] h-[133px] left-[729px] opacity-40 shadow-[0px_-1px_22.5px_0px_#ff0404] top-[321px] w-[4px]" />;
}

function IconHomeSimpleDoor2() {
  return (
    <div className="opacity-40 relative size-[21px]" data-name="Icon / Home-simple-door">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="Icon / Home-simple-door">
          <path d={svgPaths.p24705300} id="Vector" stroke="var(--stroke-0, #111928)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function X2() {
  return (
    <div className="absolute left-[740px] opacity-40 size-[12px] top-[442px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="X">
          <circle cx="6" cy="6" fill="var(--fill-0, #FF0000)" fillOpacity="0.5" id="Ellipse 2" r="6" transform="rotate(90 6 6)" />
          <path d={svgPaths.p3c1b2f00} fill="var(--fill-0, black)" id="Vector (Stroke)" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.2" />
        </g>
      </svg>
    </div>
  );
}

function Sekme2() {
  return (
    <div className="absolute contents left-[729px] top-[310px]" data-name="Sekme_3">
      <Frame9 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[729px] top-[310px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "155", "--transform-inner-height": "35" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[35px] opacity-40 rounded-tl-[15px] rounded-tr-[15px] w-[155px]" />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[736px] top-[323px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconHomeSimpleDoor2 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[736px] top-[393px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "88", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] opacity-40 relative text-[#040404] text-[12px] tracking-[-0.6px] w-[88px]">
            <p className="leading-[10px]">Dispatch</p>
          </div>
        </div>
      </div>
      <X2 />
    </div>
  );
}

function Graph() {
  return (
    <div className="relative size-full" data-name="Graph">
      <div className="absolute bottom-0 left-[-0.55%] right-[-0.55%] top-[-2.04%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184 51">
          <g id="Graph">
            <path clipRule="evenodd" d={svgPaths.p22ec1480} fill="url(#paint0_linear_1_1608)" fillRule="evenodd" id="Path 2" opacity="0.1" />
            <path d={svgPaths.p3ae53728} id="Path 2_2" stroke="var(--stroke-0, #FF0000)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1608" x1="33.8923" x2="33.8923" y1="28.2908" y2="50.0219">
              <stop stopColor="#FF0000" />
              <stop offset="1" stopColor="white" stopOpacity="0.01" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-[12px] top-[15px] w-[21px]">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <p className="font-['Manrope:Regular',sans-serif] font-normal h-[21px] leading-[normal] relative text-[#a5a5a5] text-[0px] text-[14px] tracking-[-0.7px] w-full">
            <span>{`Düne oranla `}</span>
            <span className="text-[#ff0404]">%30 artış</span>
          </p>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "20", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[12px] relative w-[20px]" data-name="Path">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 0, 0, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12">
                <path d={svgPaths.p19b34a00} fill="var(--fill-0, #FF0000)" id="Path" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center relative shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Frame">
      <div className="basis-0 flex grow h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center min-h-px min-w-px relative shrink-0" style={{ "--transform-inner-width": "118", "--transform-inner-height": "118" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <div className="bg-white h-[118px] rounded-[18px] w-full" />
        </div>
      </div>
      <div className="absolute flex inset-[27.13%_28.81%_2.33%_29.64%] items-center justify-center">
        <div className="flex-none h-[49.022px] rotate-[90deg] w-[182px]">
          <Graph />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[86px] top-[15px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "180", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:Medium',sans-serif] font-medium h-[21px] leading-[normal] relative text-[#a5a5a5] text-[12px] tracking-[-0.6px] w-[180px]">Günlük İşlenen Suçlar</p>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[62.5px] top-[40.5px] translate-x-[-50%] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "51", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[43px] justify-center leading-[0] relative text-[48px] text-black text-center tracking-[-2.4px] w-[51px]">
            <p className="leading-[normal]">31</p>
          </div>
        </div>
      </div>
      <Frame7 />
    </div>
  );
}

function Graph1() {
  return (
    <div className="relative size-full" data-name="Graph">
      <div className="absolute bottom-0 left-[-0.55%] right-[-0.55%] top-[-2.04%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184 51">
          <g id="Graph">
            <path clipRule="evenodd" d={svgPaths.p15ce200} fill="url(#paint0_linear_1_1602)" fillRule="evenodd" id="Path 2" opacity="0.1" />
            <path d={svgPaths.p3ae53728} id="Path 2_2" stroke="var(--stroke-0, #4ADE80)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1602" x1="33.8923" x2="33.8923" y1="28.2901" y2="50.0212">
              <stop stopColor="#4ADE80" />
              <stop offset="1" stopColor="white" stopOpacity="0.01" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-[2px] items-center justify-center ml-[12px] mt-[15px] relative w-[21px]">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <p className="font-['Manrope:Regular',sans-serif] font-normal h-[21px] leading-[normal] relative text-[#a5a5a5] text-[0px] text-[14px] tracking-[-0.7px] w-full">
            <span>{`Düne oranla `}</span>
            <span className="font-['Manrope:Bold',sans-serif] font-bold text-green-400">%20 artış</span>
          </p>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "20", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[12px] relative w-[20px]" data-name="Path">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(74, 222, 128, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12">
                <path d={svgPaths.p19b34a00} fill="var(--fill-0, #4ADE80)" id="Path" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CozulenVaka() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Çözülen_Vaka">
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-0 mt-0 relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "258", "--transform-inner-height": "118" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[118px] rounded-[18px] w-[258px]" />
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[182px] items-center justify-center ml-[29.64%] mt-[27.13%] relative w-[49.022px]">
        <div className="flex-none h-[49.022px] rotate-[90deg] w-[182px]">
          <Graph1 />
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[86px] mt-[15px] relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "180", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:Medium',sans-serif] font-medium h-[21px] leading-[normal] relative text-[#a5a5a5] text-[12px] tracking-[-0.6px] w-[180px]">Günlük Çözülen Vaka Sayısı</p>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[62.5px] mt-[40.5px] relative translate-x-[-50%] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "51", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[43px] justify-center leading-[0] relative text-[48px] text-black text-center tracking-[-2.4px] w-[51px]">
            <p className="leading-[normal]">9</p>
          </div>
        </div>
      </div>
      <Frame10 />
    </div>
  );
}

function Graph2() {
  return (
    <div className="relative size-full" data-name="Graph">
      <div className="absolute bottom-0 left-[-0.55%] right-[-0.55%] top-[-2.04%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184 51">
          <g id="Graph">
            <path clipRule="evenodd" d={svgPaths.p15ce200} fill="url(#paint0_linear_1_1598)" fillRule="evenodd" id="Path 2" opacity="0.1" />
            <path d={svgPaths.p3ae53728} id="Path 2_2" stroke="var(--stroke-0, #FF0000)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1598" x1="33.8923" x2="33.8923" y1="28.2901" y2="50.0212">
              <stop stopColor="#FF0000" />
              <stop offset="1" stopColor="white" stopOpacity="0.01" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col items-center justify-center ml-[12px] mt-[15px] relative w-[21px]">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <p className="font-['Manrope:Regular',sans-serif] font-normal h-[21px] leading-[normal] relative text-[#a5a5a5] text-[0px] text-[14px] tracking-[-0.7px] w-full">
            <span>{`Düne oranla `}</span>
            <span className="text-[#ff0404]">%30 artış</span>
          </p>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "20", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[12px] relative w-[20px]" data-name="Path">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 0, 0, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12">
                <path d={svgPaths.p19b34a00} fill="var(--fill-0, #FF0000)" id="Path" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IslenenSuclar() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="İşlenen_Suçlar">
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-0 mt-0 relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "258", "--transform-inner-height": "118" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[118px] rounded-[18px] w-[258px]" />
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[182px] items-center justify-center ml-[29.64%] mt-[27.13%] relative w-[49.022px]">
        <div className="flex-none h-[49.022px] rotate-[90deg] w-[182px]">
          <Graph2 />
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[86px] mt-[15px] relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "180", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:Medium',sans-serif] font-medium h-[21px] leading-[normal] relative text-[#a5a5a5] text-[12px] tracking-[-0.6px] w-[180px]">Günlük İşlenen Suçlar</p>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[62.5px] mt-[40.5px] relative translate-x-[-50%] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "51", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[43px] justify-center leading-[0] relative text-[48px] text-black text-center tracking-[-2.4px] w-[51px]">
            <p className="leading-[normal]">31</p>
          </div>
        </div>
      </div>
      <Frame11 />
    </div>
  );
}

function Grafikler() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[18px] items-start left-[581px] top-[24px] w-[118px]" data-name="Grafikler">
      <Frame />
      <CozulenVaka />
      <IslenenSuclar />
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full">
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-0 mt-0 relative w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "290", "--transform-inner-height": "37" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[37px] relative rounded-[20.5px] w-[290px]">
            <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[20.5px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)]" />
          </div>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center ml-[9px] mt-[141.08px] relative translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "240", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[19px] justify-center leading-[0] relative text-[11px] text-black tracking-[-0.55px] w-[240px]">
            <p className="leading-[19px]">Selam arkadaşlarrrrr...!!!!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GonderButonu() {
  return (
    <div className="h-[38px] relative shrink-0 w-[37px]" data-name="Gönder Butonu">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "38", "--transform-inner-height": "37" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-[#406fff] h-[37px] rounded-[18.5px] w-[38px]" />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <div className="flex-none rotate-[180deg]">
          <PaperPlane className="overflow-clip relative size-[24px]" />
        </div>
      </div>
    </div>
  );
}

function MesajYazmaDosyaEklemeGonderme() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14px] items-center justify-center left-[calc(50%-309px)] top-[46px] translate-x-[-50%] w-[37px]" data-name="Mesaj Yazma - Dosya Ekleme - Gönderme">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16.90625", "--transform-inner-height": "16.90625" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="relative size-[16.917px]" data-name="Vector">
            <div className="absolute inset-[-11.82%]" style={{ "--stroke-0": "rgba(64, 111, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                <path d={svgPaths.p15ff0040} id="Vector" stroke="var(--stroke-0, #406FFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Group />
      <GonderButonu />
    </div>
  );
}

function Group1() {
  return (
    <div className="h-[145px] relative w-[33.385px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 145">
        <g id="Group 3">
          <rect fill="var(--fill-0, #2FCC59)" height="33" id="Rectangle 16" rx="10" transform="rotate(90 33.385 1.44248e-06)" width="133" x="33.385" y="1.44248e-06" />
          <path d={svgPaths.p2a066500} fill="var(--fill-0, #2FCC59)" id="Vector 2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[150px] left-[497px] top-[99px] w-[42px]">
      <div className="absolute flex h-[145px] items-center justify-center left-[5px] top-0 w-[33.385px]">
        <div className="flex-none scale-y-[-100%]">
          <Group1 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[11.39px] top-[101.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "149", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[22px] justify-center leading-[0] relative text-[11px] text-white tracking-[-0.55px] w-[149px]">
            <p className="leading-[19px]">Selamlar arkadaşlar...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfilFotografi() {
  return (
    <div className="pointer-events-none relative rounded-[19px] size-[38px]" data-name="Profil_Fotoğrafı">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[19px] size-full" src={imgProfilFotografi} />
      <div aria-hidden="true" className="absolute border-2 border-[#2fcc59] border-solid inset-0 rounded-[19px]" />
    </div>
  );
}

function ChatBalonu() {
  return (
    <div className="absolute contents left-[478px] top-[52px]" data-name="Chat_Balonu_1">
      <Frame1 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[478px] top-[52px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "38", "--transform-inner-height": "38" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <ProfilFotografi />
        </div>
      </div>
    </div>
  );
}

function ProfilFotografi1() {
  return (
    <div className="pointer-events-none relative rounded-[19px] size-[38px]" data-name="Profil_Fotoğrafı">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[19px] size-full" src={imgProfilFotografi1} />
      <div aria-hidden="true" className="absolute border-[#406fff] border-[3px] border-solid inset-0 rounded-[19px]" />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute h-[207px] left-[261.61px] top-[155px] w-[225.385px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 226 207">
        <g id="Group 3">
          <rect fill="var(--fill-0, #406FFF)" height="225" id="Rectangle 16" rx="10" transform="rotate(90 225.385 9.83506e-06)" width="195" x="225.385" y="9.83506e-06" />
          <path d={svgPaths.p35eed980} fill="var(--fill-0, #406FFF)" id="Vector 2" />
        </g>
      </svg>
    </div>
  );
}

function ChatBalonu1() {
  return (
    <div className="absolute contents left-[243px] top-[155px]" data-name="Chat_Balonu_2">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[243px] top-[376px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "38", "--transform-inner-height": "38" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <ProfilFotografi1 />
        </div>
      </div>
      <Group2 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[274px] top-[167px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "171", "--transform-inner-height": "207" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold h-[207px] leading-[19px] relative text-[11px] text-white tracking-[-0.55px] w-[171px]">{`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in quam ante. Donec rhoncus, ante ut ultricies laoreet, lorem quam suscipit elit, nec efficitur felis augue vel risus. Pellentesque volutpat sagittis faucibus. Fusce ullamcorper consequat mauris vel tempor. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. `}</p>
        </div>
      </div>
    </div>
  );
}

function ProfilFotografi2() {
  return (
    <div className="pointer-events-none relative rounded-[19px] size-[38px]" data-name="Profil_Fotoğrafı">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[19px] size-full" src={imgProfilFotografi2} />
      <div aria-hidden="true" className="absolute border-2 border-[#406fff] border-solid inset-0 rounded-[19px]" />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute h-[207px] left-[120.62px] top-[155px] w-[122.384px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 123 207">
        <g id="Group 3">
          <rect fill="var(--fill-0, #406FFF)" height="122.176" id="Rectangle 16" rx="10" transform="rotate(90 122.385 9.83506e-06)" width="195" x="122.385" y="9.83506e-06" />
          <path d={svgPaths.p26cf14b0} fill="var(--fill-0, #406FFF)" id="Vector 2" />
        </g>
      </svg>
    </div>
  );
}

function ChatBalonu2() {
  return (
    <div className="absolute contents left-[102px] top-[155px]" data-name="Chat_Balonu_2">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[102px] top-[376px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "38", "--transform-inner-height": "38" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <ProfilFotografi2 />
        </div>
      </div>
      <Group3 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[133px] top-[167px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "171", "--transform-inner-height": "100" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <p className="font-['Manrope:SemiBold',sans-serif] font-semibold h-[100px] leading-[19px] relative text-[11px] text-white tracking-[-0.55px] w-[171px]">{`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in quam ante. Donec rhoncus, ante ut ultricies laoreet, lorem quam suscipit elit, `}</p>
        </div>
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className="absolute contents left-[23px] top-[26px]" data-name="Chat">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[23px] top-[26px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "413", "--transform-inner-height": "540" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[540px] rounded-[18px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] w-[413px]" />
        </div>
      </div>
      <MesajYazmaDosyaEklemeGonderme />
      <ChatBalonu />
      <ChatBalonu1 />
      <ChatBalonu2 />
    </div>
  );
}

function IconDuyuru() {
  return (
    <div className="relative size-[16px]" data-name="ICON - Duyuru">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_1696)" id="ICON - Duyuru">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 5.33333V8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 10.6667H8.00667" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_1_1696">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DuyuruTab() {
  return (
    <div className="absolute bg-red-600 h-[79px] left-[7px] rounded-[6px] top-[7px] w-[26px]" data-name="Duyuru Tab">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[4px] top-[49.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "49", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[18px] justify-center leading-[0] relative text-[14px] text-white tracking-[-0.28px] w-[49px]">
            <p className="leading-[20px]">Duyuru</p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[5px] top-[6px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconDuyuru />
        </div>
      </div>
    </div>
  );
}

function Duyuru() {
  return (
    <div className="absolute bg-red-50 h-[353px] left-[478px] rounded-[10px] top-[467px] w-[40px]" data-name="Duyuru 1">
      <div aria-hidden="true" className="absolute border border-red-300 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <DuyuruTab />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[7px] top-[200px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "214", "--transform-inner-height": "26" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] relative text-[14px] text-black tracking-[-0.28px] w-[214px]">
            <p className="leading-[20px]">Oyuna gelen güncellemer...</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[93.39%_40%_5.46%_40%] items-center justify-center">
        <div className="flex-none h-[8px] rotate-[90deg] w-[4.057px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-12.5%_-24.65%]" style={{ "--stroke-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 10">
                <path d="M1 8.99999L5.05747 5L1 1" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconDuyuru1() {
  return (
    <div className="relative size-[16px]" data-name="ICON - Duyuru">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_1696)" id="ICON - Duyuru">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 5.33333V8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 10.6667H8.00667" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_1_1696">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DuyuruTab1() {
  return (
    <div className="absolute bg-yellow-500 h-[79px] left-[7px] rounded-[6px] top-[7px] w-[26px]" data-name="Duyuru Tab">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[4px] top-[49.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "49", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[18px] justify-center leading-[0] relative text-[14px] text-white tracking-[-0.28px] w-[49px]">
            <p className="leading-[20px]">Duyuru</p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[5px] top-[6px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconDuyuru1 />
        </div>
      </div>
    </div>
  );
}

function Duyuru1() {
  return (
    <div className="absolute bg-red-50 h-[353px] left-[435px] rounded-[10px] top-[467px] w-[40px]" data-name="Duyuru 2">
      <div aria-hidden="true" className="absolute border border-[rgba(220,195,34,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <DuyuruTab1 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[7px] top-[200px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "214", "--transform-inner-height": "26" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] relative text-[14px] text-black tracking-[-0.28px] w-[214px]">
            <p className="leading-[20px]">Davranış kuralları hakkında...</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[93.39%_40%_5.46%_40%] items-center justify-center">
        <div className="flex-none h-[8px] rotate-[90deg] w-[4.057px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-12.5%_-24.65%]" style={{ "--stroke-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 10">
                <path d="M1 8.99999L5.05747 5L1 1" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconDuyuru2() {
  return (
    <div className="relative size-[16px]" data-name="ICON - Duyuru">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_1696)" id="ICON - Duyuru">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 5.33333V8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 10.6667H8.00667" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_1_1696">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DuyuruTab2() {
  return (
    <div className="absolute bg-green-400 h-[79px] left-[7px] rounded-[6px] top-[7px] w-[26px]" data-name="Duyuru Tab">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[4px] top-[49.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "49", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[18px] justify-center leading-[0] relative text-[14px] text-white tracking-[-0.28px] w-[49px]">
            <p className="leading-[20px]">Duyuru</p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[5px] top-[6px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconDuyuru2 />
        </div>
      </div>
    </div>
  );
}

function Duyuru2() {
  return (
    <div className="absolute bg-red-50 h-[353px] left-[392px] rounded-[10px] top-[467px] w-[40px]" data-name="Duyuru 3">
      <div aria-hidden="true" className="absolute border border-[rgba(47,204,89,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <DuyuruTab2 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[7px] top-[200px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "214", "--transform-inner-height": "26" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] relative text-[14px] text-black tracking-[-0.28px] w-[214px]">
            <p className="leading-[20px]">Güncelleme detayları hakkında...</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[93.39%_40%_5.46%_40%] items-center justify-center">
        <div className="flex-none h-[8px] rotate-[90deg] w-[4.057px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-12.5%_-24.65%]" style={{ "--stroke-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 10">
                <path d="M1 8.99999L5.05747 5L1 1" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconDuyuru3() {
  return (
    <div className="relative size-[16px]" data-name="ICON - Duyuru">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_1696)" id="ICON - Duyuru">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 5.33333V8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 10.6667H8.00667" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_1_1696">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function DuyuruTab3() {
  return (
    <div className="absolute bg-red-600 h-[79px] left-[7px] rounded-[6px] top-[7px] w-[26px]" data-name="Duyuru Tab">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[4px] top-[49.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "49", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[18px] justify-center leading-[0] relative text-[14px] text-white tracking-[-0.28px] w-[49px]">
            <p className="leading-[20px]">Duyuru</p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[5px] top-[6px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <IconDuyuru3 />
        </div>
      </div>
    </div>
  );
}

function Duyuru3() {
  return (
    <div className="absolute bg-red-50 h-[353px] left-[349px] rounded-[10px] top-[467px] w-[40px]" data-name="Duyuru 4">
      <div aria-hidden="true" className="absolute border border-red-300 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <DuyuruTab3 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[7px] top-[200px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "214", "--transform-inner-height": "26" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] relative text-[14px] text-black tracking-[-0.28px] w-[214px]">
            <p className="leading-[20px]">Yarın gelecek olan güncelleme...</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[93.39%_40%_5.46%_40%] items-center justify-center">
        <div className="flex-none h-[8px] rotate-[90deg] w-[4.057px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-12.5%_-24.65%]" style={{ "--stroke-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 10">
                <path d="M1 8.99999L5.05747 5L1 1" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Ekle() {
  return (
    <div className="absolute bg-green-50 box-border content-stretch flex flex-col gap-[5px] h-[64px] items-center justify-center left-[316px] px-0 py-[5px] rounded-[5px] top-[755px] w-[26px]" data-name="Ekle">
      <div aria-hidden="true" className="absolute border border-[#23ad55] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "10", "--transform-inner-height": "10" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="relative size-[10px]" data-name="Vector">
            <div className="absolute inset-[-10%]" style={{ "--stroke-0": "rgba(35, 173, 85, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <path d="M1 6H11M6 11L6 1" id="Vector" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "27.6875", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative text-[#23ad55] text-[14px] text-nowrap tracking-[-0.28px]">
            <p className="leading-[20px] whitespace-pre">Ekle</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemIcons() {
  return (
    <div className="relative size-[12px]" data-name="System Icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_1_2039)" id="System Icons">
          <path d={svgPaths.pc1a2200} id="Vector" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.5 1.5H10.5V4.5" id="Vector_2" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M5 7L10.5 1.5" id="Vector_3" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_1_2039">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function TumunuGor() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[5px] h-[111px] items-center justify-center left-[524px] px-0 py-[5px] rounded-[5px] top-[708px] w-[26px]" data-name="Tümünü_Gör">
      <div aria-hidden="true" className="absolute border border-green-600 border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "81.1875", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative text-[#23ad55] text-[14px] text-nowrap tracking-[-0.28px]">
            <p className="leading-[20px] whitespace-pre">Tümünü Gör</p>
          </div>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "12", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <SystemIcons />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative size-[30px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g clipPath="url(#clip0_1_1619)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p3a67eed0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p39404900} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.pc104d80} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_1619">
            <rect fill="white" height="30" width="30" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Duyurular() {
  return (
    <div className="absolute contents left-[303px] top-[454px]" data-name="Duyurular">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[303px] top-[454px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "380", "--transform-inner-height": "260" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[260px] rounded-[18px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] w-[380px]" />
        </div>
      </div>
      <Duyuru />
      <Duyuru1 />
      <Duyuru2 />
      <Duyuru3 />
      <Ekle />
      <TumunuGor />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[528px] top-[545.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "95", "--transform-inner-height": "23" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[23px] justify-center leading-[0] relative text-[20px] text-black tracking-[-1px] w-[95px]">
            <p className="leading-[15px]">Duyurular</p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.9659258127212524)+(var(--transform-inner-height)*0.25881901383399963)))] items-center justify-center left-[520.63px] top-[463px] w-[calc(1px*((var(--transform-inner-height)*0.9659258127212524)+(var(--transform-inner-width)*0.25881901383399963)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "30" } as React.CSSProperties}>
        <div className="flex-none rotate-[75deg]">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Flag() {
  return (
    <div className="relative size-full" data-name="flag">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="flag">
          <path d={svgPaths.p1678ec80} id="Vector" stroke="var(--stroke-0, #111928)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute left-[4px] size-[18px] top-[4px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_1_1554)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p2272fd40} id="Vector_2" stroke="var(--stroke-0, #A5A5A5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p4056680} id="Vector_3" stroke="var(--stroke-0, #A5A5A5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_1554">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Reflesh() {
  return (
    <div className="bg-white relative rounded-[24px] size-[26px]" data-name="Reflesh">
      <div className="overflow-clip relative rounded-[inherit] size-[26px]">
        <Frame3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_0px_12.9px_-3px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function Flag1() {
  return (
    <div className="absolute left-[6px] size-[14px] top-[6px]" data-name="flag">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="flag">
          <path d={svgPaths.p2438f80} id="Vector" stroke="var(--stroke-0, #111928)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function SystemIcons1() {
  return (
    <div className="absolute left-[86px] size-[14px] top-[6px]" data-name="System Icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="System Icons">
          <path d={svgPaths.p11263c80} id="Vector" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M8.75 1.75H12.25V5.25" id="Vector_2" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M5.83333 8.16667L12.25 1.75" id="Vector_3" stroke="var(--stroke-0, #23AD55)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Dispatch() {
  return (
    <div className="bg-white h-[26px] relative rounded-[5px] w-[106px]" data-name="Dispatch">
      <div className="h-[26px] overflow-clip relative rounded-[inherit] w-[106px]">
        <Flag1 />
        <div className="absolute flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[18px] justify-center leading-[0] left-[22px] text-[12px] text-black top-[13px] tracking-[-0.6px] translate-y-[-50%] w-[51px]">
          <p className="leading-[0px]">Dispatch</p>
        </div>
        <SystemIcons1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#23ad55] border-solid inset-0 pointer-events-none rounded-[5px] shadow-[0px_0px_12.9px_-3px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute h-[25px] left-[9px] top-[54px] w-[70px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 25">
        <g id="Group 42">
          <path d={svgPaths.p23be7000} fill="var(--fill-0, #0038FF)" id="Rectangle 39" />
          <path d={svgPaths.p5b18980} fill="var(--fill-0, #0038FF)" id="Vector 6" />
          <path d={svgPaths.p339b4800} fill="var(--fill-0, #0038FF)" id="Vector 7" />
        </g>
      </svg>
    </div>
  );
}

function MapPinAlt() {
  return (
    <div className="absolute inset-[31.03%_83.38%_41.38%_9.37%]" data-name="map-pin-alt">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="map-pin-alt">
          <path clipRule="evenodd" d={svgPaths.p3dbd9300} fill="var(--fill-0, #FF0404)" fillRule="evenodd" id="Subtract" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[9px] top-[9px]">
      <div className="absolute left-[9px] pointer-events-none rounded-[6px] size-[70px] top-[9px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[6px] size-full" src={imgRectangle38} />
        <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 rounded-[6px]" />
      </div>
      <Group4 />
      <div className="absolute flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[10px] justify-center leading-[0] left-[44.5px] text-[8px] text-center text-white top-[calc(50%+29.5px)] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[63px]">
        <p className="leading-[19px]">Adalet Mah.</p>
      </div>
      <MapPinAlt />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[11px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_1_1539)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p314cfe00} fill="var(--fill-0, #0038FF)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_1539">
            <rect fill="white" height="11" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function GpsButton() {
  return (
    <div className="absolute bg-[rgba(0,56,255,0.3)] h-[16px] left-[245px] rounded-[19px] top-[63px] w-[78px]" data-name="GPS Button">
      <div className="content-stretch flex gap-[2px] h-[16px] items-center justify-center overflow-clip relative rounded-[inherit] w-[78px]">
        <Frame4 />
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#0038ff] text-[10px] tracking-[-0.5px] w-[55px]">
          <p className="leading-[19px]">GPS’e Ayarla</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-[19px]" />
    </div>
  );
}

function OlayKod() {
  return (
    <div className="absolute bg-[rgba(237,0,0,0.35)] h-[16px] left-[289px] rounded-[2px] top-[9px] w-[33px]" data-name="Olay Kod">
      <div className="box-border content-stretch flex gap-[10px] h-[16px] items-center justify-center overflow-clip px-[2px] py-0 relative rounded-[inherit] w-[33px]">
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#ed0000] text-[12px] text-center tracking-[-0.6px] w-[31px]">
          <p className="leading-[19px]">#12</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ed0000] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function OlayKodu() {
  return (
    <div className="absolute contents left-[257px] top-[9px]" data-name="Olay Kodu">
      <div className="absolute flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[16px] justify-center leading-[0] left-[257px] text-[12px] text-black top-[17px] tracking-[-0.6px] translate-y-[-50%] w-[28px]">
        <p className="leading-[19px]">Kod:</p>
      </div>
      <OlayKod />
    </div>
  );
}

function OlayKod1() {
  return (
    <div className="absolute bg-[rgba(237,0,0,0.35)] h-[18px] left-[267px] rounded-[2px] top-[35px] w-[54px]" data-name="Olay Kod">
      <div className="box-border content-stretch flex gap-[10px] h-[18px] items-center justify-center overflow-clip px-[2px] py-0 relative rounded-[inherit] w-[54px]">
        <p className="font-['Manrope:Bold',sans-serif] font-bold h-[14px] leading-[12px] relative shrink-0 text-[#ed0000] text-[12px] text-center tracking-[-0.6px] w-[67px]">Soygun</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ed0000] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function AracMarkasi() {
  return (
    <div className="absolute contents left-[267px] top-[35px]" data-name="Araç Markası">
      <OlayKod1 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-[#0038ff] h-[12px] relative rounded-tl-[20px] rounded-tr-[20px] w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[4px] h-[12px] items-center justify-center px-[12px] py-0 relative w-full">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[9px] justify-center leading-[0] relative shrink-0 text-[8px] text-center text-white tracking-[-0.4px] w-[112px]">
            <p className="leading-[19px]">Beta Takımı Yolda</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlfaTakimiIlgileniyor() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[3.5px] pt-0 px-0 relative w-[12px]" data-name="Alfa Takımı İlgileniyor">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "26", "--transform-inner-height": "8.5" } as React.CSSProperties}>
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
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-full" style={{ "--transform-inner-width": "12", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <Frame12 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "25.5", "--transform-inner-height": "8.5" } as React.CSSProperties}>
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

function SoygunIhbari() {
  return (
    <div className="bg-white h-[87px] relative rounded-[8px] w-[331px]" data-name="Soygun ihbarı">
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Group5 />
      <p className="absolute font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[26px] leading-[19px] left-[87px] text-[16px] text-black top-[9px] tracking-[-0.8px] w-[150px]">Kuyumcu Soygunu</p>
      <p className="absolute font-['Manrope:Regular',sans-serif] font-normal h-[20px] leading-[10px] left-[87px] text-[8px] text-black top-[36px] tracking-[-0.4px] w-[120px]">1.70 boylarında siyah sweatli erkek kuyumcu dükkanı soygunu...</p>
      <GpsButton />
      <OlayKodu />
      <AracMarkasi />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[82.5px] top-[-12px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "12", "--transform-inner-height": "56.5" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <AlfaTakimiIlgileniyor />
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="h-[25px] mb-[-10px] relative shrink-0 w-[70px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 25">
        <g id="Group 42">
          <path d={svgPaths.p23be7000} fill="var(--fill-0, #0038FF)" id="Rectangle 39" />
          <path d={svgPaths.p5b18980} fill="var(--fill-0, #0038FF)" id="Vector 6" />
          <path d={svgPaths.p339b4800} fill="var(--fill-0, #0038FF)" id="Vector 7" />
        </g>
      </svg>
    </div>
  );
}

function MapPinAlt1() {
  return (
    <div className="absolute inset-[25.72%_34.29%_40%_31.43%]" data-name="map-pin-alt">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 25">
        <g id="map-pin-alt">
          <path clipRule="evenodd" d={svgPaths.pd68c900} fill="var(--fill-0, #FF0404)" fillRule="evenodd" id="Subtract" />
        </g>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-[#0038ff] h-[10px] left-0 rounded-br-[6px] rounded-tl-[6px] top-0 w-[33px]">
        <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-br-[6px] rounded-tl-[6px]" />
      </div>
      <div className="absolute flex h-[10px] items-center justify-center left-[37px] top-0 w-[33px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-[#0038ff] h-[10px] relative rounded-br-[6px] rounded-tl-[6px] w-[33px]">
            <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-br-[6px] rounded-tl-[6px]" />
          </div>
        </div>
      </div>
      <div className="absolute flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[6px] justify-center leading-[0] left-[53px] text-[#a9bcff] text-[6px] text-center top-[5px] tracking-[-0.3px] translate-x-[-50%] translate-y-[-50%] w-[28px]">
        <p className="leading-[19px]">Harita</p>
      </div>
      <div className="absolute flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[6px] justify-center leading-[0] left-[16px] text-[#a9bcff] text-[6px] text-center top-[5px] tracking-[-0.3px] translate-x-[-50%] translate-y-[-50%] w-[28px]">
        <p className="leading-[19px]">Görsel</p>
      </div>
    </div>
  );
}

function Map() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[10px] pt-0 px-0 relative shrink-0 w-[70px]" data-name="Map">
      <div className="h-[70px] mb-[-10px] pointer-events-none relative rounded-[6px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[6px] size-full" src={imgRectangle38} />
        <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 rounded-[6px]" />
      </div>
      <Group7 />
      <div className="absolute flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[10px] justify-center leading-[0] left-[35.5px] text-[8px] text-center text-white top-[calc(50%+29.5px)] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[63px]">
        <p className="leading-[19px]">Adalet Mah.</p>
      </div>
      <MapPinAlt1 />
      <Group6 />
    </div>
  );
}

function Text() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[3px] items-start px-[6px] py-0 relative shrink-0 text-black w-[134px]" data-name="Text">
      <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[26px] justify-center leading-[0] relative shrink-0 text-[20px] tracking-[-1px] w-full">
        <p className="leading-[19px]">Araç Gaspı</p>
      </div>
      <p className="font-['Manrope:Regular',sans-serif] font-normal h-[20px] leading-[10px] relative shrink-0 text-[8px] tracking-[-0.4px] w-[120px]">1.70 boylarında siyah sweatli erkek Jaguar Race model aracı gasp etti.</p>
    </div>
  );
}

function OlayKod2() {
  return (
    <div className="[grid-area:1_/_1] bg-[rgba(237,0,0,0.35)] h-[16px] ml-[32px] mt-0 relative rounded-[2px] w-[33px]" data-name="Olay Kod">
      <div className="box-border content-stretch flex gap-[10px] h-[16px] items-center justify-center overflow-clip px-[2px] py-0 relative rounded-[inherit] w-[33px]">
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#ed0000] text-[12px] text-center tracking-[-0.6px] w-[31px]">
          <p className="leading-[19px]">#12</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ed0000] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function OlayKodu1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Olay Kodu">
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[16px] justify-center leading-[0] ml-0 mt-[8px] relative text-[12px] text-black tracking-[-0.6px] translate-y-[-50%] w-[28px]">
        <p className="leading-[19px]">Kod:</p>
      </div>
      <OlayKod2 />
    </div>
  );
}

function OlayKod3() {
  return (
    <div className="[grid-area:1_/_1] bg-[rgba(237,0,0,0.35)] h-[16px] ml-[34px] mt-0 relative rounded-[2px] w-[72px]" data-name="Olay Kod">
      <div className="box-border content-stretch flex gap-[10px] h-[16px] items-center justify-center overflow-clip px-[2px] py-0 relative rounded-[inherit] w-[72px]">
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#ed0000] text-[12px] text-center tracking-[-0.6px] w-[67px]">
          <p className="leading-[19px]">Jaguar Race</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ed0000] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function AracMarkasi1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Araç Markası">
      <OlayKod3 />
      <div className="[grid-area:1_/_1] flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[16px] justify-center leading-[0] ml-0 mt-[8px] relative text-[12px] text-black tracking-[-0.6px] translate-y-[-50%] w-[33px]">
        <p className="leading-[19px]">Araç:</p>
      </div>
    </div>
  );
}

function Infos() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] items-end leading-[0] relative shrink-0 w-[106px]" data-name="Infos">
      <OlayKodu1 />
      <AracMarkasi1 />
    </div>
  );
}

function Frame13() {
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

function AlfaTakimiIlgileniyor1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[3.5px] pt-0 px-0 relative w-[12px]" data-name="Alfa Takımı İlgileniyor">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "26", "--transform-inner-height": "8.5" } as React.CSSProperties}>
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
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-full" style={{ "--transform-inner-width": "12", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] w-full">
          <Frame13 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center mb-[-3.5px] relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "25.5", "--transform-inner-height": "8.5" } as React.CSSProperties}>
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

function Renk() {
  return (
    <div className="bg-[rgba(255,0,0,0.5)] h-[15px] relative rounded-[10px] shrink-0 w-[46px]" data-name="Renk">
      <div className="content-stretch flex gap-[10px] h-[15px] items-center justify-center overflow-clip relative rounded-[inherit] w-[46px]">
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#d20000] text-[10px] text-center tracking-[-0.5px] w-[49px]">
          <p className="leading-[19px]">Kırmızı</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cc0000] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Model() {
  return (
    <div className="bg-[#d9d9d9] h-[16px] relative rounded-[10px] shrink-0 w-[41px]" data-name="Model">
      <div className="content-stretch flex gap-[10px] h-[16px] items-center justify-center overflow-clip relative rounded-[inherit] w-[41px]">
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#898989] text-[10px] text-center tracking-[-0.5px] w-[30px]">
          <p className="leading-[19px]">Sedan</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#939393] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Plaka() {
  return (
    <div className="bg-[#d9d9d9] h-[15px] relative rounded-[10px] shrink-0 w-[57px]" data-name="Plaka">
      <div className="content-stretch flex gap-[10px] h-[15px] items-center justify-center overflow-clip relative rounded-[inherit] w-[57px]">
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#898989] text-[10px] text-center tracking-[-0.5px] w-[49px]">
          <p className="leading-[19px]">#26BP236</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#939393] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 size-[11px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_1_1539)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p314cfe00} fill="var(--fill-0, #0038FF)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_1539">
            <rect fill="white" height="11" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function GpsButton1() {
  return (
    <div className="bg-[rgba(0,56,255,0.3)] h-[16px] relative rounded-[19px] shrink-0 w-[78px]" data-name="GPS Button">
      <div className="content-stretch flex gap-[2px] h-[16px] items-center justify-center overflow-clip relative rounded-[inherit] w-[78px]">
        <Frame5 />
        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[14px] justify-center leading-[0] relative shrink-0 text-[#0038ff] text-[10px] tracking-[-0.5px] w-[55px]">
          <p className="leading-[19px]">GPS’e Ayarla</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-[19px]" />
    </div>
  );
}

function Badges() {
  return (
    <div className="bg-white content-stretch flex gap-[5px] h-0 items-end justify-end relative shrink-0 w-[313px]" data-name="Badges">
      <Renk />
      <Model />
      <Plaka />
      <GpsButton1 />
    </div>
  );
}

function AracIhbari() {
  return (
    <div className="bg-white box-border content-start flex flex-wrap gap-px items-start px-[7px] py-[8px] relative rounded-[8px] w-[326px]" data-name="Araç İhbarı">
      <div aria-hidden="true" className="absolute border border-[#0038ff] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Map />
      <Text />
      <Infos />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[80.5px] top-[-12px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "12", "--transform-inner-height": "56.5" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <AlfaTakimiIlgileniyor1 />
        </div>
      </div>
      <Badges />
    </div>
  );
}

function SonIhbarlar() {
  return (
    <div className="absolute bg-white h-[380px] left-[23px] rounded-[18px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] top-[454px] w-[260px]" data-name="Son-İhbarlar">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[225px] top-[100.5px] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "113", "--transform-inner-height": "23" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold h-[23px] justify-center leading-[0] relative text-[20px] text-black tracking-[-1px] w-[113px]">
            <p className="leading-[15px]">Son İhbarlar</p>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[4.47%_3.85%_88.68%_86.15%] items-center justify-center">
        <div className="flex-none rotate-[90deg] size-[26px]">
          <Flag />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[224px] top-[232px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "26", "--transform-inner-height": "26" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Reflesh />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[224px] top-[263px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "106", "--transform-inner-height": "26" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Dispatch />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[116px] top-[24px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "331", "--transform-inner-height": "87" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <SoygunIhbari />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[16px] top-[26px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "326", "--transform-inner-height": "101" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <AracIhbari />
        </div>
      </div>
    </div>
  );
}

export default function DashboardEkrani() {
  return (
    <div className="relative size-full" data-name="Dashboard_Ekranı">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "861", "--transform-inner-height": "729" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="bg-white h-[729px] relative rounded-bl-[20px] rounded-br-[20px] rounded-tr-[20px] w-[861px]" data-name="Dashboard_Ekranı">
            <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-bl-[20px] rounded-br-[20px] rounded-tr-[20px] shadow-[0px_10px_30.1px_-16px_rgba(0,0,0,0.25)]" />
          </div>
        </div>
      </div>
      <Sekme />
      <Sekme1 />
      <Sekme2 />
      <Grafikler />
      <Chat />
      <Duyurular />
      <SonIhbarlar />
    </div>
  );
}