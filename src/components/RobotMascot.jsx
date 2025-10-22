export default function RobotMascot() {
  return (
    <svg width="280" height="280" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>
        <filter id="shadow">
          <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
          <feOffset dx="0" dy="8" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Circular Ring */}
      <circle cx="140" cy="140" r="120" fill="url(#ringGradient)" opacity="0.4" filter="url(#shadow)"/>
      <circle cx="140" cy="140" r="110" fill="none" stroke="url(#ringGradient)" strokeWidth="3" opacity="0.6"/>
      
      {/* Robot Body */}
      <g filter="url(#shadow)">
        {/* Antennae */}
        <line x1="115" y1="85" x2="115" y2="65" stroke="url(#bodyGradient)" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="115" cy="60" r="6" fill="#60A5FA"/>
        <line x1="165" y1="85" x2="165" y2="65" stroke="url(#bodyGradient)" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="165" cy="60" r="6" fill="#60A5FA"/>
        
        {/* Head */}
        <rect x="95" y="85" width="90" height="75" rx="20" fill="url(#bodyGradient)"/>
        
        {/* Eyes */}
        <ellipse cx="120" cy="115" rx="12" ry="15" fill="#1E293B"/>
        <ellipse cx="160" cy="115" rx="12" ry="15" fill="#1E293B"/>
        <circle cx="120" cy="112" r="8" fill="#60A5FA" filter="url(#glow)">
          <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="160" cy="112" r="8" fill="#60A5FA" filter="url(#glow)">
          <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="122" cy="110" r="3" fill="white"/>
        <circle cx="162" cy="110" r="3" fill="white"/>
        
        {/* Smile */}
        <path d="M 120 135 Q 140 145 160 135" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round"/>
        
        {/* Body */}
        <rect x="85" y="165" width="110" height="85" rx="25" fill="url(#bodyGradient)"/>
        
        {/* Chest Panel */}
        <rect x="115" y="185" width="50" height="45" rx="8" fill="#1E293B" opacity="0.3"/>
        <circle cx="140" cy="207" r="8" fill="#60A5FA" opacity="0.6">
          <animate attributeName="r" values="8;10;8" dur="1.5s" repeatCount="indefinite"/>
        </circle>
        
        {/* Arms */}
        <rect x="55" y="175" width="25" height="55" rx="12" fill="url(#bodyGradient)"/>
        <circle cx="67" cy="235" r="12" fill="#EC4899"/>
        <rect x="200" y="175" width="25" height="55" rx="12" fill="url(#bodyGradient)"/>
        <circle cx="213" cy="235" r="12" fill="#EC4899"/>
        
        {/* Legs */}
        <rect x="100" y="250" width="30" height="15" rx="8" fill="url(#bodyGradient)"/>
        <rect x="150" y="250" width="30" height="15" rx="8" fill="url(#bodyGradient)"/>
      </g>
      
      {/* Floating particles */}
      <circle cx="60" cy="100" r="3" fill="#60A5FA" opacity="0.6">
        <animate attributeName="cy" values="100;80;100" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="220" cy="140" r="4" fill="#A855F7" opacity="0.5">
        <animate attributeName="cy" values="140;120;140" dur="4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.5;0.1;0.5" dur="4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="70" cy="180" r="2" fill="#EC4899" opacity="0.7">
        <animate attributeName="cy" values="180;160;180" dur="3.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7;0.2;0.7" dur="3.5s" repeatCount="indefinite"/>
      </circle>
    </svg>
  )
}
