import React, { useId } from 'react';

interface DividerProps {
  className?: string;
  tone?: 'maroon' | 'gold';
}

/**
 * Bengali Alpona / terracotta-inspired horizontal ornamental divider.
 */
export const AlponaDivider: React.FC<DividerProps> = ({ className = '', tone = 'maroon' }) => {
  const stroke = tone === 'gold' ? '#E6BF73' : '#9C2B2B';
  const accent = '#D4A24C';

  return (
    <div
      className={`alpona-divider ${className}`}
      aria-hidden="true"
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBlock: '0.5rem',
      }}
    >
      <svg
        viewBox="0 0 420 40"
        width="320"
        height="32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ maxWidth: '86%', height: 'auto' }}
      >
        {/* Left & right extending lines with Alpona dots */}
        <path d="M10 20H145" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M275 20H410" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="28" cy="20" r="2" fill={stroke} />
        <circle cx="64" cy="20" r="2.2" fill={accent} />
        <circle cx="102" cy="20" r="2" fill={stroke} />
        <circle cx="318" cy="20" r="2" fill={stroke} />
        <circle cx="356" cy="20" r="2.2" fill={accent} />
        <circle cx="392" cy="20" r="2" fill={stroke} />

        {/* Central Lotus / Alpona Mandala Motif */}
        <path
          d="M210 5C214 11 217 15 217 20C217 25 214 29 210 35C206 29 203 25 203 20C203 15 206 11 210 5Z"
          stroke={stroke}
          strokeWidth="1.5"
          fill={accent}
          fillOpacity="0.24"
        />
        <path
          d="M192 20C198 14 204 14 210 20C204 26 198 26 192 20Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={accent}
          fillOpacity="0.18"
        />
        <path
          d="M228 20C222 14 216 14 210 20C216 26 222 26 228 20Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={accent}
          fillOpacity="0.18"
        />
        <path
          d="M170 20C178 13 184 15 190 20C184 25 178 27 170 20Z"
          stroke={accent}
          strokeWidth="1.2"
        />
        <path
          d="M250 20C242 13 236 15 230 20C236 25 242 27 250 20Z"
          stroke={accent}
          strokeWidth="1.2"
        />
        <circle cx="210" cy="20" r="2.6" fill={stroke} />
        <circle cx="156" cy="20" r="2.4" fill={accent} />
        <circle cx="264" cy="20" r="2.4" fill={accent} />
      </svg>
    </div>
  );
};

interface CornerFloralProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
}

/**
 * Small corner floral filigree SVG ornament for heritage cards & hero frames.
 */
export const CornerFloral: React.FC<CornerFloralProps> = ({
  position,
  color = '#D4A24C',
}) => {
  const transforms: Record<CornerFloralProps['position'], string> = {
    'top-left': 'rotate(0deg)',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const posStyles: Record<CornerFloralProps['position'], React.CSSProperties> = {
    'top-left': { top: 8, left: 8 },
    'top-right': { top: 8, right: 8 },
    'bottom-left': { bottom: 8, left: 8 },
    'bottom-right': { bottom: 8, right: 8 },
  };

  return (
    <svg
      viewBox="0 0 48 48"
      width="32"
      height="32"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        transform: transforms[position],
        opacity: 0.72,
        ...posStyles[position],
      }}
    >
      <path d="M4 34V8C4 5.8 5.8 4 8 4H34" stroke={color} strokeWidth="1.5" />
      <path
        d="M8 22C8 14 14 8 22 8"
        stroke={color}
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
      <path
        d="M10 10C14 10 17 13 17 17C13 17 10 14 10 10Z"
        fill={color}
        fillOpacity="0.35"
        stroke={color}
        strokeWidth="1.1"
      />
      <circle cx="8" cy="38" r="1.8" fill={color} />
      <circle cx="38" cy="8" r="1.8" fill={color} />
    </svg>
  );
};

