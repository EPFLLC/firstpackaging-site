import React from 'react';
import Navbar from '../components/Navbar';
import Scrollytelling from '../components/Scrollytelling';
import DomeGallery from '../components/DomeGallery';
import Headline from '../components/Headline';
import Button from '../components/Button';
import ServicesSection from '../components/ServicesSection';
import data from '@/data.json';

const { site, whyUs, faq, cta, footer } = data;

/** shared eyebrow typography (margin is set per instance) */
const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

export default function Home() {
  return (
    <div className="flex flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <Scrollytelling />

      {/* Packaging Solutions */}
      <ServicesSection />

      {/* Why Us */}
      <section
        className="flex flex-wrap min-h-[85vh] border-t border-mist max-md:flex-col"
        id="why-us"
      >

        <div className="relative aspect-square w-[48%] shrink-0 self-start overflow-hidden bg-mist max-md:w-full">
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

          <div className="grid w-full grid-cols-3 divide-x divide-mist border border-mist max-md:grid-cols-1 max-md:divide-x-0 max-md:divide-y">
            {whyUs.kpis.map(kpi => (
              <div
                key={kpi.label}
                className="flex flex-col items-center justify-center bg-white px-6 py-8 text-center"
              >
                <h4 className="mb-1.5 block font-display text-[52px] leading-none text-ink">
                  {kpi.value}
                </h4>
                <p className="font-body text-[11px] font-semibold uppercase tracking-[0.1em] text-dim">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Countries we operate in */}
        <div className="flex w-full gap-10 border-t border-mist px-14 py-16 max-md:flex-col max-md:px-6 max-md:py-12"><div className="flex w-1/3 flex-col justify-center max-md:w-full">
          <p className={`mb-4 ${EYEBROW}`}>Global Presence</p>
          <Headline
            lines={["Countries of Operations"]}
            className="text-[clamp(32px,3.5vw,52px)]"
          />
        </div>

          <div className="w-2/3 max-md:w-full">
            <div className="grid grid-cols-2 gap-6 max-md:gap-4">
              {site.operations.map((country) => (
                <div
                  key={country.short}
                  className="border border-mist bg-white px-8 py-8 transition-colors hover:border-primary"
                >
                  <h4 className="border-b-2 border-primary pb-2 font-display text-[36px] leading-none uppercase tracking-[0.04em] text-ink max-md:text-[28px]">
                    <span className="max-md:hidden">{country.full}</span>
                    <span className="hidden max-md:inline">{country.short}</span>
                  </h4>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FAQ answers mirror the FAQPage structured data in layout.tsx */}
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
      <div className="hidden">

        <DomeGallery />
      </div>

      {/* CTA Section */}
      <section
        className="relative flex min-h-[42vh] flex-col items-center justify-center overflow-hidden bg-night px-12 py-24 text-center text-white max-md:min-h-0 max-md:px-6 max-md:py-16"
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
          className="relative z-10 mb-5 max-w-[760px] text-[clamp(36px,4.5vw,68px)] text-white"
        />
        <p className="relative z-10 mb-8 max-w-[440px] text-[15px] leading-[1.7] text-white/60">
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
        <div className="mb-[72px] flex justify-between gap-12 max-md:mb-12 max-md:flex-col max-md:gap-10">
          <div className="max-w-[280px] max-md:max-w-full">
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

          <div className="flex gap-16 max-md:grid max-md:grid-cols-2 max-md:gap-8">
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

        <div className="flex items-center justify-between border-t border-mist pt-7 max-md:flex-col max-md:items-start max-md:gap-4">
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
