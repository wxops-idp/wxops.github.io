// The flag of Vietnam as an SVG. An emoji flag would show as the letters "VN" on Windows
// and on Linux systems without an emoji font; this looks the same everywhere.
export function VietnamFlag({ className = 'h-4 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden="true"
      className={`shrink-0 rounded-[3px] ring-1 ring-black/10 ${className}`}
    >
      <rect width="30" height="20" fill="#da251d" />
      <polygon
        fill="#ffff00"
        points="15,4 16.35,8.15 20.71,8.15 17.18,10.71 18.53,14.85 15,12.29 11.47,14.85 12.82,10.71 9.29,8.15 13.65,8.15"
      />
    </svg>
  )
}
