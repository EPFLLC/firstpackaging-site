"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';

const TOTAL_FRAMES = 240;

export default function Scrollytelling() {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const containerRef   = useRef<HTMLDivElement>(null);
  const stickyRef      = useRef<HTMLDivElement>(null);
  const imagesRef      = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(-1);   // -1 = nothing drawn yet
  const desiredFrameRef = useRef(0);    // frame we *want* on screen right now
  const loadedRef      = useRef(0);
  const ctaRef         = useRef<HTMLDivElement>(null);
  const ctaVisibleRef  = useRef(false);
  const rafRef         = useRef<number | null>(null);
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

    // Create every slot up front so scrolling never hits an empty index.
    for (let i = 0; i < TOTAL_FRAMES; i++) newImages.push(new Image());
    imagesRef.current = newImages;

    const urlFor = (n: number) =>
      `/vid-frames/firstpackagingoman-${n.toString().padStart(3, '0')}.jpg`;

    const onLoaded = () => {
      if (!isActive) return;
      loadedCount += 1;
      loadedRef.current = loadedCount;
      // Draw whatever frame the scrollbar currently asks for — it may have
      // been skipped while this image was still in flight.
      drawFrame(desiredFrameRef.current);
    };

    // Frame 1 is what the visitor sees before scrolling: load it first,
    // at high priority, and never let a failed request block the canvas.
    const first = newImages[0];
    first.decoding = 'async';
    first.setAttribute('fetchpriority', 'high');
    first.onload = () => {
      onLoaded();
      if (isActive) setFirstLoaded(true);
    };
    first.onerror = () => {
      if (isActive) setFirstLoaded(true);
    };
    first.src = urlFor(1);

    // Everything else loads once the browser is idle so first paint isn't
    // competing with ~7 MB of JPEG requests.
    const loadRest = () => {
      if (!isActive) return;
      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        const img = newImages[i - 1];
        img.decoding = 'async';
        img.onload = onLoaded;
        img.src = urlFor(i);
      }
    };

    const hasIdleCallback = typeof window.requestIdleCallback === 'function';
    const idleId = hasIdleCallback
      ? window.requestIdleCallback(loadRest, { timeout: 2000 })
      : window.setTimeout(loadRest, 200);

    return () => {
      isActive = false;
      if (hasIdleCallback) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
    };
  }, [drawFrame]);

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

  /* ── Scroll → scrub frames (rAF-throttled) ───────────── */
  useEffect(() => {
    const update = () => {
      rafRef.current = null;
      const container = containerRef.current;
      const canvas    = canvasRef.current;
      if (!container || !canvas) return;

      const rect     = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));

      desiredFrameRef.current = frameIdx;
      if (frameIdx !== currentFrameRef.current) {
        drawFrame(frameIdx);
      }

      // CTA overlay — toggled through the `.visible` class so the button
      // actually receives pointer events once shown.
      const showCta = progress > 0.92;
      if (showCta !== ctaVisibleRef.current) {
        ctaVisibleRef.current = showCta;
        ctaRef.current?.classList.toggle('visible', showCta);
      }
    };

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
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
          <div className="video-cta" ref={ctaRef}>
            <h3>LET&apos;S TALK<br/>PACKAGING.</h3>
            <button className="btn-primary">GET A QUOTE →</button>
          </div>
        </div>
      </div>

    </div>
  );
}
