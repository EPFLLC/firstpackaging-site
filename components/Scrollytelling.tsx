"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';

const TOTAL_FRAMES = 240;

export default function Scrollytelling() {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const containerRef   = useRef<HTMLDivElement>(null);
  const stickyRef      = useRef<HTMLDivElement>(null);
  const imagesRef      = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(-1);   // -1 = nothing drawn yet
  const loadedRef      = useRef(0);
  const [firstLoaded, setFirstLoaded] = useState(false);

  /* ── Stable drawFrame ─────────────────────────────────── */
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Ensure buffer matches actual rendered size
    const w = canvas.clientWidth  || canvas.parentElement?.clientWidth  || 800;
    const h = canvas.clientHeight || canvas.parentElement?.clientHeight || 600;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width  = w;
      canvas.height = h;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Cover crop (like object-fit: cover)
    const canvasAspect = w / h;
    const imgAspect    = img.naturalWidth / img.naturalHeight;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (canvasAspect > imgAspect) {
      sh = img.naturalWidth / canvasAspect;
      sy = (img.naturalHeight - sh) / 2;
    } else {
      sw = img.naturalHeight * canvasAspect;
      sx = (img.naturalWidth - sw) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    currentFrameRef.current = index;
  }, []);

  /* ── Preload frames ───────────────────────────────────── */
  useEffect(() => {
    let isActive = true;
    const newImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/vid-frames/firstpackagingoman-${i.toString().padStart(3, '0')}.jpg`;
      newImages.push(img);
      img.onload = () => {
        if (!isActive) return;
        loadedCount += 1;
        loadedRef.current = loadedCount;
        if (i === 1) {
          setFirstLoaded(true); // triggers size + draw below
        }
      };
    }
    
    imagesRef.current = newImages;

    return () => {
      isActive = false;
    };
  }, []);

  /* ── Size canvas + draw frame 0 once first image loads ── */
  useEffect(() => {
    if (!firstLoaded) return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    canvas.width  = parent.clientWidth;
    canvas.height = parent.clientHeight;
    drawFrame(0);
  }, [firstLoaded, drawFrame]);

  /* ── ResizeObserver keeps canvas buffer in sync ──────── */
  useEffect(() => {
    const parent = canvasRef.current?.parentElement;
    if (!parent) return;
    const ro = new ResizeObserver(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width  = parent.clientWidth;
      canvas.height = parent.clientHeight;
      if (currentFrameRef.current >= 0) drawFrame(currentFrameRef.current);
    });
    ro.observe(parent);
    return () => ro.disconnect();
  }, [drawFrame]);

  /* ── Scroll → scrub frames ───────────────────────────── */
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      const canvas    = canvasRef.current;
      if (!container || !canvas) return;

      const rect     = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));

      if (frameIdx !== currentFrameRef.current) {
        drawFrame(frameIdx);
      }

      // CTA overlay
      const cta = document.querySelector<HTMLElement>('.video-cta');
      if (cta) cta.style.opacity = progress > 0.92 ? '1' : '0';
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [drawFrame]);

  return (
    <div className="scrollytelling-container" ref={containerRef}>

      {/* ── LEFT — scrolling copy ─────────────────────── */}
      <div className="scroll-left">

        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="bg-text" aria-hidden>FIRST</div>
          <div className="hero-content">
            <p className="eyebrow">
              RELIABLE PACKAGING SOLUTIONS<br/>
              FOR A WIDE RANGE OF INDUSTRIES.
            </p>
            <h1 className="hero-title">
              ONE STOP FOR<br/>
              <span className="text-blue">INDUSTRIAL</span><br/>
              PACKAGING.
            </h1>
            <p className="hero-desc">
              From flexible pouches and laminated rolls to labels
              and aluminium foil lids, we provide packaging
              solutions that work for your product and industry.
            </p>
            <div className="button-group">
              <button className="btn-primary">OUR SOLUTIONS →</button>
              <button className="btn-secondary">GET A QUOTE →</button>
            </div>
          </div>
         
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="bg-text" aria-hidden>PKG</div>
          <div className="about-content">
            <p className="eyebrow">ABOUT US</p>
            <h2 className="about-title">
              ABOUT <span className="text-blue">US</span>
            </h2>
            <p className="about-desc">
              First Packaging provides flexible packaging solutions
              for businesses across different industries. From pouches
              and laminated rolls to labels and aluminium foil lids,
              we make packaging that works for your product and
              everyday use.<br/><br/>
              With modern equipment and an experienced team, we
              handle everything from printing and lamination to
              coating and cutting so you can get the packaging you
              need in one place.
            </p>
            <button className="btn-primary">LEARN MORE →</button>
          </div>
        </section>

      </div>

      {/* ── RIGHT — sticky canvas ─────────────────────── */}
      <div className="sticky-right" ref={stickyRef}>
        <div className="video-container">
          <canvas ref={canvasRef} className="video-canvas" />
          <div
            className="video-cta"
            style={{ opacity: 0, pointerEvents: 'none', transition: 'opacity 0.5s ease' }}
          >
            <h3>LET'S TALK<br/>PACKAGING.</h3>
            <button className="btn-primary">GET A QUOTE →</button>
          </div>
        </div>
      </div>

    </div>
  );
}
