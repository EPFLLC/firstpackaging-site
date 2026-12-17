"use client";
import React, { useMemo } from 'react';
import ReactBitsDome from './ReactBitsDome';
import Headline from './Headline';
import data from '@/data.json';

const { clients } = data;

/** Escape text before interpolating it into the generated SVG/XML. */
const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Deterministic Fisher-Yates shuffle — same order on server and client. */
const shuffle = <T,>(arr: T[], seed = 42): T[] => {
  const a = [...arr];
  let s = seed;
  const nextRand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default function DomeGallery() {
  const images = useMemo(() => {
    const built = clients.logos.map(logo => {
      // A real logo file (src set in data.json) is used as-is;
      // otherwise fall back to a generated text placeholder.
      if (logo.src) {
        return { src: logo.src, alt: `${logo.name} Logo` };
      }

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <rect width="600" height="400" fill="#FFFFFF"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="72" fill="#050505">${escapeXml(logo.name)}</text>
      </svg>`;
      const base64 = typeof window !== 'undefined'
        ? window.btoa(unescape(encodeURIComponent(svg)))
        : Buffer.from(svg).toString('base64');
      return { src: `data:image/svg+xml;base64,${base64}`, alt: `${logo.name} Logo` };
    });
    // Randomize tile order on every mount (page reload).
    return shuffle(built);
  }, []);

  return (
    <section id="clients" className="relative overflow-hidden bg-night pt-8">
      {/*
        Heading — overlaid on top of the dome. pointer-events-none so
        drags pass through to the sphere. The veil is deliberately light
        (only strong directly behind the text, fading out well above the
        dome's midpoint) and legibility comes from text-shadow — so the
        sphere stays fully visible. z-10 sits above the dome's
        vignette/edge-fades (z 3–5) but below the lightbox (z 20).
      */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-linear-to-b from-night via-night/60 via-65% to-night/0 pb-6 pt-[48px] max-md:pb-4">
        <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between px-12 max-md:flex-col max-md:items-start max-md:gap-5 max-md:px-6">
          <div>
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.1em] text-faint">
              {clients.eyebrow}
            </p>
            <Headline
              lines={clients.title}
              className="text-[clamp(56px,7vw,96px)] leading-[0.95] text-white [text-shadow:0_2px_22px_rgba(7,25,35,0.95)]"
            />
          </div>
          <Headline
            lines={clients.tagline}
            as="p"
            className="max-w-[280px] pb-2 text-right text-[15px] leading-[1.6] text-white/75 [text-shadow:0_1px_12px_rgba(7,25,35,0.95)] max-md:text-left"
          />
        </div>
      </div>

      {/* Dome — full-bleed rectangle, section background stays dark */}
      <div className="relative h-[700px] w-full bg-night max-md:h-[640px] pt-24">
        <ReactBitsDome
          images={images}
          overlayBlurColor="#071923"
          grayscale={true}
          imageBorderRadius="20%"
          openedImageBorderRadius="16px"
          fit={0.55}
          minRadius={500}
          dragSensitivity={18}
          dragDampening={2}
        />
      </div>
    </section>
  );
}