interface KolkataSkylineProps {
  tone?: 'dark' | 'light';
  opacity?: number;
}

/**
 * Subtle line-art illustration featuring Howrah Bridge, Heritage Kolkata Tram,
 * and Victoria Memorial.
 */
export const KolkataSkyline: React.FC<KolkataSkylineProps> = ({
  tone = 'light',
  opacity = 0.2,
}) => {
  const stroke = tone === 'light' ? '#E6BF73' : '#5E1A1A';

  return (
    <svg
      viewBox="0 0 960 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        width: '100%',
        maxWidth: '960px',
        height: 'auto',
        display: 'block',
        marginInline: 'auto',
        opacity,
      }}
    >
      {/* Baseline Ground & Hooghly Ripple */}
      <path d="M20 132H940" stroke={stroke} strokeWidth="1.4" />
      <path
        d="M40 140C90 136 140 144 190 140C240 136 290 144 340 140"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* 1. Howrah Bridge (Left) */}
      <g stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Left & Right Main Towers */}
        <path d="M105 132V42L122 30L139 42V132" />
        <path d="M275 132V42L292 30L309 42V132" />
        {/* Tower Cross Bracing */}
        <path d="M105 64H139M105 94H139M105 64L139 94M139 64L105 94" />
        <path d="M275 64H309M275 94H309M275 64L309 94M309 64L275 94" />
        {/* Cantilever Span & Truss */}
        <path d="M45 112L105 42M369 112L309 42" />
        <path d="M139 42L185 74H229L275 42" />
        <path d="M45 112H369" strokeWidth="1.7" />
        <path d="M139 112L162 58L185 112L207 74L229 112L252 58L275 112" />
        <path d="M68 112L86 64L105 112" />
        <path d="M309 112L328 64L346 112" />
      </g>

      {/* 2. Heritage Kolkata Tram (Center) */}
      <g stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Overhead wire & pantograph */}
        <path d="M395 44H565" strokeDasharray="6 4" strokeWidth="1" />
        <path d="M465 72L480 44L495 72" />
        <path d="M472 44H488" />
        {/* Tram Body */}
        <rect x="422" y="72" width="116" height="48" rx="8" />
        <path d="M422 96H538" />
        {/* Windows */}
        <rect x="434" y="79" width="18" height="12" rx="2" />
        <rect x="459" y="79" width="18" height="12" rx="2" />
        <rect x="484" y="79" width="18" height="12" rx="2" />
        <rect x="509" y="79" width="18" height="12" rx="2" />
        {/* Wheels */}
        <circle cx="448" cy="126" r="6" />
        <circle cx="470" cy="126" r="6" />
        <circle cx="492" cy="126" r="6" />
        <circle cx="514" cy="126" r="6" />
      </g>

      {/* 3. Victoria Memorial (Right) */}
      <g stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Base Platform & Wings */}
        <path d="M615 132V112H895V132" />
        <path d="M635 112V90H705V112" />
        <path d="M805 112V90H875V112" />
        {/* Corner Chhatris / Domes */}
        <path d="M645 90C645 78 665 78 665 90" />
        <path d="M655 78V72" />
        <path d="M845 90C845 78 865 78 865 90" />
        <path d="M855 78V72" />
        {/* Central Portico & Columns */}
        <path d="M705 112V76H805V112" />
        <path d="M726 112V88M742 112V88M768 112V88M784 112V88" />
        <path d="M748 112V92C748 86 762 86 762 92V112" />
        {/* Drum & Grand Central Dome */}
        <path d="M725 76V62H785V76" />
        <path d="M723 62C723 32 787 32 787 62" />
        <path d="M755 32V16" />
        <circle cx="755" cy="14" r="2.2" />
      </g>
    </svg>
  );
};

/**
 * Hand-drawn white line-art texture for the Hero riverfront stage featuring
 * a full-width edge-to-edge Howrah Bridge and the iconic Kolkata Ambassador Taxi.
 */
