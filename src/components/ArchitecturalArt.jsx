import React from 'react';

export function TownshipHeroVisual() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E1D17" />
          <stop offset="48%" stopColor="#1B352A" />
          <stop offset="100%" stopColor="#3B3126" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="76%" cy="28%" r="42%">
          <stop offset="0%" stopColor="#E9B882" stopOpacity="0.48" />
          <stop offset="45%" stopColor="#C28E5C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#102019" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="towerFace" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#264035" />
          <stop offset="100%" stopColor="#0D1914" />
        </linearGradient>
        <linearGradient id="towerSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1A2E25" />
          <stop offset="100%" stopColor="#08110D" />
        </linearGradient>
        <linearGradient id="boulevard" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#20382D" />
          <stop offset="100%" stopColor="#0C1712" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#skyGrad)" />
      <rect width="1440" height="900" fill="url(#sunGlow)" />

      {/* Sahyadri Hills Silhouette */}
      <path
        d="M0,560 Q180,470 360,520 T760,480 T1160,515 T1440,460 L1440,900 L0,900 Z"
        fill="#13251D"
        opacity="0.72"
      />
      <path
        d="M0,610 Q240,545 480,585 T980,540 T1440,575 L1440,900 L0,900 Z"
        fill="#0E1C16"
        opacity="0.9"
      />

      {/* Architectural High-Rise Towers */}
      {[
        { x: 680, y: 210, w: 120, h: 430, rows: 14 },
        { x: 840, y: 150, w: 145, h: 490, rows: 16 },
        { x: 1020, y: 235, w: 130, h: 410, rows: 13 },
        { x: 1185, y: 280, w: 115, h: 365, rows: 11 },
      ].map((t, idx) => (
        <g key={idx}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} rx="4" fill="url(#towerFace)" stroke="rgba(223,175,126,0.2)" />
          <polygon
            points={`${t.x + t.w},${t.y} ${t.x + t.w + 32},${t.y + 18} ${t.x + t.w + 32},${t.y + t.h} ${t.x + t.w},${t.y + t.h}`}
            fill="url(#towerSide)"
          />
          {/* Warm Lit Apartment Windows */}
          {Array.from({ length: t.rows }).map((_, r) => (
            <g key={r}>
              <rect
                x={t.x + 14}
                y={t.y + 22 + r * 26}
                width={t.w * 0.34}
                height="10"
                rx="1.5"
                fill={(r + idx) % 3 === 0 ? '#E8B882' : 'rgba(255,244,224,0.22)'}
                opacity={(r + idx) % 3 === 0 ? 0.85 : 0.55}
              />
              <rect
                x={t.x + t.w * 0.54}
                y={t.y + 22 + r * 26}
                width={t.w * 0.34}
                height="10"
                rx="1.5"
                fill={(r + idx) % 2 === 0 ? '#F2CFA4' : 'rgba(255,244,224,0.16)'}
                opacity={(r + idx) % 2 === 0 ? 0.72 : 0.45}
              />
            </g>
          ))}
        </g>
      ))}

      {/* Landscaped Greens & 72-ft Boulevard */}
      <path d="M0,640 L1440,620 L1440,900 L0,900 Z" fill="url(#boulevard)" />
      <path
        d="M520,900 L830,635 L930,635 L1060,900 Z"
        fill="rgba(194,142,92,0.12)"
        stroke="rgba(223,175,126,0.28)"
      />
      {/* Stylized Trees along the boulevard */}
      {[560, 650, 725, 960, 1045, 1140].map((cx, i) => (
        <g key={i} opacity="0.82">
          <circle cx={cx} cy={650 + (i % 2) * 18} r={26 + (i % 3) * 6} fill="#1E3F30" />
          <circle cx={cx - 10} cy={642 + (i % 2) * 18} r={16} fill="#2A5440" />
        </g>
      ))}
    </svg>
  );
}

