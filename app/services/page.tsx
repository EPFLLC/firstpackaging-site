import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Headline from '../../components/Headline';
import Button from '../../components/Button';
import { ArrowRight } from 'lucide-react';
import data from '@/data.json';
import blog from '@/blog.json';

const { services, cta } = data;

export const metadata: Metadata = {
  title: 'Our Services',
  description: `Explore ${services.items.length} packaging solutions from First Packaging — self-adhesive stickers, die-cut lidding, printed films, laminated films, flexible pouches, shrink sleeves, and more.`,
  alternates: { canonical: '/services' },
};

const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-mist px-14 py-20 max-md:px-6 max-md:py-14">
          <p className={`mb-4 ${EYEBROW}`}>{services.eyebrow}</p>
          <h1 className="mb-6 text-[clamp(44px,6vw,72px)] leading-none text-ink">
            PACKAGING <span className="text-primary">SOLUTIONS.</span>
          </h1>
          <p className="max-w-[560px] text-[16px] leading-[1.7] text-soft">
            {services.description}
          </p>
        </section>

        {/* Services — one per row, full width */}
        <section>
          {services.items.map((item, index) => {
            const post = blog.posts.find(p => p.num === item.num);
            const isEven = index % 2 === 0;
            return (
              <Link
                key={item.num}
                href={post ? `/services/${post.slug}` : '/services'}
                className="group flex border-b border-mist max-md:flex-col"
              >
                {/* Image */}
                <div
                  className={`relative aspect-[16/10] w-1/2 shrink-0 overflow-hidden bg-mist max-md:aspect-[16/10] max-md:w-full ${
                    isEven ? '' : 'order-2 max-md:order-none'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease group-hover:scale-[1.04]"
                  />
                </div>

                {/* Content */}
                <div
                  className={`flex w-1/2 flex-col justify-center px-14 py-16 max-md:w-full max-md:px-6 max-md:py-10 ${
                    isEven ? '' : 'order-1 max-md:order-none'
                  }`}
                >
                  <p className="mb-3 font-body text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
                    {item.num}
                  </p>
                  <h2 className="mb-3 text-[clamp(28px,3vw,42px)] leading-[1.1] text-ink transition-colors group-hover:text-primary">
                    {item.title}
                  </h2>
                  {item.subtitle && (
                    <p className="mb-4 font-body text-[12px] font-semibold uppercase tracking-[0.08em] text-primary">
                      {item.subtitle}
                    </p>
                  )}
                  <p className="mb-6 max-w-[480px] text-[15px] leading-[1.7] text-muted">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-2 font-body text-[12px] font-bold uppercase tracking-[0.1em] text-ink transition-colors group-hover:text-primary">
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* CTA */}
        <section className="relative flex min-h-[42vh] flex-col items-center justify-center overflow-hidden bg-night px-12 py-24 text-center text-white max-md:min-h-0 max-md:px-6 max-md:py-16">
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
      </main>
      <Footer />
    </div>
  );
}
