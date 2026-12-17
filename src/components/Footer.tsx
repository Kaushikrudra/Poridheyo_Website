import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { KolkataSkyline } from './HeritageOrnaments';
import { Tagline } from './Tagline';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__skyline">
        <KolkataSkyline tone="light" opacity={0.22} />
      </div>

      <div className="container site-footer__grid">
        <div className="site-footer__brand-col">
          <BrandLogo size="md" tone="light" showQuote={false} />
          <Tagline tone="light" size="md" className="tagline--left-desktop" />
          <p className="site-footer__desc">
            Crafted for the men of Kolkata — blending Bengal&apos;s festive weaves with sharp
            everyday tailoring.
          </p>
          <p className="site-footer__bengali font-bengali">
            বাঙালিয়ানা ও আভিজাত্যের মেলবন্ধন — পরিদেয়।
          </p>
        </div>

        <div>
          <h4 className="site-footer__heading">Collections</h4>
          <ul className="site-footer__list">
            <li>
              <Link to="/shop">All Men&apos;s Wear</Link>
            </li>
            <li>
              <Link to="/shop?category=kurta-pyjama">Kurta Pyjama</Link>
            </li>
            <li>
              <Link to="/shop?category=shirts">Heritage &amp; Formal Shirts</Link>
            </li>
            <li>
              <Link to="/wishlist">Saved Wishlist</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="site-footer__heading">Poridheyo House</h4>
          <ul className="site-footer__list">
            <li>
              <Link to="/about">Our Kolkata Story</Link>
            </li>
            <li>
              <Link to="/contact">Visit &amp; Contact</Link>
            </li>
            <li>
              <Link to="/cart">Your Shopping Bag</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="site-footer__heading">Kolkata Atelier</h4>
          <ul className="site-footer__contact">
            <li>20/A/1 SITALA MATA LANE, Kolkata &ndash; 700090, West Bengal, India</li>
            <li>
              Phone: <a href="tel:+918697807405">+91 86978 07405</a> (086978 07405)
            </li>
            <li>
              Email: <a href="mailto:keyamunshi3@gmail.com">keyamunshi3@gmail.com</a>
            </li>
            <li>Hours: Tue &ndash; Sun, 11:00 AM &ndash; 8:30 PM</li>
          </ul>

          <div className="site-footer__socials" aria-label="Social Links">
            <a href="#instagram-demo" onClick={(e) => e.preventDefault()} aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="#facebook-demo" onClick={(e) => e.preventDefault()} aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M14.5 8H17V4.5h-2.5C11.9 4.5 10.5 6 10.5 8.6V11H8v3.5h2.5V20h3.6v-5.5h2.7l.5-3.5h-3.2V8.9c0-.6.3-.9.9-.9z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="https://wa.me/918697807405"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <span>&copy; {new Date().getFullYear()} Poridheyo (পরিদেয়). Frontend Demo Storefront.</span>
          <span>Howrah Bridge &bull; Heritage Tram &bull; Victoria Memorial</span>
        </div>
      </div>
    </footer>
  );
};
