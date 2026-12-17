import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlistCount } = useStore();
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const isKurtaActive =
    location.pathname === '/shop' && location.search.includes('category=kurta-pyjama');
  const isShirtsActive =
    location.pathname === '/shop' && location.search.includes('category=shirts');

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span className="font-bengali">পরিদেয়</span> • Kolkata &bull; Men&apos;s Wear &mdash;{' '}
        <span className="font-bengali">নতুন সংগ্রহ</span> (Festive &amp; Formal Edit)
      </div>

      <nav className="navbar container" aria-label="Main Navigation">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <BrandLogo size="sm" />
        </Link>

        <ul className="navbar__links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Home
            </NavLink>
          </li>
          <li>
            <Link
              to="/shop?category=kurta-pyjama"
              className={isKurtaActive ? 'is-active' : ''}
            >
              Kurta Pyjama
            </Link>
          </li>
          <li>
            <Link to="/shop?category=shirts" className={isShirtsActive ? 'is-active' : ''}>
              Shirts
            </Link>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Contact
            </NavLink>
          </li>
        </ul>

        <div className="navbar__actions">
          <Link
            to="/wishlist"
            className="navbar__icon-btn"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" width="23" height="23" fill="none">
              <path
                d="M12 21s-7.2-4.6-9.4-8.8C.9 8.9 2.7 5.2 6.2 4.6c2-.3 4 .6 5.8 2.4 1.8-1.8 3.8-2.7 5.8-2.4 3.5.6 5.3 4.3 3.6 7.6C19.2 16.4 12 21 12 21z"
                stroke="currentColor"
                strokeWidth="1.75"
              />
            </svg>
            {wishlistCount > 0 && <span className="navbar__badge">{wishlistCount}</span>}
          </Link>

          <Link
            to="/cart"
            className="navbar__icon-btn"
            aria-label={`Shopping bag (${cartCount} items)`}
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" width="23" height="23" fill="none">
              <path
                d="M6 7h12l1.2 13H4.8L6 7z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path
                d="M9 7V6a3 3 0 0 1 6 0v1"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span className="navbar__badge">{cartCount}</span>
          </Link>

          <button
            type="button"
            className="navbar__menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="navbar__mobile-drawer">
          <div className="container navbar__mobile-list">
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/shop" onClick={closeMenu}>
              All Collections
            </Link>
            <Link to="/shop?category=kurta-pyjama" onClick={closeMenu}>
              Kurta Pyjama
            </Link>
            <Link to="/shop?category=shirts" onClick={closeMenu}>
              Shirts
            </Link>
            <Link to="/wishlist" onClick={closeMenu}>
              Wishlist ({wishlistCount})
            </Link>
            <Link to="/about" onClick={closeMenu}>
              About Poridheyo
            </Link>
            <Link to="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
