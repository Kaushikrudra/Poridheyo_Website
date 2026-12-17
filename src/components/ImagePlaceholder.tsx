import React, { useState } from 'react';
import type { ProductCategory } from '../data/products';
import { CornerFloral } from './HeritageOrnaments';
import './ImagePlaceholder.css';

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  category: ProductCategory;
  label?: string;
  subLabel?: string;
  aspect?: 'portrait' | 'detail' | 'arch';
  className?: string;
}

/**
 * Drop-in photo slot for Poridheyo garments.
 * Renders the real photo as soon as `src` is populated in `src/data/products.ts`,
 * otherwise shows an editorial ivory-and-gold line-art garment frame (never Unsplash or neon gradients).
 */
export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  src,
  alt,
  category,
  label,
  subLabel,
  aspect = 'portrait',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`image-slot image-slot--${aspect} ${className}`}>
        <img
          src={src}
          alt={alt}
          className="image-slot__img"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`image-slot image-slot--${aspect} image-slot--empty ${className}`}
      role="img"
      aria-label={`${alt} — Photo placeholder`}
    >
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="image-slot__inner">
        {category === 'kurta-pyjama' ? (
          <svg
            viewBox="0 0 120 140"
            className="image-slot__silhouette"
            fill="none"
            aria-hidden="true"
          >
            {/* Kurta silhouette line-art */}
            <path
              d="M44 18C49 24 71 24 76 18L94 28L104 68L88 73L82 48V116H38V48L32 73L16 68L26 28L44 18Z"
              stroke="#5E1A1A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M60 23V58" stroke="#D4A24C" strokeWidth="1.5" />
            <circle cx="60" cy="33" r="1.6" fill="#D4A24C" />
            <circle cx="60" cy="42" r="1.6" fill="#D4A24C" />
            <circle cx="60" cy="51" r="1.6" fill="#D4A24C" />
            <path d="M38 112H82" stroke="#D4A24C" strokeWidth="1.2" strokeDasharray="3 2" />
            {/* Pyjama hint */}
            <path
              d="M42 116V132M57 116V132M63 116V132M78 116V132"
              stroke="#9C2B2B"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 120 140"
            className="image-slot__silhouette"
            fill="none"
            aria-hidden="true"
          >
            {/* Formal/Heritage Shirt silhouette line-art */}
            <path
              d="M43 22L60 32L77 22L96 32L106 72L90 77L84 52V120H36V52L30 77L14 72L24 32L43 22Z"
              stroke="#5E1A1A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Collar */}
            <path
              d="M43 22L52 38L60 32L68 38L77 22"
              stroke="#D4A24C"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M60 32V120" stroke="#D4A24C" strokeWidth="1.2" />
            {/* Pocket */}
            <rect
              x="67"
              y="56"
              width="12"
              height="14"
              rx="1.5"
              stroke="#9C2B2B"
              strokeWidth="1.2"
            />
          </svg>
        )}

        <span className="image-slot__badge">IMAGE PLACEHOLDER</span>
        {label && <span className="image-slot__title">{label}</span>}
        {subLabel && <span className="image-slot__sub">{subLabel}</span>}
      </div>
    </div>
  );
};
