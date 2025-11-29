import { useState, useRef, useEffect } from "react";
import { MapPin, X } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import IncidentCard from "./IncidentCard";
// Mevcut asset - harita placeholder
import placeholderMap from "@/assets/fc1e5be66aa85e29fca239fa0552e2a4c04ac5ec.png";

interface Vehicle {
  color: string;
  colorHex: string;
  model: string;
  plate: string;
  direction: string;
  speed: string;
  vehicleModel: string;
}

interface Badge {
  text: string;
  type: "male" | "female" | "other";
}

interface Incident {
  id: string;
  command: string | null;
  title: string;
  description: string;
  badges: Badge[];
  priority: "low" | "medium" | "high";
  location: string;
  mapSnapshot: string;
  isAnonymous: boolean;
  assignedTeam: {
    id: string;
    name: string;
    department: "LSPD" | "BCSO";
  } | null;
  vehicle?: Vehicle;
}

const MOCK_INCIDENTS: Incident[] = [
  {
    id: "12",
    command: null,
    title: "Adalet Mah. Gaza",
    description: "Samsun Anlık Adalet Mahallesinde Kaza 2 Yaralı",
    badges: [
      { text: "Erkek", type: "male" },
      { text: "Kadın", type: "female" },
    ],
    priority: "high",
    location: "Adalet Mah.",
    mapSnapshot: placeholderMap,
    isAnonymous: false,
    assignedTeam: {
      id: "alfa",
      name: "Alfa Takımı",
      department: "LSPD",
    },
    vehicle: undefined,
  },
  {
    id: "13",
    command: null,
    title: "Araç Gaspı",
    description:
      "120 hızla siyah renkli kawasaki ninja model araç gaspını gerçekleştiren kişi",
    badges: [],
    priority: "high",
    location: "Adalet Mah.",
    mapSnapshot: placeholderMap,
    isAnonymous: false,
    assignedTeam: {
      id: "alfa",
      name: "Alfa Takımı",
      department: "LSPD",
    },
    vehicle: {
      color: "Kırmızı",
      colorHex: "#EB5757",
      model: "Sedan",
      plate: "#26BP236",
      direction: "Kuzey",
      speed: "120 km/h",
      vehicleModel: "Jaguar Race",
    },
  },
  {
    id: "14",
    command: "911",
    title: "Kuyumcu Soygunu",
    description:
      "120 hızla siyah renkli kawasaki ninja model araç gaspını gerçekleştiren kişi kuyumcu sokmaya...",
    badges: [
      { text: "Erkek", type: "male" },
      { text: "Kadın", type: "female" },
    ],
    priority: "high",
    location: "Adalet Mah.",
    mapSnapshot: placeholderMap,
    isAnonymous: false,
    assignedTeam: null,
    vehicle: undefined,
  },
  {
    id: "15",
    command: null,
    title: "Araç Gaspı",
    description:
      "120 hızla siyah renkli kawasaki ninja model araç gaspını gerçekleştiren kişi",
    badges: [],
    priority: "high",
    location: "Adalet Mah.",
    mapSnapshot: placeholderMap,
    isAnonymous: false,
    assignedTeam: null,
    vehicle: {
      color: "Siyah",
      colorHex: "#333333",
      model: "Ninja",
      plate: "#ZBSP236",
      direction: "Kuzey",
      speed: "120 km/h",
      vehicleModel: "Kawasaki",
    },
  },
  {
    id: "16",
    command: null,
    title: "Kuyumcu Soygunu",
    description:
      "120 hızla siyah renkli kawasaki ninja model araç gaspını gerçekleştiren kişi kuyumcu sokmaya...",
    badges: [
      { text: "Erkek", type: "male" },
    ],
    priority: "high",
    location: "Sava Takımı TGKS",
    mapSnapshot: placeholderMap,
    isAnonymous: false,
    assignedTeam: {
      id: "beta",
      name: "Beta Takımı",
      department: "BCSO",
    },
    vehicle: undefined,
  },
];

interface ContextMenu {
  x: number;
  y: number;
  incidentId: string;
}

