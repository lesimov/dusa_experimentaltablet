import { Trash2, Pin } from "lucide-react";
import { useState } from "react";

/**
 * AlertCard Component - Production-ready reusable design system component
 *
 * @example
 * ```tsx
 * <AlertCard
 *   title="Dikkat Edilmeli"
 *   description="En yakın arkadaşı mafya lideri"
 *   date="01.01.0000"
 *   isPinned={true}
 *   severity="warning"
 *   onDelete={() => console.log('Deleted')}
 *   onPin={(pinned) => console.log('Toggled:', pinned)}
 * />
 * ```
 */

export interface AlertCardProps {
  /** Card başlığı - örn: "Dikkat Edilmeli" */
  title: string;

  /** Açıklama metni - örn: "En yakın arkadaşı mafya lideri" */
  description: string;

  /** Tarih (DD.MM.YYYY formatında) */
  date: string;

  /** Badge gösterilecek mi? */
  isPinned?: boolean;

  /** Severity level (badge rengini belirler) */
  severity?: "warning" | "error" | "info";

  /** Silme butonu callback */
  onDelete?: () => void;

  /** Pin toggle callback */
  onPin?: (isPinned: boolean) => void;

  /** Card tıklama callback (edit için) */
  onCardClick?: () => void;

  /** Tarihi düzenleme callback */
  onDateChange?: (newDate: string) => void;

  /** Ek CSS class'ları */
  className?: string;

  /** Unique identifier */
  id?: string;
}

const COLORS = {
  background: "#FFFFFF",
  text: {
    primary: "#000000",
    secondary: "#666666",
  },
  badge: {
    warning: "#EAB308",
    error: "#FF0404",
    info: "#3B82F6",
  },
  delete: "#FF0404",
  dateBackground: "#F5F5F5",
  border: "#EBEBEB",
} as const;

/**
 * AlertCard Component
 *
 * Reusable notification/alert card with pinning, deletion capabilities.
 * Fully responsive, accessible, and TypeScript-supported.
 */
export default function AlertCard({
  title,
  description,
  date,
  isPinned = true,
  severity = "warning",
  onDelete,
  onPin,
  onCardClick,
  onDateChange,
  className = "",
  id,
}: AlertCardProps) {
  const [isEditingDate, setIsEditingDate] = useState(false);
  const [editedDate, setEditedDate] = useState(date);
  const [isHovered, setIsHovered] = useState(false);

  const badgeColor = COLORS.badge[severity];

  const handlePinClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPin?.(!isPinned);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  };

  const handleCardClick = () => {
    if (onCardClick) {
      onCardClick();
    }
  };

  const handleDateSave = () => {
    if (onDateChange && editedDate !== date) {
      onDateChange(editedDate);
    }
    setIsEditingDate(false);
  };

  return (
    <article
      id={id}
      className={`
        relative bg-white flex flex-col
        transition-all duration-200 ease-in-out
        ${onCardClick ? "cursor-pointer" : ""}
        ${className}
      `}
      style={{
        width: "100px",
        aspectRatio: "3/4",
        padding: "12px",
        borderRadius: "6px",
        boxShadow: isHovered
          ? "0px 0px 25px -5px rgba(0,0,0,0.35)"
          : "0px 0px 20px -5px rgba(0,0,0,0.25)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      role={onCardClick ? "button" : "article"}
      tabIndex={onCardClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (
          onCardClick &&
          (e.key === "Enter" || e.key === " ")
        ) {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      {/* Header: Badge + Delete Button */}
      <div className="flex items-start justify-between mb-2">
        {/* Pin Badge */}
        {isPinned && (
          <button
            onClick={handlePinClick}
            className="flex items-center gap-[2px] px-2 py-1 transition-all duration-150 hover:brightness-95"
            style={{
              backgroundColor: badgeColor,
              borderRadius: "10px",
            }}
            aria-label={isPinned ? "Unpin" : "Pin to Top"}
            aria-pressed={isPinned}
          >
            <Pin
              className="text-black"
              fill="currentColor"
              strokeWidth={0}
              style={{
                width: "6px",
                height: "6px",
              }}
            />
            <span
              className="font-['Manrope',sans-serif] text-black whitespace-nowrap"
              style={{
                fontSize: "5px",
                fontWeight: 700,
                lineHeight: "12px",
                letterSpacing: "-0.25px",
              }}
            >
              Başa Sabitlendi
            </span>
          </button>
        )}
        {!isPinned && <div />}
        {/* Delete Button */}
        {onDelete && (
          <button
            onClick={handleDeleteClick}
            className="flex items-center justify-center rounded-full transition-all duration-150 hover:scale-110"
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: COLORS.delete,
              opacity: isHovered ? 1 : 0.9,
            }}
            aria-label="Delete Note"
          >
            <Trash2
              className="text-white"
              strokeWidth={2.5}
              style={{
                width: "4px",
                height: "6px",
              }}
            />
          </button>
        )}
      </div>

      {/* Title */}
      <h3
        className="font-['Manrope',sans-serif] mb-1"
        style={{
          fontSize: "12px",
          fontWeight: 700,
          color: COLORS.text.primary,
          lineHeight: "19px",
          letterSpacing: "-0.6px",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="font-['Manrope',sans-serif] flex-1 mb-2"
        style={{
          fontSize: "10px",
          fontWeight: 400,
          color: COLORS.text.primary,
          lineHeight: "12px",
          letterSpacing: "-0.5px",
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {description}
      </p>

      {/* Date Box - Always at bottom */}
      <div
        className="mt-auto border"
        style={{
          backgroundColor: COLORS.background,
          borderColor: COLORS.border,
          borderRadius: "6px",
          padding: "5px 3px",
        }}
      >
        {isEditingDate ? (
          <input
            type="text"
            value={editedDate}
            onChange={(e) => setEditedDate(e.target.value)}
            onBlur={handleDateSave}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter") handleDateSave();
              if (e.key === "Escape") {
                setEditedDate(date);
                setIsEditingDate(false);
              }
            }}
            className="w-full font-['Manrope',sans-serif] bg-transparent outline-none border-b border-gray-300"
            style={{
              fontSize: "8px",
              fontWeight: 700,
              color: COLORS.text.primary,
              lineHeight: "10px",
              letterSpacing: "-0.4px",
              fontVariantNumeric: "tabular-nums",
            }}
            autoFocus
            aria-label="Edit Date"
          />
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onDateChange) {
                setIsEditingDate(true);
              }
            }}
            disabled={!onDateChange}
            className={`font-['Manrope',sans-serif] text-left w-full ${onDateChange ? "hover:text-gray-600 cursor-pointer" : "cursor-default"}`}
            style={{
              fontSize: "8px",
              fontWeight: 700,
              color: COLORS.text.primary,
              lineHeight: "10px",
              letterSpacing: "-0.4px",
              fontVariantNumeric: "tabular-nums",
            }}
            aria-label={
              onDateChange ? "Click to edit date" : undefined
            }
          >
            <time dateTime={date}>{date}</time>
          </button>
        )}
      </div>
    </article>
  );
}