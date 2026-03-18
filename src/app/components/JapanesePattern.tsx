import { motion } from 'motion/react';

export function JapanesePattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-5">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="japanese-waves"
            x="0"
            y="0"
            width="200"
            height="200"
            patternUnits="userSpaceOnUse"
          >
            {/* Traditional Japanese Wave Pattern (Seigaiha) */}
            <path
              d="M0 100 Q50 50, 100 100 T200 100"
              fill="none"
              stroke="#8313e5"
              strokeWidth="2"
            />
            <path
              d="M0 120 Q50 70, 100 120 T200 120"
              fill="none"
              stroke="#8313e5"
              strokeWidth="2"
            />
            <path
              d="M0 140 Q50 90, 100 140 T200 140"
              fill="none"
              stroke="#8313e5"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#japanese-waves)" />
      </svg>
    </div>
  );
}