export default function LiveMap() {
  const [selectedFilter, setSelectedFilter] = useState<
    "ALL" | "LSPD" | "BCSO"
  >("ALL");
  const [incidents, setIncidents] =
    useState<Incident[]>(MOCK_INCIDENTS);
  const [contextMenu, setContextMenu] =
    useState<ContextMenu | null>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);

  const filteredIncidents = incidents.filter((incident) => {
    if (selectedFilter === "ALL") return true;
    return (
      incident.assignedTeam?.department === selectedFilter
    );
  });

  const handleContextMenu = (
    e: React.MouseEvent,
    incidentId: string,
  ) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      incidentId,
    });
  };

  const handleDeleteIncident = () => {
    if (!contextMenu) return;
    setIncidents(
      incidents.filter((inc) => inc.id !== contextMenu.incidentId),
    );
    setContextMenu(null);
  };

  const handleGPSFocus = () => {
    // TODO: Implement GPS focus on map
    console.log("GPS Focus:", contextMenu?.incidentId);
    setContextMenu(null);
  };

  const handleAssignTeam = () => {
    // TODO: Open team assignment dialog
    console.log("Assign Team:", contextMenu?.incidentId);
    setContextMenu(null);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        contextMenuRef.current &&
        !contextMenuRef.current.contains(e.target as Node)
      ) {
        setContextMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
  }, []);

  const getPriorityColor = (
    priority: "low" | "medium" | "high",
  ) => {
    switch (priority) {
      case "low":
        return "#4ADE80";
      case "medium":
        return "#FBBF24";
      case "high":
        return "#FF0404";
      default:
        return "#A5A5A5";
    }
  };

  const getTypeBadgeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      Efsah: "#0038FF",
      Kadın: "#FF0095",
      Kırmızı: "#FF0404",
      Saldırı: "#E67240",
      Soygun: "#FF0404",
      Silah: "#000000",
      Şiddet: "#8B0000",
    };
    return colorMap[type] || "#A5A5A5";
  };

  return (
    <div className="flex gap-4 h-full w-full">
      {/* Left Side - Live Map */}
      <div
        className="bg-white rounded-2xl flex flex-col"
        style={{
          flex: "1 1 65%",
          minWidth: 0,
          boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
        }}
      >
        {/* Map Header - Top Area (80px height) */}
        <div
          className="flex items-center gap-2 font-['Manrope',sans-serif]"
          style={{
            padding: "20px",
            height: "80px",
          }}
        >
          <MapPin className="w-6 h-6" strokeWidth={2} />
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 800,
              lineHeight: "24px",
            }}
          >
            Live Map
          </h2>
        </div>

        {/* Inner Container - Map Image */}
        <div
          style={{
            padding: "0 20px 20px 20px",
            flex: 1,
          }}
        >
          <div
            className="relative rounded-2xl overflow-hidden h-full"
            style={{
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <ImageWithFallback
              src={placeholderMap}
              alt="Live Map"
              className="w-full h-full"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>
        </div>
      </div>

      {/* Right Side - Incidents Panel */}
      <div
        className="bg-white rounded-2xl flex flex-col flex-shrink-0"
        style={{
          width: "350px",
          boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
          padding: "20px",
        }}
      >
        {/* Header - İhbarlar */}
        <div className="flex items-center gap-2 mb-4">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="flex-shrink-0"
          >
            <path
              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M12 8V12L15 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h2
            className="font-['Manrope',sans-serif]"
            style={{
              fontSize: "24px",
              fontWeight: 800,
              lineHeight: "24px",
            }}
          >
            İhbarlar
          </h2>
        </div>

        {/* Filter Tabs */}
        <div
          className="flex items-center gap-[6px] mb-4 pb-3"
          style={{
            borderBottom: "1px solid #E5E5E5",
          }}
        >
          <span
            className="font-['Manrope',sans-serif] text-[#A5A5A5]"
            style={{
              fontSize: "10px",
              fontWeight: 500,
            }}
          >
            --Filtreler
          </span>

          {/* ALL Button */}
          <button
            onClick={() => setSelectedFilter("ALL")}
            className={`flex items-center justify-center font-['Manrope',sans-serif] transition-all ${
              selectedFilter === "ALL"
                ? "bg-[#D9D9D9] border-[#A5A5A5]"
                : "bg-[#F5F5F5] border-[#D9D9D9]"
            }`}
            style={{
              width: "35px",
              height: "21px",
              border: "1px dashed",
              borderRadius: "5px",
              fontSize: "10px",
              fontWeight: 800,
              color: "#A5A5A5",
              padding: "3px 4px",
            }}
          >
            ALL
          </button>

          {/* LSPD Button */}
          <button
            onClick={() => setSelectedFilter("LSPD")}
            className={`transition-opacity ${
              selectedFilter === "LSPD"
                ? "opacity-100"
                : "opacity-60 hover:opacity-80"
            }`}
            style={{
              height: "21px",
              paddingLeft: "8px",
              paddingRight: "8px",
            }}
          >
            <div
              className="flex flex-row items-center justify-center gap-[2px] font-['Manrope',sans-serif]"
              style={{
                height: "100%",
                background: "rgba(0, 56, 255, 0.3)",
                border: "1px dashed #0038FF",
                borderRadius: "5px",
                padding: "3px 6px",
              }}
            >
              <svg
                width="11"
                height="13"
                viewBox="0 0 11 13"
                fill="none"
              >
                <rect
                  width="11"
                  height="13"
                  fill="#0038FF"
                  opacity="0.5"
                />
              </svg>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 800,
                  color: "#0038FF",
                  whiteSpace: "nowrap",
                }}
              >
                LSPD
              </span>
            </div>
          </button>

          {/* BCSO Button */}
          <button
            onClick={() => setSelectedFilter("BCSO")}
            className={`transition-opacity ${
              selectedFilter === "BCSO"
                ? "opacity-100"
                : "opacity-60 hover:opacity-80"
            }`}
            style={{
              height: "21px",
              paddingLeft: "8px",
              paddingRight: "8px",
            }}
          >
            <div
              className="flex flex-row items-center justify-center gap-[2px] font-['Manrope',sans-serif]"
              style={{
                height: "100%",
                background: "rgba(230, 134, 78, 0.6)",
                border: "1px dashed #E67240",
                borderRadius: "5px",
                padding: "3px 6px",
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
              >
                <rect
                  width="13"
                  height="13"
                  fill="#E67240"
                  opacity="0.5"
                />
              </svg>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 800,
                  color: "#E67240",
                  whiteSpace: "nowrap",
                }}
              >
                BCSO
              </span>
            </div>
          </button>
        </div>

        {/* Incidents List */}
        <div
          className="flex-1 overflow-y-auto space-y-3"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style>{`
            .flex-1.overflow-y-auto::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {filteredIncidents.map((incident) => (
            <div
              key={incident.id}
              className="relative"
              onContextMenu={(e) =>
                handleContextMenu(e, incident.id)
              }
            >
              {/* Incident Card */}
              <IncidentCard
                mapSnapshot={incident.mapSnapshot}
                location={incident.location}
                title={incident.title}
                description={incident.description}
                code={incident.id}
                badges={incident.badges}
                vehicle={incident.vehicle}
                assignedTeam={incident.assignedTeam}
                onGpsClick={() => {
                  console.log("GPS Focus:", incident.id);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          className="fixed bg-white rounded-lg shadow-2xl z-50 font-['Manrope',sans-serif]"
          style={{
            top: `${contextMenu.y}px`,
            left: `${contextMenu.x}px`,
            border: "1px solid #E5E5E5",
            minWidth: "180px",
          }}
        >
          <button
            onClick={handleDeleteIncident}
            className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors flex items-center gap-2"
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "#FF0404",
              borderBottom: "1px solid #E5E5E5",
            }}
          >
            <X className="w-4 h-4" />
            İhbarı Sil
          </button>
          <button
            onClick={handleGPSFocus}
            className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors flex items-center gap-2"
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "#0038FF",
              borderBottom: "1px solid #E5E5E5",
            }}
          >
            <MapPin className="w-4 h-4" />
            GPS'e Ayarla
          </button>
          <button
            onClick={handleAssignTeam}
            className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors flex items-center gap-2"
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "#000000",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4"
            >
              <path
                d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Grup Ata
          </button>
        </div>
      )}
    </div>
  );
}