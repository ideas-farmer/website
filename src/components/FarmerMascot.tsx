interface FarmerMascotProps {
  size?: number
  className?: string
}

function FarmerMascot({ size = 100, className = '' }: FarmerMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Straw Hat */}
      <ellipse cx="50" cy="28" rx="32" ry="8" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <ellipse cx="50" cy="25" rx="20" ry="12" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <path d="M30 25 Q50 15 70 25" stroke="#a16207" strokeWidth="2" fill="none" />

      {/* Face */}
      <circle cx="50" cy="45" r="18" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />

      {/* Eyes */}
      <circle cx="43" cy="42" r="3" fill="#422006" />
      <circle cx="57" cy="42" r="3" fill="#422006" />
      <circle cx="44" cy="41" r="1" fill="white" />
      <circle cx="58" cy="41" r="1" fill="white" />

      {/* Happy eyebrows */}
      <path d="M39 37 Q43 35 46 37" stroke="#92400e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M54 37 Q57 35 61 37" stroke="#92400e" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Rosy cheeks */}
      <ellipse cx="37" cy="48" rx="4" ry="2.5" fill="#fca5a5" opacity="0.6" />
      <ellipse cx="63" cy="48" rx="4" ry="2.5" fill="#fca5a5" opacity="0.6" />

      {/* Smile */}
      <path d="M42 50 Q50 58 58 50" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <ellipse cx="50" cy="46" rx="2" ry="1.5" fill="#f59e0b" opacity="0.5" />

      {/* Overalls (body) */}
      <path d="M32 62 L35 85 L65 85 L68 62 Q50 58 32 62" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2" />

      {/* Shirt visible under overalls */}
      <path d="M38 62 Q50 58 62 62 L62 68 Q50 65 38 68 Z" fill="#22c55e" stroke="#16a34a" strokeWidth="1.5" />

      {/* Overall straps */}
      <path d="M40 68 L42 62" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 68 L58 62" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />

      {/* Overall buttons */}
      <circle cx="40" cy="68" r="2" fill="#fbbf24" stroke="#a16207" strokeWidth="1" />
      <circle cx="60" cy="68" r="2" fill="#fbbf24" stroke="#a16207" strokeWidth="1" />

      {/* Overall pocket */}
      <rect x="45" y="72" width="10" height="8" rx="1" fill="#0284c7" stroke="#0369a1" strokeWidth="1" />

      {/* Left arm waving */}
      <path d="M32 64 Q22 55 18 45" stroke="#fef3c7" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M32 64 Q22 55 18 45" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="18" cy="45" r="5" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />

      {/* Right arm holding seedling */}
      <path d="M68 64 Q78 68 82 75" stroke="#fef3c7" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M68 64 Q78 68 82 75" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="82" cy="75" r="5" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />

      {/* Seedling in hand */}
      <rect x="85" y="68" width="6" height="8" rx="1" fill="#92400e" stroke="#78350f" strokeWidth="1" />
      <ellipse cx="88" cy="68" rx="4" ry="2" fill="#422006" />
      <path d="M88 68 L88 60" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="85" cy="58" rx="4" ry="5" fill="#22c55e" />
      <ellipse cx="91" cy="58" rx="4" ry="5" fill="#22c55e" />
    </svg>
  )
}

export default FarmerMascot
