import svgPaths from "./svg-zxz2wie2hk";

function UsersGroup() {
  return (
    <div className="absolute bottom-[-17.5%] left-0 right-[-20%] top-[-2.5%]" data-name="users-group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="users-group">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p29c19a80} fill="var(--fill-0, #111928)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p8e29180} fill="var(--fill-0, #111928)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p20325280} fill="var(--fill-0, #111928)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconHomeSimpleDoor() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon / Home-simple-door">
      <UsersGroup />
    </div>
  );
}

export default function UnitPatrols() {
  return (
    <div className="bg-[#d9d9d9] relative rounded-[8px] size-full" data-name="Unit / Patrols">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative size-full">
          <IconHomeSimpleDoor />
          <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#040404] text-[12px] tracking-[-0.6px] w-[107px]">
            <p className="leading-[20px]">Unit (Patrols)</p>
          </div>
        </div>
      </div>
    </div>
  );
}