"use client";
import React, { useEffect, useState } from 'react';

const LINKS = [
  { href: '#home', label: 'HOME' },
  { href: '#about', label: 'ABOUT US' },
  { href: '#services', label: 'SERVICES' },
  { href: '#contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile panel with Escape, and lock body scroll while it is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('nav-menu-open');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('nav-menu-open');
    };
  }, [menuOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#home" className="logo" aria-label="First Packaging Home">
        <img src="/logo.svg" alt="First Packaging" className="logo-img" />
      </a>

      <ul className="nav-links">
        {LINKS.map(link => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="nav-quote"
        style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px', letterSpacing: '0.05em' }}
      >
        GET A QUOTE →
      </a>

      <button
        type="button"
        className={`nav-toggle ${menuOpen ? 'open' : ''}`}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen(v => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          {LINKS.map(link => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="mobile-menu-cta" onClick={() => setMenuOpen(false)}>
            GET A QUOTE →
          </a>
        </div>
      )}
    </nav>
  );
}
