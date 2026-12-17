import React, { useState } from 'react';
import { DurgaFaceEmblem } from './HeritageOrnaments';
import { Tagline } from './Tagline';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  showQuote?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Renders the workspace `logo.png` as-is when present.
 * Falls back gracefully to an inline heritage emblem if `logo.png` is not yet placed.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = true,
  showQuote = true,
  tone = 'dark',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const dims = size === 'sm' ? 54 : size === 'lg' ? 88 : 64;
  const titleColor = tone === 'light' ? 'var(--color-cream-light)' : 'var(--color-maroon)';
  const subColor = tone === 'light' ? 'var(--color-gold-bright)' : 'var(--color-brown-muted)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? '0.72rem' : '0.9rem',
      }}
    >
      {!imgFailed ? (
        <img
          src="/logo.png"
          alt="Poridheyo logo"
          onError={() => setImgFailed(true)}
          style={{
            width: dims,
            height: dims,
            objectFit: 'contain',
            borderRadius: '10px',
            flexShrink: 0,
          }}
        />
      ) : (
        <DurgaFaceEmblem size={dims} />
      )}

      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.45rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: size === 'sm' ? '1.52rem' : size === 'lg' ? '2.05rem' : '1.68rem',
              color: titleColor,
              letterSpacing: '0.02em',
            }}
          >
            Poridheyo
          </span>
          <span
            className="font-bengali"
            style={{
              fontSize: size === 'sm' ? '1rem' : size === 'lg' ? '1.2rem' : '1.08rem',
              fontWeight: 600,
              color: tone === 'light' ? 'var(--color-gold-bright)' : 'var(--color-sindoor)',
            }}
          >
            পরিদেয়
          </span>
        </span>

        {showTagline && (
          <>
            <span
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: subColor,
                marginTop: '0.12rem',
              }}
            >
              Kolkata • Men&apos;s Wear
            </span>
            {showQuote && (
              <Tagline
                tone={tone}
                size={size === 'sm' ? 'compact' : 'md'}
                className="tagline--left-desktop"
              />
            )}
          </>
        )}
      </span>
    </span>
  );
};
