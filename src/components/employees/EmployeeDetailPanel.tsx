import { MapPin } from 'lucide-react';
import { Employee } from './EmployeesPage';
import RichTextEditor from './RichTextEditor';
import svgPaths from '../../imports/svg-w5pghen4qv';
import svgPathsBCSO from '../../imports/svg-13sui05f4e';
// Mevcut asset - harita görseli
import mapImage from '@/assets/769b218c3397183747d0a34c452e56e5294f1dc3.png';

interface EmployeeDetailPanelProps {
  employee: Employee;
  onNotesChange: (notes: string) => void;
}

const departmentSchemes = {
  LSPD: {
    border: '#0038ff',
    badgeBg: '#0038ff4d',
    badgeText: '#0038ff',
    rankBadgeBg: '#0038ff',
  },
  BCSO: {
    border: '#e67240',
    badgeBg: '#e6864e99',
    badgeText: '#e67240',
    rankBadgeBg: '#e67240',
  },
};

function LSPDIcon() {
  return (
    <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
      <g clipPath="url(#clip0_detail_lspd)">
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
        <clipPath id="clip0_detail_lspd">
          <rect fill="white" height="13" width="11" />
        </clipPath>
      </defs>
    </svg>
  );
}

function BCSOIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <g clipPath="url(#clip0_detail_bcso)">
        <path d={svgPathsBCSO.p39249900} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPathsBCSO.p2c5acc80} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPathsBCSO.p393e9780} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
      </g>
      <defs>
        <clipPath id="clip0_detail_bcso">
          <rect fill="white" height="13" width="13" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function EmployeeDetailPanel({
  employee,
  onNotesChange,
}: EmployeeDetailPanelProps) {
  const scheme = departmentSchemes[employee.department];

  return (
    <div
      className="flex flex-col gap-5 bg-white overflow-y-auto"
      style={{
        padding: '26px 24px',
        height: '100%',
      }}
    >
      {/* Employee Header Section */}
      <div className="flex gap-4 pb-3 border-b border-solid border-[#e5e5e5] relative">
        {/* Online Status Badge - Top Right */}
        {employee.isOnline && (
          <div
            className="absolute top-0 right-0 flex items-center gap-1 bg-[#23ad55] text-white rounded px-2 py-1 border border-solid border-[#16a34a]"
            style={{
              fontSize: '11px',
              fontWeight: 500,
            }}
          >
            <span>✓</span>
            <span>Online</span>
          </div>
        )}

        {/* Avatar */}
        <div
          className="relative flex-shrink-0 rounded-lg overflow-hidden border-[3px] border-solid"
          style={{
            width: '120px',
            height: '120px',
            borderColor: scheme.border,
          }}
        >
          <img
            src={employee.avatar}
            alt={employee.name}
            className="w-full h-full object-cover"
          />

          {/* Rank Badge on Avatar */}
          <div
            className="absolute top-2 right-2 text-white px-2 py-1 rounded font-['Manrope',sans-serif]"
            style={{
              fontSize: '10px',
              fontWeight: 700,
              background: scheme.rankBadgeBg,
              whiteSpace: 'nowrap',
              zIndex: 10,
            }}
          >
            {employee.rank}
          </div>
        </div>

        {/* Employee Info */}
        <div className="flex flex-col gap-2 flex-1">
          {/* Name */}
          <h2
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '18px',
              fontWeight: 700,
              lineHeight: '24px',
            }}
          >
            {employee.name}
          </h2>

          {/* Rank */}
          <p
            className="font-['Manrope',sans-serif] text-[#a5a5a5] uppercase"
            style={{
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.5px',
            }}
          >
            {employee.rank}
          </p>

          {/* Department Label */}
          <label
            className="font-['Manrope',sans-serif] text-[#a5a5a5] uppercase mt-1"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.3px',
            }}
          >
            Departman
          </label>

          {/* Department Badge */}
          <div
            className="flex items-center gap-1 rounded px-3 py-1.5 font-['Manrope',sans-serif] w-fit"
            style={{
              background: scheme.badgeBg,
              color: scheme.badgeText,
              fontSize: '11px',
              fontWeight: 500,
            }}
          >
            {employee.department === 'LSPD' ? <LSPDIcon /> : <BCSOIcon />}
            <span>{employee.department}</span>
          </div>
        </div>
      </div>

      {/* Personal Info Section */}
      <div
        className="grid grid-cols-2 gap-3 bg-[#f9f9f9] rounded-md border border-solid border-[#e5e5e5] p-3"
      >
        {/* Kişisel Bilgiler Label */}
        <div className="col-span-2 mb-1">
          <label
            className="font-['Manrope',sans-serif] text-[#a5a5a5] uppercase"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.3px',
            }}
          >
            Kişisel Bilgiler
          </label>
        </div>

        {/* Birth Date */}
        <div className="flex flex-col gap-1">
          <label
            className="font-['Manrope',sans-serif] text-[#a5a5a5] uppercase"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.2px',
            }}
          >
            Doğum Tarihi
          </label>
          <span
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            {employee.birthDate || '-'}
          </span>
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1">
          <label
            className="font-['Manrope',sans-serif] text-[#a5a5a5] uppercase"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.2px',
            }}
          >
            Telefon
          </label>
          <span
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            {employee.phone || '-'}
          </span>
        </div>

        {/* Position */}
        <div className="flex flex-col gap-1 col-span-2">
          <label
            className="font-['Manrope',sans-serif] text-[#a5a5a5] uppercase"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.2px',
            }}
          >
            Pozisyon
          </label>
          <span
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            {employee.position || '-'}
          </span>
        </div>
      </div>

      {/* Notes Section */}
      <div className="flex flex-col gap-2">
        <label
          className="font-['Manrope',sans-serif] text-black"
          style={{
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          Memur Notları
        </label>
        <RichTextEditor
          value={employee.notes || ''}
          onChange={onNotesChange}
          placeholder="Notlarınızı buraya yazın..."
          minHeight={200}
          maxHeight={400}
        />
      </div>

      {/* Map Section */}
      <div className="flex flex-col gap-2">
        <label
          className="font-['Manrope',sans-serif] text-black"
          style={{
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          Konum
        </label>
        <div
          className="relative rounded-lg border-2 border-dashed overflow-hidden flex items-center justify-center"
          style={{
            height: '220px',
            borderColor: scheme.border,
            background: '#e8e8e8',
          }}
        >
          {/* Map Background Image */}
          <img
            src={mapImage}
            alt="Map"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Location Pin */}
          <div
            className="absolute flex items-center justify-center rounded-full border-[3px] border-solid border-white z-10"
            style={{
              width: '40px',
              height: '40px',
              background: scheme.border,
              boxShadow: `0 4px 12px ${scheme.border}4d`,
            }}
          >
            <MapPin size={20} className="text-white" />
          </div>
        </div>
      </div>

      {/* Department Badge (Bottom) */}
      <div className="flex justify-start">
        <div
          className="px-3 py-2 rounded text-white font-['Manrope',sans-serif]"
          style={{
            fontSize: '12px',
            fontWeight: 600,
            background: scheme.border,
          }}
        >
          {employee.position || 'Polis Memuru'}
        </div>
      </div>
    </div>
  );
}