export const HeroKolkataBackdrop: React.FC = () => {
  const white = '#FFFFFF';

  return (
    <svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="hero__backdrop-svg"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <pattern
          id="hero-sketch-hatch"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="14"
            stroke={white}
            strokeWidth="0.65"
            strokeOpacity="0.2"
          />
        </pattern>
      </defs>

      {/* Subtle sketched hatching texture wash */}
      <rect x="-80" y="0" width="1600" height="300" fill="url(#hero-sketch-hatch)" opacity="0.38" />

      {/* Full-Width Riverbank & Hooghly Ripples */}
      <g stroke={white} strokeLinecap="round" opacity="0.8">
        <path d="M-80 264H1520" strokeWidth="1.35" />
        <path
          d="M-80 278H1520"
          strokeWidth="1"
          strokeDasharray="10 8"
          className="hero__river-ripple"
        />
        <path
          d="M15 290C85 285 155 295 225 290C295 285 365 295 435 290"
          strokeWidth="1.2"
          className="hero__river-ripple"
        />
        <path
          d="M520 291C595 286 670 296 745 291C820 286 895 296 970 291"
          strokeWidth="1.15"
          className="hero__river-ripple hero__river-ripple--delayed"
        />
        <path
          d="M1035 290C1110 285 1185 295 1260 290C1335 285 1410 295 1485 290"
          strokeWidth="1.2"
          className="hero__river-ripple"
        />
      </g>

      {/* Howrah Bridge — Full Edge-to-Edge Cantilever Drawing (Full Upper Structure Visible) */}
      <g
        stroke={white}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hero__bridge-drawing"
      >
        {/* Left & Right Main Towers (Peaks at y=16) */}
        <path d="M394 264V42L420 16L446 42V264" strokeWidth="2.2" />
        <path d="M994 264V42L1020 16L1046 42V264" strokeWidth="2.2" />

        {/* Inner Double-Line Sketch Detail on Towers */}
        <path d="M403 264V50M437 264V50" strokeWidth="0.95" opacity="0.75" />
        <path d="M1003 264V50M1037 264V50" strokeWidth="0.95" opacity="0.75" />

        {/* Tower Cross-Bracing */}
        <path
          d="M394 72H446M394 114H446M394 156H446M394 72L446 114M446 72L394 114M394 114L446 156M446 114L394 156"
          strokeWidth="1.35"
        />
        <path
          d="M994 72H1046M994 114H1046M994 156H1046M994 72L1046 114M1046 72L994 114M994 114L1046 156M1046 114L994 156"
          strokeWidth="1.35"
        />

        {/* Sweeping Top Chords — Left Anchor, Central Suspended Span, Right Anchor */}
        <path d="M-80 176L95 142L394 42" strokeWidth="2" />
        <path d="M-80 185L95 151L394 52" strokeWidth="0.95" opacity="0.75" />

        <path d="M1046 42L1345 142L1520 176" strokeWidth="2" />
        <path d="M1046 52L1345 151L1520 185" strokeWidth="0.95" opacity="0.75" />

        <path d="M446 42L565 94H875L994 42" strokeWidth="2.1" />
        <path d="M446 52L565 103H875L994 52" strokeWidth="0.95" opacity="0.75" />

        {/* Full Edge-to-Edge Bridge Deck */}
        <path d="M-80 186H1520" strokeWidth="2.3" />
        <path d="M-80 195H1520" strokeWidth="1.1" opacity="0.82" />

        {/* Left Approach & Anchor Span Trusses (x = -80 to 394) */}
        <path
          d="M-60 186L15 152L90 186L165 118L240 186L318 68L394 186"
          strokeWidth="1.3"
        />
        <path
          d="M15 152V186M90 142V186M165 118V186M240 94V186M318 68V186"
          strokeWidth="0.95"
          opacity="0.78"
        />

        {/* Right Approach & Anchor Span Trusses (x = 1046 to 1520) */}
        <path
          d="M1046 186L1122 68L1200 186L1275 118L1350 186L1425 152L1500 186"
          strokeWidth="1.3"
        />
        <path
          d="M1122 68V186M1200 94V186M1275 118V186M1350 142V186M1425 152V186"
          strokeWidth="0.95"
          opacity="0.78"
        />

        {/* Central Span Truss Diagonals & Vertical Hangers (x = 446 to 994) */}
        <path
          d="M446 186L496 66L546 186L596 94L646 186L696 94L746 186L796 94L846 186L896 94L946 186L994 66"
          strokeWidth="1.35"
        />
        <path
          d="M496 66V186M546 86V186M596 94V186M646 94V186M696 94V186M746 94V186M796 94V186M846 94V186M896 94V186M946 86V186"
          strokeWidth="0.95"
          opacity="0.78"
        />

        {/* Bridge Piers */}
        <path d="M382 264V195H458V264" strokeWidth="1.5" />
        <path d="M982 264V195H1058V264" strokeWidth="1.5" />
      </g>

      {/* Iconic Kolkata Ambassador Taxi — Hand-Drawn Animated White Silhouette */}
      <g transform="translate(0, 170)">
        <g
          className="hero__taxi-drive"
          stroke={white}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Subtle Road Shadow Hatching */}
          <path d="M12 104H268" stroke={white} strokeWidth="1.5" />
          <path d="M36 111H244" stroke={white} strokeWidth="0.9" strokeDasharray="6 5" opacity="0.8" />

          <g className="hero__taxi-body">
            {/* Classic TAXI Roof Sign */}
            <rect
              x="116"
              y="4"
              width="44"
              height="14"
              rx="4"
              strokeWidth="1.6"
              fill={white}
              fillOpacity="0.16"
            />
            <path d="M124 11H152" stroke={white} strokeWidth="1.4" strokeDasharray="3 3" />

            {/* Rounded Ambassador Roof & Greenhouse */}
            <path
              d="M52 44C62 22 84 18 112 18H166C194 18 212 24 224 44"
              strokeWidth="2.1"
            />
            {/* Front & Rear Windshields + Side Windows */}
            <path d="M62 44C72 28 88 24 110 24H134V44H62Z" strokeWidth="1.3" />
            <path d="M142 24H168C190 24 204 28 214 44H142V24Z" strokeWidth="1.3" />

            {/* Curved Bonnet, Trunk & Heritage Fenders */}
            <path
              d="M14 78V62C14 50 26 44 48 44H226C248 44 264 51 264 66V78C264 84 258 88 250 88H232C232 72 220 62 204 62C188 62 176 72 176 88H102C102 72 90 62 74 62C58 62 46 72 46 88H26C18 88 14 84 14 78Z"
              strokeWidth="2.2"
              fill={white}
              fillOpacity="0.1"
            />

            {/* Classic Side Body Trim & Checkered Taxi Band */}
            <path d="M104 63H174" stroke={white} strokeWidth="1.5" />
            <path d="M106 69H172" stroke={white} strokeWidth="1.9" strokeDasharray="5 4" />

            {/* Door Lines & Handles */}
            <path d="M138 44V86" strokeWidth="1.2" />
            <path d="M122 54H130M152 54H160" strokeWidth="1.45" />

            {/* Iconic Round Headlamp & Beam + Chrome Bumpers */}
            <circle cx="24" cy="60" r="6" stroke={white} strokeWidth="1.6" />
            <path
              d="M14 58L-28 48M14 62L-28 72"
              stroke={white}
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.6"
            />
            <path d="M6 76H22M256 76H270" strokeWidth="2.1" />
          </g>

          {/* Wheels & Animated Spokes */}
          <g className="hero__taxi-wheel">
            <circle cx="74" cy="86" r="18" strokeWidth="2.2" />
            <circle cx="74" cy="86" r="9" stroke={white} strokeWidth="1.35" />
            <path d="M65 86H83M74 77V95" stroke={white} strokeWidth="1.15" />
            <circle cx="74" cy="86" r="2.6" fill={white} />
          </g>

          <g className="hero__taxi-wheel">
            <circle cx="204" cy="86" r="18" strokeWidth="2.2" />
            <circle cx="204" cy="86" r="9" stroke={white} strokeWidth="1.35" />
            <path d="M195 86H213M204 77V95" stroke={white} strokeWidth="1.15" />
            <circle cx="204" cy="86" r="2.6" fill={white} />
          </g>
        </g>
      </g>
    </svg>
  );
};

