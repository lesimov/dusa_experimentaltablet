import { useState } from "react";
import {
  Search,
  Plus,
  Users,
  X,
  ChevronRight,
} from "lucide-react";
import { Input } from "../ui/input";
import { ImageWithFallback } from "../figma/ImageWithFallback";
// Mevcut asset - harita placeholder
import placeholderMap from "@/assets/fc1e5be66aa85e29fca239fa0552e2a4c04ac5ec.png";
import DepartmentLspd from "../../imports/DepartmentLspd";
import DepartmentBcso from "../../imports/DepartmentBcso";

interface UnitMember {
  id: string;
  photo: string;
  name: string;
  rank: string;
  department: "LSPD" | "BCSO";
  isActive: boolean;
}

interface Team {
  id: number;
  name: string;
  leader: string;
  leaderPhoto: string;
  leaderRank: string;
  department: "LSPD" | "BCSO";
  members: Array<{
    name: string;
    status: "active" | "busy" | "offline";
  }>;
}

const MOCK_MEMBERS: UnitMember[] = [
  {
    id: "1",
    name: "Funda Onarici",
    rank: "Police Officer III",
    department: "LSPD",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    isActive: true,
  },
  {
    id: "2",
    name: "Akçay Ekren",
    rank: "Assistant Sheriff",
    department: "BCSO",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    isActive: true,
  },
  {
    id: "3",
    name: "Ahu Demirci",
    rank: "Sergeant",
    department: "BCSO",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    isActive: true,
  },
  {
    id: "4",
    name: "Gözde Aktuna",
    rank: "Sergeant I",
    department: "LSPD",
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    isActive: true,
  },
  {
    id: "5",
    name: "Kudret Altug",
    rank: "Police Officer I",
    department: "LSPD",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    isActive: false,
  },
  {
    id: "6",
    name: "Canan Yalaz",
    rank: "Deputy Sheriff",
    department: "BCSO",
    photo:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400",
    isActive: false,
  },
  {
    id: "7",
    name: "Gözde Öcal",
    rank: "Detective I",
    department: "LSPD",
    photo:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    isActive: false,
  },
  {
    id: "8",
    name: "Mücahit Erbil",
    rank: "Police Officer I",
    department: "LSPD",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    isActive: false,
  },
];

const MOCK_TEAMS: Team[] = [
  {
    id: 1,
    name: "Alfa Takımı",
    leader: "Muhittin Baıbüyük",
    leaderPhoto:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    leaderRank: "Sergeant",
    department: "LSPD",
    members: [
      { name: "Banu Valkud", status: "active" },
      { name: "Sultan Çenci", status: "active" },
      { name: "Venkon Dirik", status: "active" },
    ],
  },
  {
    id: 2,
    name: "Beta Takımı",
    leader: "Göksu Benli",
    leaderPhoto:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    leaderRank: "Lieutenant",
    department: "LSPD",
    members: [
      { name: "Aslıhan Didirem", status: "active" },
      { name: "Melodi Güri", status: "active" },
    ],
  },
  {
    id: 3,
    name: "Eagle Takımı",
    leader: "Acelya Metin",
    leaderPhoto:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    leaderRank: "Deputy",
    department: "BCSO",
    members: [
      { name: "Muzaffer Kartel", status: "active" },
      { name: "Püren Yaseli", status: "active" },
      { name: "Yusuf Ekbakım", status: "active" },
      { name: "Banu Tuncer", status: "active" },
    ],
  },
];

