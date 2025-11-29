import svgPaths from "../../imports/svg-wy6vssky7t";

export interface PenaltyDetailInfo {
  label: string;
  value: string;
  unit?: string;
}

export interface PenaltyCardProps {
  name: string;
  code: string;
  description: string;
  severity: "small" | "medium" | "large";
  penaltyDuration?: PenaltyDetailInfo | null;
  penaltyCost?: PenaltyDetailInfo | null;
  className?: string;
  iconNumber?: string | number;
  onClick?: () => void;
}

const VARIANT_STYLES = {
  small: {
    background: "rgba(0, 56, 255, 0.3)",
    border: "#0038FF",
    iconFill: "#0038FF",
    titleColor: "#040404",
    descriptionColor: "#040404",
    detailBoxBg: "rgba(0, 56, 255, 0.3)",
    detailBoxBorder: "#0038FF",
    detailTextColor: "#FFFFFF",
    labelColor: "#040404",
    labelLineColor: "rgba(0, 0, 0, 1)",
    descriptionLabelColor: "#0038FF",
  },
  medium: {
    background: "#EDE191",
    border: "#A99411",
    iconFill: "#A99411",
    titleColor: "#040404",
    descriptionColor: "#040404",
    detailBoxBg: "rgba(220, 195, 34, 0.5)",
    detailBoxBorder: "#A69000",
    detailTextColor: "#000000",
    labelColor: "#040404",
    labelLineColor: "rgba(0, 0, 0, 1)",
    descriptionLabelColor: "#A99411",
  },
  large: {
    background: "rgba(237, 0, 0, 0.35)",
    border: "#CC0000",
    iconFill: "#CC0000",
    titleColor: "#FFFFFF",
    descriptionColor: "#FFFFFF",
    detailBoxBg: "rgba(237, 0, 0, 0.35)",
    detailBoxBorder: "#FF0404",
    detailTextColor: "#FFFFFF",
    labelColor: "#FFFFFF",
    labelLineColor: "rgba(255, 255, 255, 1)",
    descriptionLabelColor: "#FFFFFF",
  },
};

