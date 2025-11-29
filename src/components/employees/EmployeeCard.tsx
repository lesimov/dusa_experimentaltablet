import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { Employee } from './EmployeesPage';
import svgPaths from '../../imports/svg-w5pghen4qv';
import svgPathsBCSO from '../../imports/svg-13sui05f4e';

interface EmployeeCardProps {
  employee: Employee;
  onShowClick: () => void;
  isSelected?: boolean;
}

const departmentSchemes = {
  LSPD: {
    border: '#0038ff',
    avatarBorder: '#0038ff',
    badgeBg: '#0038ff4d',
    badgeText: '#0038ff',
    icon: '#0038ff',
  },
  BCSO: {
    border: '#e67240',
    avatarBorder: '#e67240',
    badgeBg: '#e6864e99',
    badgeText: '#e67240',
    icon: '#e67240',
  },
};

function LSPDIcon() {
  return (
    <svg width="9" height="10" viewBox="0 0 11 13" fill="none">
      <g clipPath="url(#clip0_card_lspd)">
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
        <clipPath id="clip0_card_lspd">
          <rect fill="white" height="13" width="11" />
        </clipPath>
      </defs>
    </svg>
  );
}

function BCSOIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 13 13" fill="none">
      <g clipPath="url(#clip0_card_bcso)">
        <path d={svgPathsBCSO.p39249900} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPathsBCSO.p2c5acc80} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
        <path d={svgPathsBCSO.p393e9780} fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
      </g>
      <defs>
        <clipPath id="clip0_card_bcso">
          <rect fill="white" height="13" width="13" />
        </clipPath>
      </defs>
    </svg>
  );
}

// Legend Label Component - çizgili label stili
function LegendLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[6px] w-full">
      <div
        className="h-[1px] flex-shrink-0"
        style={{
          width: '8px',
          background: 'linear-gradient(90deg, transparent 0%, #d9d9d9 100%)'
        }}
      />
      <span
        className="font-['Manrope',sans-serif] text-[#a5a5a5] whitespace-nowrap"
        style={{
          fontSize: '9px',
          fontWeight: 400,
          lineHeight: '12px',
        }}
      >
        {children}
      </span>
      <div
        className="h-[1px] flex-1"
        style={{
          background: 'linear-gradient(90deg, #d9d9d9 0%, transparent 100%)'
        }}
      />
    </div>
  );
}

// Placeholder Avatar Component
function PlaceholderAvatar({ name }: { name: string }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400"
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
          fill="rgba(255,255,255,0.8)"
        />
      </svg>
    </div>
  );
}

export default function EmployeeCard({
  employee,
  onShowClick,
  isSelected,
}: EmployeeCardProps) {
  const scheme = departmentSchemes[employee.department];
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className="relative bg-white border border-solid"
      style={{
        width: '100%',
        height: '80px',
        borderColor: scheme.border,
        borderRadius: '12px',
        boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.08)',
      }}
    >
      {/* Main Content Row */}
      <div
        className="flex items-center h-full"
        style={{ padding: '6px 16px 6px 6px' }}
      >
        {/* Avatar Container with Rank Badge */}
        <div
          className="relative flex-shrink-0 border-2 border-solid"
          style={{
            width: '68px',
            height: '68px',
            borderColor: scheme.avatarBorder,
            borderRadius: '10px',
            overflow: 'hidden',
          }}
        >
          {/* Avatar Image or Placeholder */}
          {!imageError && employee.avatar ? (
            <img
              src={employee.avatar}
              alt={employee.name}
              className="absolute inset-0 w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <PlaceholderAvatar name={employee.name} />
          )}

          {/* Rank Badge - Positioned inside avatar */}
          <div
            className="absolute bg-black text-white font-['Manrope',sans-serif]"
            style={{
              top: '4px',
              left: '4px',
              fontSize: '8px',
              fontWeight: 700,
              lineHeight: '11px',
              padding: '2px 6px',
              borderRadius: '4px',
              zIndex: 2,
            }}
          >
            {employee.rank}
          </div>
        </div>

        {/* Info Container */}
        <div
          className="flex flex-col justify-between"
          style={{
            marginLeft: '12px',
            height: '58px',
            flex: 1,
            minWidth: 0,
          }}
        >
          {/* Name Group with Legend Label */}
          <div className="flex flex-col gap-[2px]">
            <LegendLabel>İsim / Soyisim</LegendLabel>
            <span
              className="font-['Manrope',sans-serif] text-black overflow-hidden whitespace-nowrap"
              style={{
                fontSize: '14px',
                fontWeight: 700,
                lineHeight: '18px',
                textOverflow: 'ellipsis',
              }}
            >
              {employee.name}
            </span>
          </div>

          {/* Department Group with Legend Label */}
          <div className="flex flex-col gap-[2px]">
            <LegendLabel>Departmanı</LegendLabel>

            {/* Department Badge - Dashed border style */}
            <div
              className="inline-flex items-center font-['Manrope',sans-serif]"
              style={{
                height: '20px',
                padding: '0 8px',
                gap: '5px',
                background: scheme.badgeBg,
                color: scheme.badgeText,
                fontSize: '11px',
                fontWeight: 600,
                width: 'fit-content',
                borderRadius: '6px',
                border: `1px dashed ${scheme.badgeText}`,
              }}
            >
              {employee.department === 'LSPD' ? <LSPDIcon /> : <BCSOIcon />}
              <span>{employee.department}</span>
            </div>
          </div>
        </div>

        {/* Show Button - Top Right with shadow */}
        <button
          onClick={onShowClick}
          className="absolute flex items-center bg-white border border-solid border-[#e0e0e0] hover:border-[#a5a5a5] hover:bg-[#fafafa] transition-all"
          style={{
            top: '8px',
            right: '18px',
            height: '20px',
            padding: '0 10px',
            gap: '5px',
            borderRadius: '6px',
            boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)',
          }}
        >
          <span
            className="font-['Manrope',sans-serif] text-[#a5a5a5]"
            style={{
              fontSize: '10px',
              fontWeight: 500,
              lineHeight: '14px',
            }}
          >
            Göster
          </span>
          <Eye size={12} className="text-[#a5a5a5]" />
        </button>
      </div>

      {/* Online Status Indicator - Right Edge */}
      <div
        className="absolute"
        style={{
          top: '6px',
          right: 0,
          width: '6px',
          height: '68px',
          background: employee.isOnline ? '#23ad55' : '#ff0000',
          borderTopLeftRadius: '6px',
          borderBottomLeftRadius: '6px',
        }}
      />
    </div>
  );
}