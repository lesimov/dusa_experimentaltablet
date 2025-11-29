import { useState } from "react";
import SearchInput from "./SearchInput";
import FilterButton from "./FilterButton";
import PenaltyCard from "./PenaltyCard";
import svgPaths from "../../imports/svg-4n6wcj7gja";

export interface PenaltyItem {
  id: string;
  category: "small" | "medium" | "large";
  title: string;
  amount: number;
  description?: string;
}

interface PenaltiesPanelProps {
  data?: PenaltyItem[];
  onCreatePenalty?: () => void;
  onSearch?: (query: string) => void;
  filterCategory?: "small" | "medium" | "large" | null;
  onFilterChange?: (category: "small" | "medium" | "large") => void;
  children?: React.ReactNode;
}

function PenaltyIcon() {
  return (
    <div className="relative size-[28px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g clipPath="url(#clip0_22_218)">
          <g id="Vector"></g>
          <path
            d={svgPaths.p1593bfc0}
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="M7 10.5L11.6667 15.1667"
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="M15.1667 11.6667L10.5 7"
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="M3.5 24.5H11.6667"
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d={svgPaths.p2314f680}
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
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

function PlusIcon() {
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
      <path
        d="M2.5 6H9.5M6 9.5L6 2.5"
        stroke="#23AD55"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function PenaltiesPanel({
  data = [],
  onCreatePenalty,
  onSearch,
  children,
}: PenaltiesPanelProps) {
  const [searchValue, setSearchValue] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "small" | "medium" | "large" | null
  >(null);

  // Mock penalty data
  const mockPenalties = [
    {
      id: "1",
      name: "Adam Yaralama",
      code: "MURDER-1",
      description: "Hafif Yaralanmalar Müzeyyen Durumu",
      severity: "small" as const,
      penaltyDuration: { label: "Ceza Süresi", value: "1 Gün" },
      penaltyCost: { label: "Para Cezası", value: "100$" },
    },
    {
      id: "2",
      name: "Hız Aşımı",
      code: "SPEED-53",
      description: "Yerleşim Alanında Hız Aşımı Yapma",
      severity: "small" as const,
      penaltyDuration: { label: "Ceza Süresi", value: "2 Saat" },
      penaltyCost: { label: "Para Cezası", value: "250$" },
    },
    {
      id: "3",
      name: "Uyuşturucu",
      code: "DRUG-12",
      description: "Uyuşturucu Madde Bulundurma Yasak",
      severity: "medium" as const,
      penaltyDuration: { label: "Ceza Süresi", value: "5 Gün" },
      penaltyCost: { label: "Para Cezası", value: "500$" },
    },
    {
      id: "4",
      name: "Dolandırıcılık",
      code: "FRAUD-8",
      description: "Resmi Evrak Sahteciliği Dolandırıcılık",
      severity: "medium" as const,
      penaltyDuration: { label: "Ceza Süresi", value: "3 Gün" },
      penaltyCost: { label: "Para Cezası", value: "1000$" },
    },
    {
      id: "5",
      name: "Cinayet",
      code: "KILL-1",
      description: "Kasıtlı Adam Öldürme Birinci Derece",
      severity: "large" as const,
      penaltyDuration: { label: "Ceza Süresi", value: "1 Ay" },
      penaltyCost: { label: "Para Cezası", value: "5000$" },
    },
    {
      id: "6",
      name: "Soygun",
      code: "ROB-3",
      description: "Silahlı Banka Soygunu Ağır Suç",
      severity: "large" as const,
      penaltyDuration: { label: "Ceza Süresi", value: "15 Gün" },
      penaltyCost: { label: "Para Cezası", value: "3000$" },
    },
  ];

  const handleSearch = (query: string) => {
    if (onSearch) {
      onSearch(query);
    }
  };

  const handleFilterClick = (category: "small" | "medium" | "large") => {
    setActiveFilter(activeFilter === category ? null : category);
  };

  // Filter penalties based on active filter
  const filteredPenalties = activeFilter
    ? mockPenalties.filter((p) => p.severity === activeFilter)
    : mockPenalties;

  return (
    <div
      className="bg-white rounded-[18px] flex flex-col h-full"
      style={{
        width: "365px",
        boxShadow: "0px 0px 20px -5px rgba(0,0,0,0.25)",
        padding: "16px",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        {/* Left: Icon + Title */}
        <div className="flex items-center gap-2">
          <PenaltyIcon />
          <h2
            className="font-['Manrope',sans-serif]"
            style={{
              fontSize: "24px",
              fontWeight: 800,
              color: "#000000",
              letterSpacing: "-1.2px",
              lineHeight: "19px",
            }}
          >
            Cezalar
          </h2>
        </div>

        {/* Right: Create Button */}
        <button
          onClick={onCreatePenalty}
          className="flex items-center justify-center gap-[2px] transition-opacity hover:opacity-80"
          style={{
            background: "rgba(74, 222, 128, 0.6)",
            border: "1px dashed #16A34A",
            borderRadius: "3px",
            padding: "4px 8px",
            height: "20px",
            fontFamily: "Manrope, sans-serif",
            fontSize: "12px",
            fontWeight: 800,
            color: "#23AD55",
            letterSpacing: "-0.6px",
            lineHeight: "19px",
            cursor: "pointer",
          }}
        >
          <PlusIcon />
          <span>Ceza Oluştur</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="mb-3">
        <SearchInput
          placeholder="Adamı ara lama..."
          value={searchValue}
          onChange={setSearchValue}
          onSearch={handleSearch}
          onClear={() => setSearchValue("")}
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-3">
        <FilterButton
          label="Küçük Cezalar"
          isActive={activeFilter === "small"}
          onClick={() => handleFilterClick("small")}
          variant="small"
        />
        <FilterButton
          label="Orta Cezalar"
          isActive={activeFilter === "medium"}
          onClick={() => handleFilterClick("medium")}
          variant="medium"
        />
        <FilterButton
          label="Büyük Cezalar"
          isActive={activeFilter === "large"}
          onClick={() => handleFilterClick("large")}
          variant="large"
        />
      </div>

      {/* List Container - Scrollable */}
      <div
        className="flex-1 overflow-y-auto penalties-scrollbar"
        style={{
          paddingTop: "12px",
          paddingBottom: "16px",
        }}
      >
        {/* 2-Column Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "16px",
            justifyItems: "center",
          }}
        >
          {filteredPenalties.map((penalty) => (
            <PenaltyCard
              key={penalty.id}
              name={penalty.name}
              code={penalty.code}
              description={penalty.description}
              severity={penalty.severity}
              penaltyDuration={penalty.penaltyDuration}
              penaltyCost={penalty.penaltyCost}
              iconNumber="1"
              onClick={() => console.log("Clicked penalty:", penalty.id)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredPenalties.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-sm">Ceza bulunamadı</p>
          </div>
        )}

        {children}
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .penalties-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .penalties-scrollbar::-webkit-scrollbar-track {
          background: #f5f5f5;
          border-radius: 3px;
        }

        .penalties-scrollbar::-webkit-scrollbar-thumb {
          background: #cccccc;
          border-radius: 3px;
        }

        .penalties-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #999999;
        }
      `}</style>
    </div>
  );
}