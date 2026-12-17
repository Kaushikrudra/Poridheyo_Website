import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
}

export const FadeInSection: React.FC<FadeInSectionProps> = ({ children, className = '' }) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
