import { Plus } from 'lucide-react';
import svgPaths from '../../imports/svg-w5pghen4qv';
import svgPathsBCSO from '../../imports/svg-13sui05f4e';

interface FiltersProps {
  activeFilters: string[];
  onFilterChange: (filterId: string) => void;
}

function LSPDIcon() {
  return (
    <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
      <g clipPath="url(#clip0_lspd_filter)">
        <path d={svgPaths.p2d75b900} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p26c33880} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p303c500} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p3add3780} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p1965b000} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p16f13980} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p234e670} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p21af6380} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p114a89f0} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p1929a000} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p12d70a00} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPaths.p388dc500} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
      </g>
      <defs>
        <clipPath id="clip0_lspd_filter">
          <rect fill="white" height="13" width="11" />
        </clipPath>
      </defs>
    </svg>
  );
}

function BCSIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <g clipPath="url(#clip0_bcso_filter)">
        <path d={svgPathsBCSO.p39249900} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPathsBCSO.p2c5acc80} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPathsBCSO.p393e9780} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
      </g>
      <defs>
        <clipPath id="clip0_bcso_filter">
          <rect fill="white" height="13" width="13" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function Filters({
  activeFilters,
  onFilterChange,
}: FiltersProps) {
  const isAllActive = activeFilters.length === 0;
  const isLSPDActive = activeFilters.includes('LSPD');
  const isBCSOActive = activeFilters.includes('BCSO');

  return (
    <div className="flex flex-col gap-2">
      {/* Filters Label */}
      <label
        className="font-['Manrope',sans-serif] uppercase text-[#a5a5a5]"
        style={{
          fontSize: '11px',
          fontWeight: 400,
          letterSpacing: '0.5px',
        }}
      >
        Filtreler
      </label>

      {/* Filter Buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* ALL Button */}
        <button
          onClick={() => onFilterChange('all')}
          className={`px-2 rounded border border-solid transition-all ${
            isAllActive
              ? 'bg-[#d9d9d9] border-[#d9d9d9] text-[#a5a5a5]'
              : 'bg-[#d9d9d9] border-[#d9d9d9] text-[#a5a5a5] hover:bg-[#c0c0c0] hover:border-[#c0c0c0]'
          }`}
          style={{
            height: '21px',
            fontSize: '11px',
            fontWeight: 400,
          }}
        >
          ALL
        </button>

        {/* LSPD Button */}
        <button
          onClick={() => onFilterChange('LSPD')}
          className={`flex items-center justify-center gap-1 px-2 rounded border border-solid transition-all ${
            isLSPDActive
              ? 'bg-[#0038ff4d] border-[#0038ff] text-[#0038ff]'
              : 'bg-[#0038ff4d] border-[#0038ff] text-[#0038ff] hover:bg-[#0038ff33]'
          }`}
          style={{
            height: '21px',
            fontSize: '11px',
            fontWeight: 400,
          }}
        >
          <LSPDIcon />
          <span>LSPD</span>
        </button>

        {/* BCSO Button */}
        <button
          onClick={() => onFilterChange('BCSO')}
          className={`flex items-center justify-center gap-1 px-2 rounded border border-solid transition-all ${
            isBCSOActive
              ? 'bg-[#e6864e99] border-[#e67240] text-[#e67240]'
              : 'bg-[#e6864e99] border-[#e67240] text-[#e67240] hover:bg-[#e6854eb3]'
          }`}
          style={{
            height: '21px',
            fontSize: '11px',
            fontWeight: 400,
          }}
        >
          <BCSIcon />
          <span>BCSO</span>
        </button>

        {/* More Filters Button */}
        <button
          onClick={() => console.log('More filters')}
          className="flex items-center justify-center border border-dashed border-[#a5a5a5] rounded-sm hover:border-black transition-colors"
          style={{
            width: '10px',
            height: '10px',
          }}
        >
          <Plus size={6} className="text-[#a5a5a5]" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}