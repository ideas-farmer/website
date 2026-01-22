interface FarmIconProps {
  type: 'seed' | 'water' | 'sprout' | 'harvest'
  size?: number
  className?: string
}

function FarmIcon({ type, size = 64, className = '' }: FarmIconProps) {
  const icons = {
    seed: (
      <>
        {/* Seed packet - Forest Canopy colors */}
        <rect x="18" y="12" width="28" height="40" rx="3" fill="#a4ac86" stroke="#2d4a2b" strokeWidth="2.5" />
        <rect x="22" y="16" width="20" height="14" rx="2" fill="#faf9f6" />

        {/* Seeds illustration on packet */}
        <ellipse cx="27" cy="22" rx="3" ry="4" fill="#5a6b4a" transform="rotate(-15 27 22)" />
        <ellipse cx="35" cy="23" rx="3" ry="4" fill="#5a6b4a" transform="rotate(15 35 23)" />
        <ellipse cx="31" cy="27" rx="2.5" ry="3.5" fill="#7d8471" />

        {/* Packet fold line */}
        <path d="M22 34 L42 34" stroke="#7d8471" strokeWidth="1.5" strokeDasharray="2 2" />

        {/* Seeds spilling out */}
        <ellipse cx="50" cy="48" rx="4" ry="5.5" fill="#5a6b4a" stroke="#2d4a2b" strokeWidth="1.5" transform="rotate(25 50 48)" />
        <ellipse cx="42" cy="52" rx="3.5" ry="5" fill="#7d8471" stroke="#2d4a2b" strokeWidth="1.5" transform="rotate(-10 42 52)" />
        <ellipse cx="52" cy="56" rx="3" ry="4" fill="#5a6b4a" stroke="#2d4a2b" strokeWidth="1.5" transform="rotate(40 52 56)" />
      </>
    ),
    water: (
      <>
        {/* Watering can body - Forest green tones */}
        <ellipse cx="32" cy="42" rx="18" ry="14" fill="#7d8471" stroke="#5a6b4a" strokeWidth="2.5" />

        {/* Can bottom highlight */}
        <ellipse cx="32" cy="46" rx="14" ry="8" fill="#a4ac86" opacity="0.4" />

        {/* Handle */}
        <path d="M44 28 Q58 22 52 38" stroke="#5a6b4a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M44 28 Q58 22 52 38" stroke="#7d8471" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Spout */}
        <path d="M14 38 L4 32 L4 28 L16 34" fill="#7d8471" stroke="#5a6b4a" strokeWidth="2" strokeLinejoin="round" />

        {/* Spout holes (rose) */}
        <circle cx="4" cy="30" r="5" fill="#5a6b4a" stroke="#2d4a2b" strokeWidth="1.5" />
        <circle cx="2" cy="28" r="1" fill="#a4ac86" />
        <circle cx="5" cy="28" r="1" fill="#a4ac86" />
        <circle cx="3" cy="31" r="1" fill="#a4ac86" />
        <circle cx="6" cy="31" r="1" fill="#a4ac86" />

        {/* Water drops - lighter sage */}
        <path d="M6 40 Q4 44 6 46 Q8 44 6 40" fill="#c4cbb0" />
        <path d="M10 44 Q8 48 10 50 Q12 48 10 44" fill="#c4cbb0" />
        <path d="M4 48 Q2 52 4 54 Q6 52 4 48" fill="#c4cbb0" />

        {/* Top opening */}
        <ellipse cx="32" cy="28" rx="8" ry="3" fill="#2d4a2b" />
        <ellipse cx="32" cy="28" rx="5" ry="2" fill="#1a2e19" />
      </>
    ),
    sprout: (
      <>
        {/* Soil mound - Forest earth tones */}
        <ellipse cx="32" cy="52" rx="20" ry="8" fill="#5a6b4a" stroke="#2d4a2b" strokeWidth="2" />
        <ellipse cx="32" cy="50" rx="16" ry="5" fill="#7d8471" opacity="0.5" />

        {/* Main stem */}
        <path d="M32 50 Q30 38 32 28" stroke="#2d4a2b" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Left leaf */}
        <path d="M32 36 Q22 30 18 22 Q28 26 32 36" fill="#7d8471" stroke="#2d4a2b" strokeWidth="1.5" />
        <path d="M32 36 Q26 30 22 26" stroke="#2d4a2b" strokeWidth="1" fill="none" opacity="0.6" />

        {/* Right leaf */}
        <path d="M32 30 Q42 24 48 18 Q38 22 32 30" fill="#7d8471" stroke="#2d4a2b" strokeWidth="1.5" />
        <path d="M32 30 Q40 24 44 20" stroke="#2d4a2b" strokeWidth="1" fill="none" opacity="0.6" />

        {/* Small center bud */}
        <ellipse cx="32" cy="26" rx="4" ry="6" fill="#a4ac86" stroke="#7d8471" strokeWidth="1.5" />

        {/* Soil texture dots */}
        <circle cx="22" cy="52" r="1.5" fill="#2d4a2b" opacity="0.5" />
        <circle cx="38" cy="54" r="1.5" fill="#2d4a2b" opacity="0.5" />
        <circle cx="28" cy="55" r="1" fill="#2d4a2b" opacity="0.5" />
        <circle cx="42" cy="51" r="1" fill="#2d4a2b" opacity="0.5" />
      </>
    ),
    harvest: (
      <>
        {/* Basket - Forest woven tones */}
        <path d="M10 35 L14 55 Q32 60 50 55 L54 35 Q32 32 10 35" fill="#7d8471" stroke="#5a6b4a" strokeWidth="2" />
        <path d="M10 35 Q32 38 54 35" stroke="#2d4a2b" strokeWidth="1.5" fill="none" />

        {/* Basket weave pattern */}
        <path d="M18 40 L20 52" stroke="#2d4a2b" strokeWidth="1" opacity="0.5" />
        <path d="M28 39 L29 54" stroke="#2d4a2b" strokeWidth="1" opacity="0.5" />
        <path d="M38 39 L39 54" stroke="#2d4a2b" strokeWidth="1" opacity="0.5" />
        <path d="M46 40 L47 52" stroke="#2d4a2b" strokeWidth="1" opacity="0.5" />

        {/* Vegetables in basket - Forest berry */}
        <circle cx="22" cy="32" r="8" fill="#5a6b4a" stroke="#2d4a2b" strokeWidth="1.5" />
        <path d="M22 24 L22 22" stroke="#2d4a2b" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="22" cy="22" rx="3" ry="2" fill="#7d8471" />

        {/* Acorn/nut */}
        <path d="M38 34 L44 20 L46 34" fill="#a4ac86" stroke="#7d8471" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M42 20 Q44 16 46 20" stroke="#5a6b4a" strokeWidth="2" fill="none" />
        <path d="M43 18 Q45 14 47 18" stroke="#5a6b4a" strokeWidth="2" fill="none" />

        {/* Pine cone */}
        <ellipse cx="50" cy="28" rx="5" ry="10" fill="#a4ac86" stroke="#7d8471" strokeWidth="1.5" transform="rotate(15 50 28)" />
        <path d="M48 20 Q50 14 52 18" stroke="#5a6b4a" strokeWidth="2" fill="none" />
        <path d="M50 22 Q52 16 54 20" stroke="#2d4a2b" strokeWidth="1.5" fill="none" />
        {/* Scale texture */}
        <circle cx="48" cy="25" r="1.5" fill="#7d8471" />
        <circle cx="51" cy="24" r="1.5" fill="#7d8471" />
        <circle cx="49" cy="29" r="1.5" fill="#7d8471" />
        <circle cx="52" cy="28" r="1.5" fill="#7d8471" />
        <circle cx="50" cy="32" r="1.5" fill="#7d8471" />

        {/* Leaf cluster */}
        <ellipse cx="32" cy="28" rx="6" ry="8" fill="#7d8471" stroke="#2d4a2b" strokeWidth="1.5" />
        <ellipse cx="30" cy="26" rx="4" ry="6" fill="#a4ac86" opacity="0.6" />
      </>
    ),
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {icons[type]}
    </svg>
  )
}

export default FarmIcon
