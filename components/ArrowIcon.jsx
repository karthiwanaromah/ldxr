const paths = {
  "up-right": "M7 17 17 7M7 7h10v10",
  left: "M19 12H5m7-7-7 7 7 7",
  right: "M5 12h14m-7-7 7 7-7 7",
};

// Decorative icon: the surrounding link or button supplies the accessible name.
export default function ArrowIcon({ direction = "up-right", className = "" }) {
  return (
    <svg
      className={`arrow-icon ${className}`.trim()}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
