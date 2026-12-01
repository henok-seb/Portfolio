export function Logo({ className = 'w-10 h-10' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="64"
        height="64"
        rx="14"
        fill="#1A1D23"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="2"
      />
      <path
        d="M18 18V46M18 32H30M30 18V46"
        stroke="#10B981"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M47 22C47 19.7909 44.3137 18 41 18C37.6863 18 35 19.7909 35 22C35 24.5 37.5 25.5 41 26.5C44.5 27.5 47 28.8 47 32C47 34.8 44.3137 37 41 37C37.6863 37 35 34.8 35 32"
        stroke="#F4F1EB"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="46" cy="44" r="3" fill="#2196F3" />
    </svg>
  );
}
