"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';
import Headline from './Headline';
import Button from './Button';
import data from '@/data.json';

const TOTAL_FRAMES = 240;
const { hero, about, videoCta } = data;

/** shared eyebrow typography (margin is set per instance) */
const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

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

      // Final-frame CTA: reveal it through Tailwind utilities so the button
      // actually receives pointer events once shown.
      const showCta = progress > 0.92;
      if (showCta !== ctaVisibleRef.current) {
        ctaVisibleRef.current = showCta;
        const el = ctaRef.current;
        if (el) {
          el.classList.toggle('opacity-100', showCta);
          el.classList.toggle('pointer-events-auto', showCta);
        }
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
    <div className="relative flex w-full max-md:flex-col" ref={containerRef}>

      {/* ── LEFT — scrolling copy ─────────────────────── */}
      <div className="flex w-[58%] flex-col max-lg:w-[55%] max-md:w-full">

        {/* HERO */}
        <section
          className="relative flex min-h-[calc(100vh-72px)] flex-col justify-center overflow-hidden px-14 pb-16 pt-20 max-md:min-h-auto max-md:px-6 max-md:pb-12 max-md:pt-[60px]"
          id="home"
        >
          <div aria-hidden className="pointer-events-none absolute left-[-4%] top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[28vw] leading-none text-ink opacity-[0.04] max-md:text-[50vw]">
            {hero.ghost}
          </div>

          <div className="relative z-10">
            <Headline
              lines={hero.eyebrow}
              as="p"
              className={`mb-7 ${EYEBROW}`}
            />
            <Headline
              lines={hero.title}
              as="h1"
              className="mb-7 text-[clamp(56px,6vw,88px)] text-ink"
            />
            <p className="mb-10 max-w-[440px] text-base leading-[1.7] text-soft">
              {hero.description}
            </p>
            <div className="flex flex-wrap gap-4">
              {hero.buttons.map(button => (
                <Button button={button} key={button.label} />
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          className="relative flex min-h-screen flex-col justify-center overflow-hidden border-t border-mist px-14 pb-20 pt-[100px] max-md:px-6 max-md:py-16"
          id="about"
        >
          <div aria-hidden className="pointer-events-none absolute left-[-4%] top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[28vw] leading-none text-ink opacity-[0.04] max-md:text-[50vw]">
            {about.ghost}
          </div>

          <div className="relative z-10">
            <p className={`mb-7 ${EYEBROW}`}>{about.eyebrow}</p>
            <Headline
              lines={about.title}
              className="mb-8 text-[clamp(56px,6vw,88px)]"
            />
            <p className="mb-10 max-w-[440px] text-base leading-[1.8] text-soft">
              {about.paragraphs.map((paragraph, i) => (
                <React.Fragment key={i}>
                  {i > 0 && (
                    <>
                      <br />
                      <br />
                    </>
                  )}
                  {paragraph}
                </React.Fragment>
              ))}
            </p>
            <Button button={about.button} />
          </div>
        </section>

      </div>

      {/* ── RIGHT — sticky canvas ─────────────────────── */}
      <div
        className="sticky top-[72px] h-[calc(100vh-72px)] w-[42%] shrink-0 overflow-hidden bg-night max-lg:w-[45%] max-md:sticky max-md:bottom-0 max-md:top-auto max-md:z-10 max-md:h-[32vh] max-md:min-h-[200px] max-md:max-h-[280px] max-md:w-full"
        ref={stickyRef}
      >
        <div className="relative h-full w-full">
          <canvas ref={canvasRef} className="block h-full w-full" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white to-transparent"
          />
          <div
            className="absolute bottom-8 right-8 flex min-w-[220px] flex-col items-start gap-5 bg-[rgba(5,5,5,0.88)] px-8 py-7 text-white opacity-0 pointer-events-none backdrop-blur-[4px] transition-[opacity] duration-500 ease"
            ref={ctaRef}
          >
            <Headline
              lines={videoCta.title}
              as="h3"
              className="text-[28px] leading-[1.05] text-white"
            />
            <Button button={videoCta.button} />
          </div>
        </div>
      </div>

    </div>
  );
}
