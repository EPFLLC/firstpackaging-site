import React from 'react';
import data from '@/data.json';

const { site, footer } = data;

export default function Footer() {
  return (
    <footer className="border-t border-mist bg-white px-12 pb-10 pt-20 text-ink max-md:px-6 max-md:pb-8 max-md:pt-16">
      <div className="mb-[72px] flex justify-between gap-12 max-md:mb-12 max-md:flex-col max-md:gap-10">
        <div className="max-w-[280px] max-md:max-w-full">
          <a
            href="/"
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
  );
}
