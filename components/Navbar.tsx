"use client";
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import data from '@/data.json';

const { nav, site } = data;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the panel with Escape and freeze the page behind it while open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('overflow-hidden');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('overflow-hidden');
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed left-0 top-0 z-[200] flex h-[72px] w-full items-center justify-between border-b border-mist bg-white px-12 transition-shadow duration-300 ease max-md:h-16 max-md:px-6 ${scrolled ? 'shadow-[0_2px_16px_rgba(0,0,0,0.06)]' : ''
        }`}
    >
      <a href="#home" aria-label={`${site.name} Home`} className="inline-flex items-center leading-none">
        <img src={site.logo} alt={site.name} className="block h-[3.5rem] w-auto" />
      </a>

      <ul className="flex items-center gap-9 max-md:hidden">
        {nav.links.map(link => (
          <li key={link.href} className="relative">
            <a
              href={link.href}
              className={`font-body text-sm font-semibold uppercase tracking-[0.06em] transition-colors duration-200 ease ${
                isActive(link.href)
                  ? 'text-primary'
                  : 'text-ink hover:text-primary'
              }`}
            >
              {link.label}
            </a>
            {isActive(link.href) && (
              <span className="absolute -bottom-[26px] left-0 h-[2px] w-full bg-primary" />
            )}
          </li>
        ))}
      </ul>

      <a
        href={nav.quote.href}
        className="inline-flex items-center gap-2 bg-primary px-5 py-2.5 font-body text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-primary/90 max-md:hidden"
      >
        {nav.quote.label}
      </a>

      <button
        type="button"
        className="group hidden h-11 w-11 cursor-pointer flex-col justify-center gap-[5px] bg-transparent p-[10px] max-md:flex"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen(v => !v)}
      >
        <span className="block h-0.5 w-full bg-ink transition-[transform_0.25s_ease,opacity_0.2s_ease] group-aria-expanded:translate-y-[7px] group-aria-expanded:rotate-45" />
        <span className="block h-0.5 w-full bg-ink transition-[transform_0.25s_ease,opacity_0.2s_ease] group-aria-expanded:opacity-0" />
        <span className="block h-0.5 w-full bg-ink transition-[transform_0.25s_ease,opacity_0.2s_ease] group-aria-expanded:-translate-y-[7px] group-aria-expanded:rotate-[-45deg]" />
      </button>

      {menuOpen && (
        <div
          className="fixed left-0 right-0 top-[72px] z-[199] flex animate-menu-in flex-col border-b border-mist bg-white px-6 pb-6 pt-2 shadow-[0_12px_24px_rgba(0,0,0,0.08)] max-md:top-16"
          id="mobile-menu"
        >
          {nav.links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-mist py-4 font-body text-sm font-semibold uppercase tracking-[0.06em] last:border-b-0 ${
                isActive(link.href) ? 'text-primary' : 'text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={nav.quote.href}
            onClick={() => setMenuOpen(false)}
            className="border-b border-mist py-4 font-body text-sm font-semibold uppercase tracking-[0.06em] text-primary last:border-b-0"
          >
            {nav.quote.label}
          </a>
        </div>
      )}
    </nav>
  );
}
