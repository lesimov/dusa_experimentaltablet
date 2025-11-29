import { ImageWithFallback } from "../figma/ImageWithFallback";
import GpsIcon from "../../imports/Frame";

interface Vehicle {
  color: string;
  colorHex: string;
  model: string;
  plate: string;
  vehicleModel: string;
}

interface AssignedTeam {
  name: string;
  department: "LSPD" | "BCSO";
}

interface IncidentCardProps {
  mapSnapshot: string;
  location: string;
  title: string;
  description: string;
  code: string;
  badges?: {
    text: string;
    type: "male" | "female" | "other";
  }[];
  vehicle?: Vehicle;
  assignedTeam?: AssignedTeam;
  onGpsClick?: () => void;
}

export default function IncidentCard({
  mapSnapshot,
  location,
  title,
  description,
  code,
  badges,
  vehicle,
  assignedTeam,
  onGpsClick,
}: IncidentCardProps) {
  return (
    <div
      className="relative bg-white overflow-hidden font-['Manrope',sans-serif]"
      style={{
        width: "331px",
        height: "87px",
        border: "2px solid #0038FF",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      {/* Team Banner - Conditional */}
      {assignedTeam && (
        <div
          className="absolute flex items-center"
          style={{
            left: "0px",
            top: "0px",
            width: "331px",
            height: "12px",
            zIndex: 10,
          }}
        >
          {/* Sol Dekoratif Eğri */}
          <div
            className="flex-none"
            style={{
              width: "26px",
              height: "8.5px",
              transform: "rotate(90deg)",
              transformOrigin: "left top",
              marginLeft: "-9px",
              marginTop: "9px",
            }}
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 26 9"
            >
              <path
                d="M0 8.5C14.2105 8.5 23.5877 2.66667 26 0L24.5 8.5H0Z"
                fill={assignedTeam.department === "LSPD" ? "#0038FF" : "#E67240"}
              />
            </svg>
          </div>

          {/* Merkez Banner */}
          <div
            className="flex-1 flex items-center justify-center"
            style={{
              background: assignedTeam.department === "LSPD" ? "#0038FF" : "#E67240",
              borderRadius: "20px 20px 0px 0px",
              height: "12px",
            }}
          >
            <span
              style={{
                fontSize: "8px",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.4px",
                lineHeight: "19px",
              }}
            >
              {assignedTeam.name} İlgileniyor
            </span>
          </div>

          {/* Sağ Dekoratif Eğri */}
          <div
            className="flex-none"
            style={{
              width: "25.5px",
              height: "8.5px",
              transform: "rotate(270deg) scaleY(-1)",
              transformOrigin: "right top",
              marginRight: "-8px",
              marginTop: "9px",
            }}
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 26 9"
            >
              <path
                d="M0 8.5C14.2105 8.5 23.0878 2.66667 25.5001 0L24.5 8.5H0Z"
                fill={assignedTeam.department === "LSPD" ? "#0038FF" : "#E67240"}
              />
            </svg>
          </div>
        </div>
      )}

      {/* Harita Görüntüsü */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: "9px",
          top: "9px",
          width: "70px",
          height: "70px",
          border: "2px solid #0038FF",
          borderRadius: "6px",
        }}
      >
        <ImageWithFallback
          src={mapSnapshot}
          alt={location}
          className="w-full h-full"
          style={{
            objectFit: "cover",
          }}
        />
      </div>

      {/* Etiket Frame - "Adalet Mah." */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: "9px",
          top: "54px",
          width: "70px",
          height: "25px",
          padding: "4px 6px",
          borderRadius: "4px",
          background: "#0038FF",
        }}
      >
        <span
          style={{
            fontSize: "8px",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.4px",
            lineHeight: "1.0",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "100%",
          }}
        >
          {location}
        </span>
      </div>

      {/* Başlık */}
      <div
        className="absolute"
        style={{
          left: "87px",
          top: "9px",
          width: "156px",
          height: "26px",
        }}
      >
        <h3
          style={{
            fontSize: "20px",
            fontWeight: 800,
            color: "#000000",
            letterSpacing: "-1px",
            lineHeight: "1.3",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </h3>
      </div>

      {/* Açıklama */}
      <div
        className="absolute"
        style={{
          left: "87px",
          top: vehicle ? "38px" : "35px",
          width: vehicle ? "120px" : "195px",
          height: vehicle ? "20px" : "19px",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            fontWeight: 400,
            color: "#000000",
            letterSpacing: "-0.5px",
            lineHeight: "1.3",
            whiteSpace: "nowrap",
            overflow: "hidden",
            position: "relative",
            maskImage: "linear-gradient(to right, black 85%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, black 85%, transparent 100%)",
          }}
        >
          {description}
        </p>
      </div>

      {/* "Kod:" Label */}
      <div
        className="absolute"
        style={{
          left: "257px",
          top: "9px",
          width: "28px",
          height: "16px",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            fontWeight: 800,
            color: "#000000",
            letterSpacing: "-0.6px",
            lineHeight: "1.2",
          }}
        >
          Kod:
        </span>
      </div>

      {/* Kod Badge */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: "289px",
          top: "9px",
          width: "33px",
          height: "16px",
          padding: "2px",
          borderRadius: "2px",
          background: "rgba(237, 0, 0, 0.35)",
          border: "1px solid #ED0000",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            fontWeight: 700,
            color: "#ED0000",
            letterSpacing: "-0.6px",
            lineHeight: "1.2",
          }}
        >
          #{code}
        </span>
      </div>

      {/* Badges (Erkek/Kadın) OR Vehicle Details */}
      {!vehicle && badges && (
        <div className="absolute" style={{ left: "88px", top: "63px" }}>
          <div className="flex items-center" style={{ gap: "3px" }}>
            {badges.map((badge, idx) => {
              const isMale = badge.type === "male";
              const isFemale = badge.type === "female";

              return (
                <div
                  key={idx}
                  className="flex items-center justify-center"
                  style={{
                    height: "16px",
                    padding: "0 6px",
                    borderRadius: "10px",
                    background: isMale
                      ? "rgba(0, 56, 255, 0.3)"
                      : isFemale
                        ? "rgba(252, 165, 165, 0.5)"
                        : "rgba(200, 200, 200, 0.3)",
                    border: isMale
                      ? "1px solid #0038FF"
                      : isFemale
                        ? "1px solid #D37979"
                        : "1px solid #A5A5A5",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      color: isMale
                        ? "#0038FF"
                        : isFemale
                          ? "#C26E6E"
                          : "#666666",
                      letterSpacing: "-0.5px",
                      lineHeight: "1.2",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {badge.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Vehicle Details - Conditional */}
      {vehicle && (
        <div className="absolute flex items-center" style={{ left: "87px", top: "64px", gap: "3px" }}>
          {/* Renk Badge */}
          <div
            className="flex items-center justify-center"
            style={{
              height: "15px",
              padding: "2px 4px",
              borderRadius: "4px",
              background: vehicle.colorHex,
              border: `1px solid ${vehicle.colorHex}`,
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.5px",
                lineHeight: "1.2",
                whiteSpace: "nowrap",
              }}
            >
              {vehicle.color}
            </span>
          </div>

          {/* Model Badge */}
          <div
            className="flex items-center justify-center"
            style={{
              height: "16px",
              padding: "2px 4px",
              borderRadius: "10px",
              background: "#E8E8E8",
              border: "1px solid #BDBDBD",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "#828282",
                letterSpacing: "-0.5px",
                lineHeight: "1.2",
                whiteSpace: "nowrap",
              }}
            >
              {vehicle.model}
            </span>
          </div>

          {/* Plaka Badge */}
          <div
            className="flex items-center justify-center"
            style={{
              height: "15px",
              padding: "2px 4px",
              borderRadius: "4px",
              background: "#E8E8E8",
              border: "1px solid #BDBDBD",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: 600,
                color: "#828282",
                letterSpacing: "-0.5px",
                lineHeight: "1.2",
                whiteSpace: "nowrap",
              }}
            >
              {vehicle.plate}
            </span>
          </div>
        </div>
      )}

      {/* GPS Button */}
      <button
        onClick={onGpsClick}
        className="absolute flex items-center justify-center hover:opacity-80 transition-opacity"
        style={{
          left: "245px",
          top: "63px",
          width: "78px",
          height: "16px",
          gap: "2px",
          borderRadius: "19px",
          background: "rgba(0, 56, 255, 0.3)",
          border: "1px solid #0038FF",
        }}
      >
        <div style={{ width: "11px", height: "11px" }}>
          <GpsIcon />
        </div>
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            color: "#0038FF",
            letterSpacing: "-0.5px",
            lineHeight: "1.2",
          }}
        >
          GPS'e Ayarla
        </span>
      </button>
    </div>
  );
}