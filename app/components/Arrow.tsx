export default function Arrow({
  size,
  inline = false,
}: {
  size: number;
  inline?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      style={inline ? { verticalAlign: "middle" } : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth={size === 16 ? 1.4 : 1.5}
    >
      <path d="M2 14L14 2M3 2H14V13" />
    </svg>
  );
}