export function EcoGreensVisual() {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <linearGradient id="parkSky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B352A" />
          <stop offset="100%" stopColor="#2B4D3E" />
        </linearGradient>
        <linearGradient id="poolWater" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B7A75" />
          <stop offset="50%" stopColor="#5CA49D" />
          <stop offset="100%" stopColor="#2F6662" />
        </linearGradient>
      </defs>
      <rect width="640" height="460" fill="url(#parkSky)" />
      <circle cx="510" cy="95" r="56" fill="#E8B882" opacity="0.28" />
      <circle cx="510" cy="95" r="34" fill="#F2CFA4" opacity="0.5" />

      {/* Clubhouse Pavilion */}
      <rect x="70" y="150" width="260" height="120" rx="8" fill="#14261E" stroke="#C28E5C" strokeWidth="1.5" />
      <rect x="55" y="140" width="290" height="16" rx="4" fill="#C28E5C" />
      <rect x="95" y="172" width="90" height="75" rx="3" fill="#E8B882" opacity="0.28" />
      <rect x="205" y="172" width="100" height="75" rx="3" fill="#E8B882" opacity="0.2" />

      {/* Infinity Pool */}
      <path d="M50,295 L590,295 L615,380 L25,380 Z" fill="url(#poolWater)" opacity="0.92" />
      <line x1="90" y1="322" x2="260" y2="322" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      <line x1="340" y1="348" x2="520" y2="348" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />

      {/* Lush Botanical Lawn */}
      <path d="M0,380 L640,380 L640,460 L0,460 Z" fill="#13251D" />
      {[420, 480, 545].map((x, idx) => (
        <g key={idx}>
          <circle cx={x} cy={235 + idx * 10} r={34} fill="#254C3A" />
          <circle cx={x - 14} cy={225 + idx * 10} r={20} fill="#31614B" />
        </g>
      ))}
    </svg>
  );
}

export function FloorPlanBlueprint({ configId }) {
  const is3BHK = configId === '3bhk';
  const is25BHK = configId === '2.5bhk';

  return (
    <div
      style={{
        background: '#11221B',
        borderRadius: '18px',
        padding: '1.5rem',
        color: '#E6ECE8',
        border: '1px solid rgba(194,142,92,0.28)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
          fontSize: '0.74rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#DFAF7E',
        }}
      >
        <span>Architectural CAD Concept</span>
        <span>{is3BHK ? '3 BHK Grand' : is25BHK ? '2.5 BHK Luxe' : '2 BHK Smart'}</span>
      </div>

      <svg viewBox="0 0 420 300" style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="300" fill="url(#grid)" rx="8" />

        {/* Outer Apartment Wall */}
        <rect x="26" y="24" width="368" height="248" fill="rgba(255,255,255,0.03)" stroke="#DFAF7E" strokeWidth="2.5" />

        {/* Living & Dining */}
        <rect x="26" y="24" width="190" height="145" fill="rgba(194,142,92,0.08)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="121" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          LIVING & DINING
        </text>
        <text x="121" y="109" textAnchor="middle" fill="#DFAF7E" fontSize="9.5">
          {is3BHK ? "12'0\" × 20'0\"" : is25BHK ? "11'0\" × 18'6\"" : "10'6\" × 16'0\""}
        </text>

        {/* Sit-out Balcony */}
        <rect x="26" y="169" width="110" height="34" fill="rgba(92,164,157,0.14)" stroke="#5CA49D" strokeWidth="1.2" strokeDasharray="4 2" />
        <text x="81" y="190" textAnchor="middle" fill="#8ED3CC" fontSize="8.5">
          SIT-OUT DECK
        </text>

        {/* Kitchen */}
        <rect x="26" y="203" width="110" height="69" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="81" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
          KITCHEN
        </text>
        <text x="81" y="251" textAnchor="middle" fill="#DFAF7E" fontSize="8.5">
          + Dry Balcony
        </text>

        {/* Master Bedroom */}
        <rect x="216" y="24" width="178" height="118" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="305" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          MASTER SUITE
        </text>
        <text x="305" y="94" textAnchor="middle" fill="#DFAF7E" fontSize="9">
          {is3BHK ? "11'6\" × 13'6\"" : "10'6\" × 12'0\""}
        </text>

        {/* Bedroom 2 */}
        <rect x="216" y="142" width="178" height="130" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="305" y="202" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          BEDROOM 2
        </text>
        <text x="305" y="218" textAnchor="middle" fill="#DFAF7E" fontSize="9">
          {is3BHK ? "10'6\" × 12'0\"" : "10'0\" × 11'0\""}
        </text>

        {/* Extra Room for 2.5 or 3 BHK */}
        {(is25BHK || is3BHK) && (
          <g>
            <rect
              x="136"
              y="169"
              width="80"
              height="103"
              fill="rgba(194,142,92,0.16)"
              stroke="#DFAF7E"
              strokeWidth="1.5"
            />
            <text x="176" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600">
              {is3BHK ? 'SUITE 3' : 'FLEX STUDY'}
            </text>
            <text x="176" y="232" textAnchor="middle" fill="#DFAF7E" fontSize="8.5">
              {is3BHK ? "10'6\" × 12'0\"" : "8'0\" × 9'0\""}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
