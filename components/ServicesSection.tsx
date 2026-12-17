"use client";

import React, { useEffect, useRef, useState, useCallback, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Headline from '../components/Headline';
import Button from '../components/Button';
import data from '@/data.json';

const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getReducedMotionServerSnapshot = () => false;

export default function ServicesSection() {
  const { services } = data;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) return;

    const mqMobile = window.matchMedia('(max-width: 767px)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (mqMobile.matches || prefersReducedMotion) {
        track.style.transform = '';
        return;
      }

      const rect = section.getBoundingClientRect();
      const totalVertical = section.offsetHeight - window.innerHeight;
      if (totalVertical <= 0) {
        track.style.transform = 'translate3d(0, 0, 0)';
        setProgress(0);
        return;
      }

      const nextProgress = Math.min(1, Math.max(0, -rect.top / totalVertical));
      const maxHorizontal = Math.max(0, track.scrollWidth - viewport.clientWidth);
      track.style.transform = `translate3d(${-nextProgress * maxHorizontal}px, 0, 0)`;
      setProgress(nextProgress);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    mqMobile.addEventListener('change', onScrollOrResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      mqMobile.removeEventListener('change', onScrollOrResize);
      track.style.transform = '';
    };
  }, [prefersReducedMotion]);

  const stepScroll = useCallback(
    (direction: 'prev' | 'next') => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      if (!section || !viewport) return;

      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      if (isMobile || prefersReducedMotion) {
        viewport.scrollBy({
          left: direction === 'next' ? 300 : -300,
          behavior: 'smooth',
        });
        return;
      }

      const totalVertical = section.offsetHeight - window.innerHeight;
      if (totalVertical <= 0) return;

      const step = totalVertical / Math.max(1, services.items.length - 1);
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const targetY =
        window.scrollY + (direction === 'next' ? step : -step);
      const clampedY = Math.min(
        sectionTop + totalVertical,
        Math.max(sectionTop, targetY)
      );

      window.scrollTo({ top: clampedY, behavior: 'smooth' });
    },
    [prefersReducedMotion, services.items.length]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepScroll('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepScroll('prev');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Our Services"
      className={`relative border-t border-mist outline-none ${
        prefersReducedMotion ? 'h-auto' : 'h-[280vh] max-md:h-auto'
      }`}
    >
      <div
        className={`flex w-full overflow-hidden max-md:static max-md:h-auto max-md:flex-col ${
          prefersReducedMotion
            ? 'min-h-[85vh] flex-row'
            : 'sticky top-0 h-screen'
        }`}
      >
        {/* Left intro column */}
        <div className="flex w-[38%] shrink-0 flex-col justify-center border-r border-mist px-14 py-[100px] max-lg:w-[42%] max-md:w-full max-md:border-r-0 max-md:border-b max-md:px-6 max-md:pb-12 max-md:pt-16">
          <p className={`mb-5 ${EYEBROW}`}>{services.eyebrow}</p>
          <Headline
            lines={services.title}
            className="mb-6 text-[clamp(44px,4.5vw,68px)]"
          />
          <p className="mb-9 max-w-[340px] text-[15px] leading-[1.7] text-ash">
            {services.description}
          </p>
          <Button button={services.button} className="self-start" />
        </div>

        {/* Right horizontal track + controls */}
        <div className="relative flex min-w-0 flex-1 flex-col justify-center overflow-hidden py-12 max-md:py-10">
          <div
            ref={viewportRef}
            className={`relative flex w-full items-center ${
              prefersReducedMotion
                ? 'overflow-x-auto scroll-smooth'
                : 'overflow-hidden max-md:overflow-x-auto max-md:scroll-smooth'
            }`}
          >
            <div
              ref={trackRef}
              className="flex gap-6 px-10 pr-24 will-change-transform max-md:grid max-md:w-full max-md:grid-cols-1 max-md:gap-10 max-md:px-6 max-md:pr-6"
            >
              {services.items.map((item) => (
                <article
                  className="group w-[270px] shrink-0 max-lg:w-[250px] max-md:w-full"
                  key={item.num}
                >
                  <div className="mb-5 aspect-[3/4] w-full overflow-hidden bg-mist">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-500 ease group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mb-2 font-body text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
                    {item.num}
                  </p>
                  <h3 className="mb-1.5 text-xl leading-[1.1] text-ink">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mb-2 font-body text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
                      {item.subtitle}
                    </p>
                  )}
                  <p className="text-sm leading-[1.5] text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Progress indicator & Previous/Next controls */}
          <div className="mt-8 flex items-center justify-between gap-6 px-10 max-md:hidden">
            <div
              className="h-[2px] flex-1 overflow-hidden bg-mist"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              aria-label="Services scroll progress"
            >
              <div
                className="h-full bg-primary transition-[width] duration-150 ease-out"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepScroll('prev')}
                disabled={!prefersReducedMotion && progress <= 0.01}
                aria-label="Previous service"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-mist bg-white text-ink transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => stepScroll('next')}
                disabled={!prefersReducedMotion && progress >= 0.99}
                aria-label="Next service"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-mist bg-white text-ink transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
