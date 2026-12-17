import React from 'react';
import './Tagline.css';

export const TAGLINE_EN = 'Every Thread Tells a Kolkata Story';
export const TAGLINE_BN = 'প্রতিটি সুতোয় কলকাতার গল্প';

export interface TaglineProps {
  /** 'light' = gold & cream text for dark/maroon backgrounds; 'dark' = dark maroon text for cream backgrounds */
  tone?: 'light' | 'dark';
  size?: 'compact' | 'md' | 'hero';
  showOrnaments?: boolean;
  className?: string;
}

const GoldOrnament: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 36 14"
    width="28"
    height="11"
    fill="none"
    aria-hidden="true"
    className="tagline__ornament"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
  >
    <path d="M1 7H22" stroke="#D4A24C" strokeWidth="1.2" strokeLinecap="round" />
    <path
      d="M22 7C25 3.5 28.5 3.5 31.5 7C28.5 10.5 25 10.5 22 7Z"
      stroke="#D4A24C"
      strokeWidth="1.15"
      fill="#D4A24C"
      fillOpacity="0.28"
    />
    <circle cx="34" cy="7" r="1.4" fill="#E6BF73" />
  </svg>
);

export const Tagline: React.FC<TaglineProps> = ({
  tone = 'dark',
  size = 'md',
  showOrnaments = false,
  className = '',
}) => {
  return (
    <div
      className={`tagline tagline--${tone} tagline--${size} ${className}`.trim()}
    >
      <div className="tagline__en-row">
        {showOrnaments && <GoldOrnament />}
        <span className="tagline__en">&ldquo;{TAGLINE_EN}&rdquo;</span>
        {showOrnaments && <GoldOrnament flip />}
      </div>
      <span className="tagline__bn font-bengali">{TAGLINE_BN}</span>
    </div>
  );
};
