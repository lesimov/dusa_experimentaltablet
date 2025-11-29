import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Ara...',
}: SearchBarProps) {
  return (
    <div
      className="bg-white flex items-center gap-[10px] px-[10px] rounded-[6px] border border-solid border-[#d9d9d9]"
      style={{
        height: '30px',
        boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
      }}
    >
      {/* Search Icon */}
      <Search size={14} className="text-[#a5a5a5] flex-shrink-0" strokeWidth={2} />

      {/* Input */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent border-none outline-none font-['Manrope',sans-serif] text-black placeholder:text-[#a5a5a5]"
        style={{
          fontSize: '13px',
          fontWeight: 400,
          lineHeight: '18px',
        }}
      />
    </div>
  );
}
