import React from 'react';

// Full-width paper-cutout harbour scene for the homepage hero: layered
// cardstock hills, port cranes, a container ship and sea. Layers shift a
// little with the mouse (translate only, no rotation) for depth.

const INK = '#2C3531';

interface Props {
  parallax: { x: number; y: number };
}

const layer = (parallax: Props['parallax'], depth: number): React.CSSProperties => ({
  transform: `translate(${parallax.x * depth}px, ${parallax.y * depth * 0.5}px)`,
  transition: 'transform 0.25s ease-out',
});

export const PaperHarborScene: React.FC<Props> = ({ parallax }) => {
  const containers = [
    ['#2D6A4F', '#E9B44C', '#FFFDF7', '#D96B43', '#40916C', '#E9B44C'],
    ['#D96B43', '#2D6A4F', '#E9B44C', '#2D6A4F', '#FFFDF7', '#D96B43'],
  ];

  return (
    <svg
      className="harbor-scene"
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="paperShadow" x="-5%" y="-5%" width="110%" height="120%">
          <feDropShadow dx="0" dy="5" stdDeviation="0" floodColor="#C7B69E" floodOpacity="1" />
        </filter>
        <filter id="paperShadowSoft" x="-5%" y="-5%" width="110%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1E293B" floodOpacity="0.12" />
        </filter>
        <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="#C2B29B" opacity="0.35" />
          <circle cx="4" cy="4" r="0.5" fill="#C2B29B" opacity="0.25" />
        </pattern>
      </defs>

      {/* Sky */}
      <rect width="1440" height="620" fill="#F5EFE2" />
      <rect width="1440" height="620" fill="url(#grain)" />

      {/* Sun + clouds */}
      <g style={layer(parallax, 4)}>
        <circle cx="1150" cy="150" r="74" fill="#E9B44C" stroke={INK} strokeWidth="2" filter="url(#paperShadow)" />
        <rect x="880" y="96" width="170" height="38" rx="19" fill="#FFFDF7" stroke={INK} strokeWidth="2" filter="url(#paperShadow)" />
        <rect x="1240" y="214" width="130" height="32" rx="16" fill="#FFFDF7" stroke={INK} strokeWidth="2" filter="url(#paperShadow)" />
        <rect x="640" y="170" width="110" height="28" rx="14" fill="#FFFDF7" stroke={INK} strokeWidth="2" filter="url(#paperShadow)" />
      </g>

      {/* Far hills */}
      <g style={layer(parallax, 8)}>
        <path
          d="M-20 400 C 160 300, 330 330, 470 360 S 760 300, 930 340 S 1240 290, 1460 330 L 1460 640 L -20 640 Z"
          fill="#DFD0BB"
          stroke={INK}
          strokeWidth="2"
          filter="url(#paperShadow)"
        />
      </g>

      {/* Port: cranes + stacked containers on the dock */}
      <g style={layer(parallax, 12)}>
        {[1010, 1190].map((x) => (
          <g key={x} filter="url(#paperShadow)">
            <rect x={x} y="250" width="16" height="180" fill="#EADBC8" stroke={INK} strokeWidth="2" />
            <rect x={x + 54} y="250" width="16" height="180" fill="#EADBC8" stroke={INK} strokeWidth="2" />
            <rect x={x - 70} y="236" width="210" height="18" fill="#E9B44C" stroke={INK} strokeWidth="2" />
            <rect x={x + 2} y="214" width="66" height="24" fill="#FFFDF7" stroke={INK} strokeWidth="2" />
            <line x1={x - 50} y1="254" x2={x - 50} y2="300" stroke={INK} strokeWidth="2" />
            <rect x={x - 62} y="300" width="24" height="12" fill="#D96B43" stroke={INK} strokeWidth="1.5" />
          </g>
        ))}
        <rect x="900" y="420" width="560" height="40" fill="#EADBC8" stroke={INK} strokeWidth="2" filter="url(#paperShadow)" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={1280 + (i % 2) * 64}
            y={i < 2 ? 384 : 350}
            width="60"
            height="34"
            fill={['#2D6A4F', '#D96B43', '#E9B44C', '#FFFDF7'][i]}
            stroke={INK}
            strokeWidth="2"
          />
        ))}
      </g>

      {/* Container ship */}
      <g style={layer(parallax, 18)} filter="url(#paperShadowSoft)">
        <g transform="translate(250 0)">
        {containers.map((row, r) =>
          row.map((color, c) => (
            <rect
              key={`${r}-${c}`}
              x={560 + c * 56}
              y={386 - r * 32}
              width="54"
              height="30"
              fill={color}
              stroke={INK}
              strokeWidth="2"
            />
          )),
        )}
        {/* bridge */}
        <rect x="900" y="330" width="62" height="88" fill="#FFFDF7" stroke={INK} strokeWidth="2" />
        <rect x="910" y="342" width="42" height="12" fill="#1E293B" />
        <rect x="922" y="306" width="18" height="26" fill="#D96B43" stroke={INK} strokeWidth="2" />
        {/* hull */}
        <path d="M520 416 L1000 416 L968 486 L552 486 Z" fill="#D96B43" stroke={INK} strokeWidth="2.2" />
        <rect x="552" y="432" width="416" height="8" fill="#FFFDF7" opacity="0.85" />
        <text x="600" y="470" fontFamily="JetBrains Mono, monospace" fontSize="16" fontWeight="700" fill="#FFFDF7">
          MERIDIAN
        </text>
        </g>
      </g>

      {/* Sea back + front */}
      <g style={layer(parallax, 22)}>
        <path
          d="M-20 470 C 120 450, 240 490, 380 470 S 640 450, 780 476 S 1060 450, 1200 472 S 1380 456, 1460 466 L 1460 640 L -20 640 Z"
          fill="#40916C"
          stroke={INK}
          strokeWidth="2"
          filter="url(#paperShadow)"
        />
      </g>
      <g style={layer(parallax, 30)}>
        <path
          d="M-20 530 C 140 510, 280 548, 440 528 S 720 508, 880 534 S 1160 510, 1300 532 S 1420 520, 1460 526 L 1460 640 L -20 640 Z"
          fill="#2D6A4F"
          stroke={INK}
          strokeWidth="2"
        />
        {[120, 520, 980, 1320].map((x) => (
          <rect key={x} x={x} y="566" width="60" height="5" rx="2.5" fill="#FFFDF7" opacity="0.7" />
        ))}
      </g>
    </svg>
  );
};
