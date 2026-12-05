import React from 'react';

export const OrigamiCatIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left Origami Ear */}
    <g className="cat-ear-left">
      <polygon points="16,32 22,8 36,24" fill="#D96B43" stroke="#2C3531" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="21,26 23,14 31,23" fill="#FBECE6" />
    </g>
    {/* Right Origami Ear */}
    <g className="cat-ear-right">
      <polygon points="64,32 58,8 44,24" fill="#D96B43" stroke="#2C3531" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="59,26 57,14 49,23" fill="#FBECE6" />
    </g>
    {/* Main Folded Head (Ochre + Cream Cardstock Triangles) */}
    <polygon points="16,32 40,20 64,32 58,64 40,70 22,64" fill="#E9B44C" stroke="#2C3531" strokeWidth="2.2" strokeLinejoin="round" />
    {/* Paper-fold shadow triangle on right cheek */}
    <polygon points="40,20 64,32 58,64 40,70" fill="#DDA33A" opacity="0.45" />
    {/* Cream Muzzle Triangle */}
    <polygon points="27,46 40,42 53,46 48,62 40,66 32,62" fill="#FFFDF7" stroke="#2C3531" strokeWidth="1.6" strokeLinejoin="round" />
    {/* Mini Green Customs-Inspector Visor */}
    <path d="M21 28 L59 28 L63 34 L17 34 Z" fill="#2D6A4F" stroke="#2C3531" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Tiny Round Spectacles */}
    <circle cx="31" cy="40" r="5.5" fill="#FFFDF7" stroke="#2C3531" strokeWidth="1.8" />
    <circle cx="49" cy="40" r="5.5" fill="#FFFDF7" stroke="#2C3531" strokeWidth="1.8" />
    <line x1="36.5" y1="40" x2="43.5" y2="40" stroke="#2C3531" strokeWidth="1.8" />
    {/* Eyes */}
    <circle cx="31" cy="40" r="1.8" fill="#1E293B" />
    <circle cx="49" cy="40" r="1.8" fill="#1E2931" />
    {/* Terracotta Nose */}
    <polygon points="37,48 43,48 40,52" fill="#D96B43" />
    {/* Whiskers */}
    <line x1="14" y1="48" x2="25" y2="50" stroke="#2C3531" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="15" y1="54" x2="25" y2="54" stroke="#2C3531" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="66" y1="48" x2="55" y2="50" stroke="#2C3531" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="65" y1="54" x2="55" y2="54" stroke="#2C3531" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

