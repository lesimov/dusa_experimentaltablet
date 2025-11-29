import { X } from "lucide-react";
import svgPaths from "../../imports/svg-4n6wcj7gja";

interface SearchInputProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onSearch?: (query: string) => void;
  onClear?: () => void;
  clearable?: boolean;
}

function SearchIcon() {
  return (
    <div className="relative size-[15px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 15 15"
      >
        <g clipPath="url(#clip0_22_241)">
          <path
            d={svgPaths.p5d64880}
            stroke="#A5A5A5"
            strokeLinecap="round"
            strokeWidth="2"
          />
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

export default function SearchInput({
  placeholder,
  value,
  onChange,
  onSearch,
  onClear,
  clearable = true,
}: SearchInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(value);
    }
  };

  const handleClear = () => {
    onChange("");
    if (onClear) {
      onClear();
    }
  };

  return (
    <div
      className="relative bg-white flex items-center gap-[5px] px-[10px] py-[5px] rounded-[5px] w-full"
      style={{
        height: "25px",
        border: "1px solid #000000",
      }}
    >
      {/* Search Icon */}
      <div className="flex-none">
        <SearchIcon />
      </div>

      {/* Input Field */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none font-['Manrope',sans-serif] text-black placeholder:text-[#A5A5A5]"
        style={{
          fontSize: "10px",
          fontWeight: 400,
          letterSpacing: "-0.5px",
          lineHeight: "19px",
        }}
      />

      {/* Clear Button */}
      {clearable && value && (
        <button
          onClick={handleClear}
          className="flex-none text-[#A5A5A5] hover:text-black transition-colors"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}