/**
 * Maa Durga stylized face emblem framed inside a maroon-and-gold heritage box.
 */
export const DurgaFaceEmblem: React.FC<{ size?: number }> = ({ size = 54 }) => {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="44%" r="58%">
          <stop offset="0%" stopColor="#B85D32" />
          <stop offset="55%" stopColor="#7C2222" />
          <stop offset="100%" stopColor="#481212" />
        </radialGradient>
      </defs>

      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill={`url(#${gradId})`}
        stroke="#D4A24C"
        strokeWidth="2.5"
      />

      {/* Mukut / Crown Crest */}
      <path
        d="M21 17C23 11 27 8.5 32 7C37 8.5 41 11 43 17"
        stroke="#E6BF73"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 15.5L32 9.5L38 15.5"
        fill="#D4A24C"
        fillOpacity="0.35"
        stroke="#E6BF73"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="6.8" r="1.6" fill="#E6BF73" />

      {/* Maa Durga Face Silhouette */}
      <path
        d="M17.5 24C17.5 16 46.5 16 46.5 24C46.5 37 41.2 49 32 53C22.8 49 17.5 37 17.5 24Z"
        fill="#FDF7EC"
        stroke="#D4A24C"
        strokeWidth="1.4"
      />

      {/* Third Eye (Trinetra) & Sindoor Bindi */}
      <path
        d="M32 19C33.4 20.8 33.4 22.8 32 24.4C30.6 22.8 30.6 20.8 32 19Z"
        fill="#5E1A1A"
      />
      <circle cx="32" cy="26.2" r="2.2" fill="#9C2B2B" />

      {/* Arched Eyebrows */}
      <path
        d="M20.5 29.6Q25.2 26 29.8 29"
        stroke="#3A1F14"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M34.2 29Q38.8 26 43.5 29.6"
        stroke="#3A1F14"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      {/* Two Elongated Lotus Eyes */}
      <path
        d="M20.6 33.2Q25.2 29.4 29.6 33.2Q25.2 36.2 20.6 33.2Z"
        fill="#FFFFFF"
        stroke="#3A1F14"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="25.2" cy="33.1" r="1.9" fill="#3A1F14" />

      <path
        d="M34.4 33.2Q38.8 29.4 43.4 33.2Q38.8 36.2 34.4 33.2Z"
        fill="#FFFFFF"
        stroke="#3A1F14"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="38.8" cy="33.1" r="1.9" fill="#3A1F14" />

      {/* Delicate Nose & Gold Nath */}
      <path
        d="M32 33.2L31 39.8Q32 41 33.5 39.8"
        stroke="#664332"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="35.8" cy="39.8" r="2.2" stroke="#D4A24C" strokeWidth="1.3" />

      {/* Serene Sindoor Lips */}
      <path
        d="M27.6 44.5Q30 43 32 44.1Q34 43 36.4 44.5Q32 47.4 27.6 44.5Z"
        fill="#9C2B2B"
      />

      {/* Gold Ear Ornaments */}
      <circle cx="16.2" cy="36" r="1.8" fill="#D4A24C" />
      <circle cx="47.8" cy="36" r="1.8" fill="#D4A24C" />
    </svg>
  );
};
