interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  variant: "small" | "medium" | "large";
}

const VARIANT_STYLES = {
  small: {
    backgroundColor: "rgba(0, 56, 255, 0.3)",
    borderColor: "#0038FF",
    textColor: "#0038FF",
    activeBackgroundColor: "rgba(0, 56, 255, 0.5)",
  },
  medium: {
    backgroundColor: "rgba(220, 195, 34, 0.5)",
    borderColor: "#A69000",
    textColor: "#AE9700",
    activeBackgroundColor: "rgba(220, 195, 34, 0.7)",
  },
  large: {
    backgroundColor: "rgba(255, 0, 0, 0.5)",
    borderColor: "#FF0000",
    textColor: "#FFFFFF",
    activeBackgroundColor: "rgba(255, 0, 0, 0.7)",
  },
};

export default function FilterButton({
  label,
  isActive,
  onClick,
  variant,
}: FilterButtonProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center transition-all hover:opacity-90"
      style={{
        padding: "8px 12px",
        borderRadius: "5px",
        backgroundColor: isActive
          ? styles.activeBackgroundColor
          : styles.backgroundColor,
        border: isActive
          ? `2px solid ${styles.borderColor}`
          : `1px dashed ${styles.borderColor}`,
        fontFamily: "Manrope, sans-serif",
        fontSize: "12px",
        fontWeight: 800,
        color: styles.textColor,
        letterSpacing: "-0.6px",
        lineHeight: "19px",
        cursor: "pointer",
        minHeight: "32px",
      }}
    >
      {label}
    </button>
  );
}
