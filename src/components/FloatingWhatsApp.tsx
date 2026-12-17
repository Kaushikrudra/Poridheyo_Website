import React from 'react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import './FloatingWhatsApp.css';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      className="floating-wa"
      aria-label="Chat with Poridheyo on WhatsApp"
    >
      <span className="floating-wa__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
          <path
            d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.5.9 1.3 1.7 2.2 2.2l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.7-.6.4-1.5.5-2.6.1-1.9-.7-3.8-2.6-4.5-4.5-.4-1.1-.3-2 .1-2.4z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="floating-wa__label">WhatsApp</span>
    </a>
  );
};