function CautionIcon({ fill }: { fill: string }) {
  return (
    <div className="absolute left-[7px] overflow-clip rounded-[4px] size-[28px] top-[7px]">
      <div className="absolute left-[-1px] size-[30px] top-[-1px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 30 30"
        >
          <g clipPath="url(#clip0_penalty_icon)">
            <g id="Vector"></g>
            <path d={svgPaths.p31e63080} fill={fill} id="Vector_2" />
          </g>
          <defs>
            <clipPath id="clip0_penalty_icon">
              <rect fill="white" height="30" width="30" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function SeparatorLine({ color }: { color: string }) {
  return (
    <div className="h-0 w-[48.484px]">
      <div className="absolute bottom-[-0.25px] left-0 right-0 top-[-0.25px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 49 1"
        >
          <path
            d={svgPaths.pea851c0}
            stroke={color}
            strokeWidth="0.5"
          />
        </svg>
      </div>
    </div>
  );
}

export default function PenaltyCard({
  name,
  code,
  description,
  severity,
  penaltyDuration,
  penaltyCost,
  className = "",
  iconNumber = "1",
  onClick,
}: PenaltyCardProps) {
  const styles = VARIANT_STYLES[severity];

  const displayMode = penaltyDuration && penaltyCost 
    ? "both" 
    : penaltyDuration 
    ? "duration-only" 
    : "cost-only";

  return (
    <div
      onClick={onClick}
      className={`relative rounded-[5px] cursor-pointer transition-opacity hover:opacity-90 ${className}`}
      style={{
        width: "151px",
        height: "106px",
        background: styles.background,
      }}
    >
      {/* Main Content Container */}
      <div className="h-[106px] overflow-clip relative rounded-[inherit] w-[151px]">
        {/* Icon */}
        <CautionIcon fill={styles.iconFill} />

        {/* Title */}
        <div
          className="absolute flex flex-col font-['Manrope',sans-serif] justify-center leading-[0]"
          style={{
            left: "37px",
            top: "20.5px",
            transform: "translateY(-50%)",
            fontSize: "12px",
            fontWeight: 800,
            color: styles.titleColor,
            letterSpacing: "-0.6px",
            lineHeight: "19px",
          }}
        >
          <p className="leading-[19px]">{name}</p>
        </div>

        {/* Code Badge */}
        <div
          className="absolute rounded-[2px]"
          style={{
            background: "rgba(255, 0, 0, 0.5)",
            height: "10px",
            left: "118px",
            top: "4px",
            width: "29px",
          }}
        >
          <div className="box-border flex gap-[10px] h-[10px] items-center justify-center px-0 py-[2px] relative rounded-[inherit] w-[29px]">
            <div
              className="flex flex-col font-['Manrope',sans-serif] justify-center leading-[0] text-center text-white"
              style={{
                fontSize: "5px",
                fontWeight: 800,
                letterSpacing: "-0.25px",
                lineHeight: "19px",
              }}
            >
              <p className="leading-[19px]">{code}</p>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute border border-dashed inset-0 pointer-events-none rounded-[2px]"
            style={{ borderColor: "red" }}
          />
        </div>

        {/* Description with Fade - Single Line */}
        <div
          className="absolute font-['Manrope',sans-serif] text-center"
          style={{
            left: "75.5px",
            top: "50.5px",
            transform: "translate(-50%, -50%)",
            fontSize: "10px",
            fontWeight: 800,
            color: styles.descriptionColor,
            letterSpacing: "-0.5px",
            lineHeight: "10px",
            width: "85px",
            overflow: "hidden",
            whiteSpace: "nowrap",
            position: "relative",
            zIndex: 1,
          }}
        >
          <span style={{ position: "relative", display: "inline-block" }}>
            {description}
            {/* Fade overlay with opacity gradient */}
            <span
              className="absolute right-0 top-0 bottom-0 pointer-events-none"
              style={{
                width: "25px",
                background: `linear-gradient(to right, ${styles.background}00, ${styles.background})`,
              }}
            />
          </span>
        </div>

        {/* Description Label with decorative lines */}
        <div className="absolute left-[35px] top-[34px]" style={{ zIndex: 2 }}>
          {/* Right gradient line */}
          <div
            className="absolute"
            style={{
              left: "97px",
              top: "40.08px",
            }}
          >
            <div style={{ transform: "rotate(359.548deg)" }}>
              <div className="h-[0.134px] relative w-[16.999px]">
                <svg
                  width="18"
                  height="2"
                  fill="none"
                  viewBox="0 0 18 2"
                  style={{
                    position: "absolute",
                    left: "-2.94%",
                    right: "-2.94%",
                    top: "-373.03%",
                    bottom: "-373.03%",
                  }}
                >
                  <defs>
                    <linearGradient
                      id={`gradient-right-${severity}`}
                      x1="0.5"
                      x2="21.4677"
                      y1="2.5"
                      y2="0.44197"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor={styles.descriptionLabelColor} />
                      <stop
                        offset="1"
                        stopColor={styles.descriptionLabelColor}
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0.5 0.5L17.4995 0.634038"
                    stroke={`url(#gradient-right-${severity})`}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Left gradient line */}
          <div
            className="absolute"
            style={{
              left: "35px",
              top: "40px",
            }}
          >
            <div style={{ transform: "rotate(180.452deg) scaleY(-1)" }}>
              <div className="h-[0.134px] relative w-[16.999px]">
                <svg
                  width="18"
                  height="2"
                  fill="none"
                  viewBox="0 0 18 2"
                  style={{
                    position: "absolute",
                    left: "-2.94%",
                    right: "-2.94%",
                    top: "-373.03%",
                    bottom: "-373.03%",
                  }}
                >
                  <defs>
                    <linearGradient
                      id={`gradient-left-${severity}`}
                      x1="0.5"
                      x2="21.4677"
                      y1="2.5"
                      y2="0.44197"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor={styles.descriptionLabelColor} />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0.5 0.5L17.4995 0.634038"
                    stroke={`url(#gradient-left-${severity})`}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Center text */}
          <div
            className="absolute flex flex-col font-['Manrope',sans-serif] font-medium justify-center leading-[0] text-center"
            style={{
              left: "74.5px",
              top: "38.5px",
              transform: "translate(-50%, -50%)",
              fontSize: "6px",
              color: styles.descriptionLabelColor,
              letterSpacing: "-0.3px",
              lineHeight: "19px",
              width: "43px",
            }}
          >
            <p className="leading-[19px]">Ceza Açıklaması</p>
          </div>
        </div>

        {/* Detail Section */}
        {displayMode === "both" && (
          <>
            {/* Duration Label & Line */}
            <div className="absolute" style={{ left: "15px", top: "60px", zIndex: 2 }}>
              <p
                className="font-['Manrope',sans-serif] text-center"
                style={{
                  position: "relative",
                  left: "27px",
                  fontSize: "10px",
                  fontWeight: 700,
                  color: styles.labelColor,
                  letterSpacing: "-0.5px",
                  lineHeight: "10px",
                  width: "54px",
                  height: "10px",
                }}
              >
                Ceza Süresi
              </p>
              <div
                style={{
                  position: "relative",
                  left: "17.53px",
                  top: "2.5px",
                }}
              >
                <SeparatorLine color={styles.labelLineColor} />
              </div>
            </div>

            {/* Cost Label & Line */}
            <div className="absolute" style={{ left: "84px", top: "60px", zIndex: 2 }}>
              <p
                className="font-['Manrope',sans-serif] text-center"
                style={{
                  position: "relative",
                  left: "26px",
                  fontSize: "10px",
                  fontWeight: 700,
                  color: styles.labelColor,
                  letterSpacing: "-0.5px",
                  lineHeight: "10px",
                  width: "52px",
                  height: "10px",
                }}
              >
                Para Cezası
              </p>
              <div
                style={{
                  position: "relative",
                  left: "1.53px",
                  top: "2.5px",
                }}
              >
                <SeparatorLine color={styles.labelLineColor} />
              </div>
            </div>

            {/* Duration Box */}
            <div
              className="absolute rounded-[5px]"
              style={{
                background: styles.detailBoxBg,
                height: "19px",
                left: "19px",
                top: "76px",
                width: "45px",
                zIndex: 1,
              }}
            >
              <div className="box-border flex gap-[10px] h-[19px] items-center justify-center px-[4px] py-[3px] relative rounded-[inherit] w-[45px]">
                <div
                  className="flex flex-col font-['Manrope',sans-serif] justify-center leading-[0] text-center text-nowrap"
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: styles.detailTextColor,
                    letterSpacing: "-0.6px",
                    lineHeight: "19px",
                  }}
                >
                  <p className="leading-[19px] whitespace-pre">
                    {penaltyDuration?.value}
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute border border-dashed inset-0 pointer-events-none rounded-[5px]"
                style={{ borderColor: styles.detailBoxBorder }}
              />
            </div>

            {/* Cost Box */}
            <div
              className="absolute rounded-[5px]"
              style={{
                background: styles.detailBoxBg,
                height: "19px",
                left: "87px",
                top: "76px",
                width: "45px",
                zIndex: 1,
              }}
            >
              <div className="box-border flex gap-[10px] h-[19px] items-center justify-center px-[4px] py-[3px] relative rounded-[inherit] w-[45px]">
                <div
                  className="flex flex-col font-['Manrope',sans-serif] justify-center leading-[0] text-center text-nowrap"
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: styles.detailTextColor,
                    letterSpacing: "-0.6px",
                    lineHeight: "19px",
                  }}
                >
                  <p className="leading-[19px] whitespace-pre">
                    {penaltyCost?.value}
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute border border-dashed inset-0 pointer-events-none rounded-[5px]"
                style={{ borderColor: styles.detailBoxBorder }}
              />
            </div>
          </>
        )}

        {displayMode === "duration-only" && penaltyDuration && (
          <>
            {/* Duration Label & Line - Centered */}
            <div className="absolute" style={{ left: "15px", top: "60px" }}>
              <p
                className="font-['Manrope',sans-serif] text-center"
                style={{
                  position: "relative",
                  left: "27px",
                  fontSize: "10px",
                  fontWeight: 700,
                  color: styles.labelColor,
                  letterSpacing: "-0.5px",
                  lineHeight: "10px",
                  width: "54px",
                  height: "10px",
                }}
              >
                Ceza Süresi
              </p>
              <div
                style={{
                  position: "relative",
                  left: "17.53px",
                  top: "2.5px",
                }}
              >
                <SeparatorLine color={styles.labelLineColor} />
              </div>
            </div>

            {/* Duration Box - Centered */}
            <div
              className="absolute rounded-[5px]"
              style={{
                background: styles.detailBoxBg,
                height: "19px",
                left: "53px",
                top: "76px",
                width: "45px",
              }}
            >
              <div className="box-border flex gap-[10px] h-[19px] items-center justify-center px-[4px] py-[3px] relative rounded-[inherit] w-[45px]">
                <div
                  className="flex flex-col font-['Manrope',sans-serif] justify-center leading-[0] text-center text-nowrap"
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: styles.detailTextColor,
                    letterSpacing: "-0.6px",
                    lineHeight: "19px",
                  }}
                >
                  <p className="leading-[19px] whitespace-pre">
                    {penaltyDuration.value}
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute border border-dashed inset-0 pointer-events-none rounded-[5px]"
                style={{ borderColor: styles.detailBoxBorder }}
              />
            </div>
          </>
        )}

        {displayMode === "cost-only" && penaltyCost && (
          <>
            {/* Cost Label & Line - Centered */}
            <div className="absolute" style={{ left: "50px", top: "60px" }}>
              <p
                className="font-['Manrope',sans-serif] text-center"
                style={{
                  position: "relative",
                  left: "26px",
                  fontSize: "10px",
                  fontWeight: 700,
                  color: styles.labelColor,
                  letterSpacing: "-0.5px",
                  lineHeight: "10px",
                  width: "52px",
                  height: "10px",
                }}
              >
                Para Cezası
              </p>
              <div
                style={{
                  position: "relative",
                  left: "0px",
                  top: "2.5px",
                }}
              >
                <SeparatorLine color={styles.labelLineColor} />
              </div>
            </div>

            {/* Cost Box - Centered */}
            <div
              className="absolute rounded-[5px]"
              style={{
                background: styles.detailBoxBg,
                height: "19px",
                left: "53px",
                top: "76px",
                width: "45px",
              }}
            >
              <div className="box-border flex gap-[10px] h-[19px] items-center justify-center px-[4px] py-[3px] relative rounded-[inherit] w-[45px]">
                <div
                  className="flex flex-col font-['Manrope',sans-serif] justify-center leading-[0] text-center text-nowrap"
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: styles.detailTextColor,
                    letterSpacing: "-0.6px",
                    lineHeight: "19px",
                  }}
                >
                  <p className="leading-[19px] whitespace-pre">
                    {penaltyCost.value}
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute border border-dashed inset-0 pointer-events-none rounded-[5px]"
                style={{ borderColor: styles.detailBoxBorder }}
              />
            </div>
          </>
        )}
      </div>

      {/* Border */}
      <div
        aria-hidden="true"
        className="absolute border border-dashed inset-0 pointer-events-none rounded-[5px]"
        style={{ borderColor: styles.border }}
      />
    </div>
  );
}