export default function UnitPatrols() {
  const [selectedFilter, setSelectedFilter] = useState<
    "ALL" | "LSPD" | "BCSO"
  >("ALL");
  const [teamFilter, setTeamFilter] = useState<
    "ALL" | "LSPD" | "BCSO"
  >("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [newTeamName, setNewTeamName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<
    string[]
  >([]);
  const [teams, setTeams] = useState<Team[]>(MOCK_TEAMS);

  const filteredMembers = MOCK_MEMBERS.filter((member) => {
    const matchesSearch = member.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter =
      selectedFilter === "ALL" ||
      member.department === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredTeams = teams.filter((team) => {
    return (
      teamFilter === "ALL" || team.department === teamFilter
    );
  });

  const handleCreateTeam = () => {
    if (!newTeamName.trim() || selectedMembers.length === 0)
      return;

    const leader = MOCK_MEMBERS.find(
      (m) => m.id === selectedMembers[0],
    );
    if (!leader) return;

    const newTeam: Team = {
      id: teams.length + 1,
      name: newTeamName,
      leader: leader.name,
      leaderPhoto: leader.photo,
      leaderRank: leader.rank,
      department: leader.department,
      members: selectedMembers.slice(1).map((id) => {
        const member = MOCK_MEMBERS.find((m) => m.id === id);
        return {
          name: member?.name || "",
          status: "active" as const,
        };
      }),
    };

    setTeams([...teams, newTeam]);
    setNewTeamName("");
    setSelectedMembers([]);
    setShowCreateTeam(false);
  };

  const toggleMemberSelection = (memberId: string) => {
    if (selectedMembers.includes(memberId)) {
      setSelectedMembers(
        selectedMembers.filter((id) => id !== memberId),
      );
    } else {
      setSelectedMembers([...selectedMembers, memberId]);
    }
  };

  if (showMap) {
    return (
      <div className="h-full w-full flex flex-col bg-white dark:bg-gray-900">
        <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-black dark:text-white">
            Harita Görünümü
          </h2>
          <button
            onClick={() => setShowMap(false)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Listeye Dön
          </button>
        </div>
        <div className="flex-1 relative">
          <ImageWithFallback
            src={placeholderMap}
            alt="GTA RP Map"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 h-full p-4">
      {/* Left Panel - Unit Members */}
      <div
        className="flex-shrink-0 bg-white rounded-[18px] flex flex-col relative h-full"
        style={{
          width: "350px",
          padding: "16px",
          boxShadow: "0px 0px 20px -5px rgba(0,0,0,0.25)",
        }}
      >
        {/* Header with Title and Search */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users
              className="w-6 h-6 text-black"
              strokeWidth={2}
            />
            <h2
              className="font-['Manrope',sans-serif] text-black"
              style={{
                fontSize: "24px",
                fontWeight: 800,
                lineHeight: "19px",
              }}
            >
              Birimler (Devriyeler)
            </h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <div
            className="flex items-center bg-white border border-black px-[10px] py-[5px]"
            style={{
              borderRadius: "10px",
              height: "29px",
            }}
          >
            <Search className="w-[18px] h-[18px] text-[#A5A5A5] flex-shrink-0" />
            <input
              type="text"
              placeholder="Mehmet"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 ml-2 outline-none bg-transparent font-['Manrope',sans-serif] text-[12px] text-[#A5A5A5] placeholder:text-[#A5A5A5]"
              style={{
                fontWeight: 400,
              }}
            />
          </div>
        </div>

        {/* Filters Section - Horizontal below search */}
        <div className="flex items-center gap-[6px] mb-4">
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
              width: "60px",
              height: "21px",
            }}
          >
            <div
              className="flex flex-row items-center justify-center gap-[2px] font-['Manrope',sans-serif]"
              style={{
                width: "100%",
                height: "100%",
                background: "rgba(0, 56, 255, 0.3)",
                border: "1px dashed #0038FF",
                borderRadius: "5px",
                padding: "3px 4px",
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
              width: "62px",
              height: "21px",
            }}
          >
            <div
              className="flex flex-row items-center justify-center gap-[2px] font-['Manrope',sans-serif]"
              style={{
                width: "100%",
                height: "100%",
                background: "rgba(230, 134, 78, 0.6)",
                border: "1px dashed #E67240",
                borderRadius: "5px",
                padding: "3px 4px",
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

          {/* Plus Button */}
          <button
            className="flex items-center justify-center bg-[#D9D9D9] border border-[#A5A5A5] hover:bg-[#C9C9C9] transition-colors"
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "2px",
            }}
          >
            <Plus
              className="w-2 h-2 text-[#A5A5A5]"
              strokeWidth={3}
            />
          </button>
        </div>

        {/* Members List */}
        <div
          className="flex-1 overflow-y-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <style>{`
            .flex-1.overflow-y-auto::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div className="space-y-2">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white relative cursor-pointer hover:bg-gray-50 transition-colors"
                style={{
                  width: "100%",
                  height: "59px",
                  border: "2px solid #000000",
                  borderRadius: "8px",
                  padding: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  opacity: member.isActive ? 1 : 0.5,
                  overflow: "visible",
                }}
              >
                {/* Avatar */}
                <div
                  className="flex-shrink-0 overflow-hidden"
                  style={{
                    width: "47px",
                    height: "47px",
                    borderRadius: "5px",
                  }}
                >
                  <ImageWithFallback
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info Section */}
                <div
                  className="flex-1 min-w-0"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span
                    className="font-['Manrope',sans-serif]"
                    style={{
                      fontSize: "8px",
                      fontWeight: 400,
                      color: "#000000",
                      lineHeight: "10px",
                      letterSpacing: "-0.4px",
                    }}
                  >
                    {member.rank}
                  </span>
                  <h3
                    className="font-['Manrope',sans-serif] truncate"
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#000000",
                      lineHeight: "27px",
                      letterSpacing: "-1px",
                      margin: 0,
                    }}
                  >
                    {member.name}
                  </h3>
                </div>

                {/* Department Badge */}
                <div
                  className="flex-shrink-0"
                  style={{
                    width: "60px",
                    height: "21px",
                    marginRight: "8px",
                  }}
                >
                  {member.department === "LSPD" ? (
                    <DepartmentLspd />
                  ) : (
                    <DepartmentBcso />
                  )}
                </div>

                {/* Status Bar - Floating on right edge */}
                <div
                  className="absolute"
                  style={{
                    right: "-3px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "6px",
                    height: "48px",
                    borderRadius: "3px",
                    backgroundColor: member.isActive
                      ? "#4ADE80"
                      : "#FF0404",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Teams & Map Section */}
      <div className="flex-1 flex flex-col gap-3">
        {/* Top Panel - Teams List */}
        <div className="flex-1 bg-white rounded-2xl shadow-lg p-5 flex flex-col">
          {/* Header - Filter Buttons */}
          <div className="flex items-center gap-[6px] mb-4">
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
              onClick={() => setTeamFilter("ALL")}
              className={`flex items-center justify-center font-['Manrope',sans-serif] transition-all ${
                teamFilter === "ALL"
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
              onClick={() => setTeamFilter("LSPD")}
              className={`transition-opacity ${
                teamFilter === "LSPD"
                  ? "opacity-100"
                  : "opacity-60 hover:opacity-80"
              }`}
              style={{
                width: "60px",
                height: "21px",
              }}
            >
              <div
                className="flex flex-row items-center justify-center gap-[2px] font-['Manrope',sans-serif]"
                style={{
                  width: "100%",
                  height: "100%",
                  background: "rgba(0, 56, 255, 0.3)",
                  border: "1px dashed #0038FF",
                  borderRadius: "5px",
                  padding: "3px 4px",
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
              onClick={() => setTeamFilter("BCSO")}
              className={`transition-opacity ${
                teamFilter === "BCSO"
                  ? "opacity-100"
                  : "opacity-60 hover:opacity-80"
              }`}
              style={{
                width: "62px",
                height: "21px",
              }}
            >
              <div
                className="flex flex-row items-center justify-center gap-[2px] font-['Manrope',sans-serif]"
                style={{
                  width: "100%",
                  height: "100%",
                  background: "rgba(230, 134, 78, 0.6)",
                  border: "1px dashed #E67240",
                  borderRadius: "5px",
                  padding: "3px 4px",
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

            {/* Plus Button */}
            <button
              className="flex items-center justify-center bg-[#D9D9D9] border border-[#A5A5A5] hover:bg-[#C9C9C9] transition-colors"
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "2px",
              }}
            >
              <Plus
                className="w-2 h-2 text-[#A5A5A5]"
                strokeWidth={3}
              />
            </button>
          </div>

          {/* Teams List */}
          <div
            className="flex-1 overflow-y-auto space-y-2"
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
            {filteredTeams.map((team) => (
              <div
                key={team.id}
                className="bg-white relative"
                style={{
                  width: "100%",
                  height: "80px",
                  border: `3px solid ${
                    team.department === "LSPD"
                      ? "#0038FF"
                      : team.department === "BCSO"
                        ? "#E67240"
                        : "#CCCCCC"
                  }`,
                  borderRadius: "12px",
                  padding: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  overflow: "visible",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                {/* Avatar with Rank Badge */}
                <div
                  className="flex-shrink-0 relative"
                  style={{
                    width: "68px",
                    height: "68px",
                  }}
                >
                  <div
                    className="overflow-hidden"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: `3px solid ${
                        team.department === "LSPD"
                          ? "#0038FF"
                          : team.department === "BCSO"
                            ? "#E67240"
                            : "#000000"
                      }`,
                      borderRadius: "8px",
                    }}
                  >
                    <ImageWithFallback
                      src={team.leaderPhoto}
                      alt={team.leader}
                      className="w-full h-full object-cover"
                      style={{ borderRadius: "5px" }}
                    />
                  </div>
                  {/* Rank Badge - Floating on top-right */}
                  <div
                    className="absolute font-['Manrope',sans-serif]"
                    style={{
                      top: "-8px",
                      right: "-8px",
                      padding: "3px 6px",
                      background:
                        team.department === "LSPD"
                          ? "#0038FF"
                          : team.department === "BCSO"
                            ? "#E67240"
                            : "#999999",
                      border: "2px solid #FFFFFF",
                      borderRadius: "6px",
                      fontSize: "11px",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      whiteSpace: "nowrap",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                      zIndex: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: "16px",
                    }}
                  >
                    {team.leaderRank}
                  </div>
                </div>

                {/* Team Info Section */}
                <div
                  className="flex-shrink-0"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    width: "140px",
                  }}
                >
                  <span
                    className="font-['Manrope',sans-serif]"
                    style={{
                      fontSize: "10px",
                      fontWeight: 500,
                      color:
                        team.department === "LSPD"
                          ? "#0038FF"
                          : team.department === "BCSO"
                            ? "#E67240"
                            : "#A5A5A5",
                      lineHeight: "11px",
                      letterSpacing: "-0.5px",
                    }}
                  >
                    Takım İsmi
                  </span>
                  <h3
                    className="font-['Manrope',sans-serif]"
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#000000",
                      lineHeight: "18px",
                      letterSpacing: "-0.9px",
                      margin: 0,
                      marginTop: "2px",
                    }}
                  >
                    {team.name}
                  </h3>

                  <span
                    className="font-['Manrope',sans-serif]"
                    style={{
                      fontSize: "10px",
                      fontWeight: 500,
                      color:
                        team.department === "LSPD"
                          ? "#0038FF"
                          : team.department === "BCSO"
                            ? "#E67240"
                            : "#A5A5A5",
                      lineHeight: "11px",
                      letterSpacing: "-0.5px",
                      marginTop: "6px",
                    }}
                  >
                    Takım Sorumlusu
                  </span>
                  <div
                    className="font-['Manrope',sans-serif]"
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#000000",
                      lineHeight: "14px",
                      letterSpacing: "-0.7px",
                    }}
                  >
                    {team.leader}
                  </div>
                </div>

                {/* Team Members Section */}
                <div
                  className="flex-1"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    minWidth: 0,
                  }}
                >
                  {/* Vertical Label */}
                  <span
                    className="font-['Manrope',sans-serif]"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                      fontSize: "10px",
                      fontWeight: 500,
                      color: "#A5A5A5",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    Takım Üyeleri
                  </span>

                  {/* Members List */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    {team.members
                      .slice(0, 4)
                      .map((member, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            height: "12px",
                          }}
                        >
                          <div
                            style={{
                              width: "6px",
                              height: "6px",
                              borderRadius: "50%",
                              backgroundColor:
                                member.status === "active"
                                  ? "#4ADE80"
                                  : "#FF0404",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            className="font-['Manrope',sans-serif] truncate"
                            style={{
                              fontSize: "8px",
                              fontWeight: 400,
                              color: "#000000",
                              lineHeight: "8px",
                              letterSpacing: "-0.4px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {member.name}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Show Button */}
                <button
                  onClick={() => setShowMap(true)}
                  className="flex-shrink-0 font-['Manrope',sans-serif] hover:bg-gray-100 transition-all"
                  style={{
                    height: "14px",
                    padding: "2px 6px",
                    border: "1px solid #CCCCCC",
                    borderRadius: "4px",
                    fontSize: "9px",
                    fontWeight: 500,
                    color: "#000000",
                    lineHeight: "10px",
                    background: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "3px",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor =
                      "#999999";
                    e.currentTarget.style.background =
                      "#F9F9F9";
                    e.currentTarget.style.boxShadow =
                      "0 1px 3px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "#CCCCCC";
                    e.currentTarget.style.background =
                      "#FFFFFF";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Göster
                  <ChevronRight
                    className="w-2.5 h-2.5 text-[#666666]"
                    strokeWidth={2.5}
                  />
                </button>

                {/* Status Bar - Floating */}
                <div
                  className="absolute"
                  style={{
                    right: "-8px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "2px",
                    height: "14px",
                    borderRadius: "2px",
                    backgroundColor:
                      team.department === "LSPD"
                        ? "#0038FF"
                        : team.department === "BCSO"
                          ? "#E67240"
                          : "#999999",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Panel - Map Section */}
        <div className="flex-1 bg-white rounded-2xl shadow-lg p-5 overflow-hidden">
          {/* Map Image */}
          <div
            className="w-full h-full overflow-hidden"
            style={{
              borderRadius: "12px",
              position: "relative",
            }}
          >
            <ImageWithFallback
              src={placeholderMap}
              alt="GTA RP Map"
              className="w-full h-full"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>
        </div>
      </div>

      {/* Create Team Modal */}
      {showCreateTeam && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-[500px] max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-bold text-black dark:text-white font-['Manrope',sans-serif]">
                Ekip Oluştur
              </h2>
              <button
                onClick={() => {
                  setShowCreateTeam(false);
                  setNewTeamName("");
                  setSelectedMembers([]);
                }}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Team Name Input */}
            <div className="mb-6">
              <label className="block text-[12px] text-gray-600 dark:text-gray-400 font-['Manrope',sans-serif] mb-2">
                Ekip İsmi
              </label>
              <Input
                type="text"
                placeholder="Ekip adını girin..."
                value={newTeamName}
                onChange={(e) =>
                  setNewTeamName(e.target.value.slice(0, 20))
                }
                maxLength={20}
                className="w-full"
              />
              <p className="text-[10px] text-gray-400 mt-1">
                {newTeamName.length}/20
              </p>
            </div>

            {/* Team Members Selector */}
            <div className="mb-6">
              <label className="block text-[12px] text-gray-600 dark:text-gray-400 font-['Manrope',sans-serif] mb-2">
                Ekip Üyeleri
              </label>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {MOCK_MEMBERS.map((member) => (
                  <div
                    key={member.id}
                    onClick={() =>
                      toggleMemberSelection(member.id)
                    }
                    className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-2 flex items-center gap-2 cursor-pointer transition-all border-2 ${
                      selectedMembers.includes(member.id)
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[12px] font-bold text-black dark:text-white font-['Manrope',sans-serif] truncate">
                        {member.name}
                      </h4>
                      <p className="text-[9px] text-gray-500 dark:text-gray-400 font-['Manrope',sans-serif]">
                        {member.rank}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        member.department === "LSPD"
                          ? "bg-blue-500 text-white"
                          : "bg-orange-500 text-white"
                      }`}
                    >
                      {member.department}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Create Button */}
            <button
              onClick={handleCreateTeam}
              disabled={
                !newTeamName.trim() ||
                selectedMembers.length === 0
              }
              className="w-full py-3 bg-green-500 text-white rounded-lg text-[14px] font-bold font-['Manrope',sans-serif] hover:bg-green-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Ekip Oluştur
            </button>
          </div>
        </div>
      )}
    </div>
  );
}