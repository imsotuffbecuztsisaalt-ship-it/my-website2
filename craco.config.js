export default function SkullIcon({ size = 26, color = "#a855f7" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="16" cy="13" rx="11" ry="10"
        stroke={color} strokeWidth="1.5"
        fill={color + "12"} />
      <ellipse cx="16" cy="22" rx="7" ry="4"
        stroke={color} strokeWidth="1.3"
        fill="none" />
      <circle cx="11.5" cy="12" r="3" fill={color} opacity=".9" />
      <circle cx="20.5" cy="12" r="3" fill={color} opacity=".9" />
      <circle cx="11.5" cy="12" r="1.2" fill="#000" />
      <circle cx="20.5" cy="12" r="1.2" fill="#000" />
      <line x1="13.5" y1="22.5" x2="13.5" y2="27"
        stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="22" x2="16" y2="27"
        stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18.5" y1="22.5" x2="18.5" y2="27"
        stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
