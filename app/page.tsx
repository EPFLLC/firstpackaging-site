import React from 'react';
import Navbar from '../components/Navbar';
import Scrollytelling from '../components/Scrollytelling';
import DomeGallery from '../components/DomeGallery';
import Headline from '../components/Headline';
import Button from '../components/Button';
import data from '@/data.json';

const { site, services, whyUs, faq, cta, footer } = data;

/** shared eyebrow typography (margin is set per instance) */
const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

export default function Home() {
  return (
    <div className="flex flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <Scrollytelling />

      {/* Packaging Solutions */}
      <section
        className="flex min-h-[85vh] border-t border-mist max-md:flex-col"
        id="services"
      >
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

        <div className="relative flex flex-1 items-center overflow-hidden py-[60px] max-md:py-10">
          <div className="no-scrollbar flex snap-x snap-mandatory gap-[2px] overflow-x-auto px-12 [scrollbar-width:none] max-md:px-6">
            {services.items.map(item => (
              <div
                className="group min-w-[260px] max-w-[280px] shrink-0 snap-start"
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
                <h3 className="mb-2.5 text-xl leading-[1.1] text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.5] text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section
        className="flex min-h-[85vh] border-t border-mist max-md:flex-col"
        id="why-us"
      >
        <div className="relative h-[600px] w-[48%] shrink-0 overflow-hidden bg-mist max-lg:h-[520px] max-md:h-[56vw] max-md:w-full">
          <img
            src={whyUs.image.src}
            alt={whyUs.image.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col justify-center px-[72px] py-[100px] max-md:px-6 max-md:py-16">
          <p className={`mb-4 ${EYEBROW}`}>{whyUs.eyebrow}</p>
          <Headline lines={whyUs.title} className="text-[clamp(44px,4.5vw,64px)]" />

          <div className="my-11 grid grid-cols-2 gap-x-10 gap-y-9">
            {whyUs.benefits.map(benefit => (
              <div key={benefit.num}>
                <p className="mb-2.5 font-body text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
                  {benefit.num}
                </p>
                <h4 className="mb-2 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
                  {benefit.title}
                </h4>
                <p className="text-sm leading-[1.6] text-muted">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-12 border-t border-mist pt-10">
            {whyUs.kpis.map(kpi => (
              <div key={kpi.label}>
                <h4 className="mb-1.5 block font-display text-[52px] leading-none text-ink">
                  {kpi.value}
                </h4>
                <p className="font-body text-[11px] font-semibold uppercase tracking-[0.1em] text-dim">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2">
            <p className="font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted">
              Countries we operate in
            </p>
            <p className="mt-0 flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
              {site.operations.map((country, index) => (
                <React.Fragment key={country}>
                  {index > 0 && (
                    <span aria-hidden className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded text-[10px] font-semibold">
                      ·
                    </span>
                  )}
                  <span className="relative z-10">{country}</span>
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ â€” answers mirror the FAQPage structured data in layout.tsx */}
      <section className="flex border-t border-mist max-md:flex-col" id="faq">
        <div className="w-[38%] shrink-0 border-r border-mist px-14 py-[100px] max-lg:w-[42%] max-md:w-full max-md:border-b max-md:border-r-0 max-md:px-6 max-md:pb-10 max-md:pt-16">
          <p className={`mb-7 ${EYEBROW}`}>{faq.eyebrow}</p>
          <Headline lines={faq.title} className="text-[clamp(44px,4.5vw,68px)]" />
        </div>

        <div className="flex flex-1 flex-col justify-center p-[72px] max-lg:px-10 max-lg:py-14 max-md:pb-16 max-md:px-6 max-md:pt-2">
          {faq.items.map((item, index) => (
            <details
              className="group border-b border-mist py-[26px] first:border-t"
              key={item.question}
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-body text-[15px] font-bold uppercase leading-[1.5] tracking-[0.04em] transition-colors duration-200 ease hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                {item.question}
                <span className="shrink-0 font-display text-[28px] leading-none text-primary transition-transform duration-[250ms] ease group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[640px] pt-4 text-[15px] leading-[1.75] text-ash">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <DomeGallery />

      {/* CTA Section */}
      <section
        className="relative flex min-h-[52vh] flex-col items-center justify-center overflow-hidden bg-night px-12 py-[140px] text-center text-white max-md:px-6 max-md:py-20"
        id="contact"
      >
        <div className="absolute inset-0 opacity-[0.12]">
          <img
            src={cta.image.src}
            alt={cta.image.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <Headline
          lines={cta.title}
          className="relative z-10 mb-7 max-w-[900px] text-[clamp(48px,6vw,88px)] text-white"
        />
        <p className="relative z-10 mb-12 max-w-[480px] text-[17px] leading-[1.7] text-white/60">
          {cta.description}
        </p>
        <div className="relative z-10 flex flex-wrap gap-4">
          {cta.buttons.map(button => (
            <Button button={button} key={button.label} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-mist bg-white px-12 pb-10 pt-20 text-ink max-md:px-6 max-md:pb-8 max-md:pt-16">
        <div className="mb-[72px] flex justify-between gap-12 max-md:flex-col">
          <div className="max-w-[280px]">
            <a
              href="#home"
              aria-label={`${site.name} Home`}
              className="mb-5 inline-flex items-center leading-none"
            >
              <img src={site.logo} alt={site.name} className="block h-16 w-auto" />
            </a>
            <p className="mb-6 text-sm leading-[1.7] text-muted">{footer.blurb}</p>
            <div className="flex gap-4">
              {footer.socials.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-[13px] font-semibold text-ash transition-colors duration-200 ease hover:text-primary"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex gap-16 max-md:flex-wrap max-md:gap-10">
            {footer.columns.map(column => (
              <div key={column.title}>
                <h4 className="mb-6 font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                  {column.title}
                </h4>
                <ul className="flex flex-col gap-3.5">
                  {column.links.map(link => (
                    <li
                      className="text-sm leading-none text-ash"
                      key={link.label}
                    >
                      {link.href ? (
                        <a
                          href={link.href}
                          className="transition-colors duration-200 ease hover:text-primary"
                        >
                          {link.label}
                        </a>
                      ) : (
                        link.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-mist pt-7">
          <div className="flex items-center gap-2.5">
            <img
              src={site.logomark}
              alt=""
              aria-hidden="true"
              className="block h-5 w-5"
            />
            <p className="text-[13px] text-faint">{site.copyright}</p>
          </div>
          <div className="flex gap-7">
            {footer.legal.map(item => (
              <a
                key={item.label}
                href={item.href}
                className="text-[13px] text-faint transition-colors duration-200 ease hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
