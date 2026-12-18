import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Target, Eye, Heart, Package, Printer, Layers, Scissors } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Headline from '../../components/Headline';
import Button from '../../components/Button';
import data from '@/data.json';

const { site, about, whyUs, cta } = data;

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about First Packaging — our story, mission, and the modern equipment and experienced team behind every packaging solution we deliver.`,
  alternates: { canonical: '/about' },
};

const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To deliver innovative, reliable, and cost-effective packaging solutions that help our clients protect their products, strengthen their brands, and reach their customers with confidence.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To be the most trusted packaging partner in the region — recognised for quality, sustainability, and the ability to turn complex packaging challenges into simple, elegant solutions.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description:
      'Integrity in every interaction, quality in every roll, and partnership in every project. We treat your product as if it were our own — because your success is our success.',
  },
];

const capabilities = [
  {
    icon: Printer,
    title: 'Printing',
    description:
      'Rotogravure and flexographic printing with up to 10 colours, delivering sharp, vibrant graphics with precise registration.',
  },
  {
    icon: Layers,
    title: 'Lamination',
    description:
      'Solvent-less and solvent-based lamination for multilayer structures that meet exact barrier and performance requirements.',
  },
  {
    icon: Scissors,
    title: 'Converting',
    description:
      'Slitting, bag-making, die-cutting, and pouch-forming — all under one roof for faster turnaround and tighter quality control.',
  },
  {
    icon: Package,
    title: 'Finishing',
    description:
      'Matte and gloss lamination, spot UV, hot foil stamping, embossing, and perforation for premium shelf appeal.',
  },
];

const process = [
  {
    step: '01',
    title: 'Consult',
    description:
      'We start by understanding your product, industry, shelf requirements, and budget. Our team asks the right questions to define the scope clearly.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Our designers develop artwork and recommend the optimal material structure, print method, and finish for your application.',
  },
  {
    step: '03',
    title: 'Produce',
    description:
      'With modern equipment and strict quality checks at every stage, we manufacture your packaging to spec — on time and at scale.',
  },
  {
    step: '04',
    title: 'Deliver',
    description:
      'We manage logistics and delivery to your facility, with ongoing support for reorders, adjustments, and new product launches.',
  },
];

const story = [
  'First Packaging was founded with a simple belief: every product deserves packaging that performs as well as it looks. What began as a small operation serving local businesses has grown into a full-service packaging manufacturer trusted by brands across the Sultanate of Oman, Saudi Arabia, the United Arab Emirates, and China.',
  'Our journey has been shaped by the needs of our clients. Over the years, we have invested in modern printing, lamination, and converting equipment to expand our capabilities — from flexible pouches and laminated rolls to self-adhesive labels, aluminium foil lids, shrink sleeves, and industrial films. Today, we offer a complete range of packaging solutions under one roof, eliminating the need for multiple suppliers and reducing lead times for our partners.',
  'But growth has never come at the expense of quality. Every roll that leaves our facility passes through multiple inspection checkpoints, from raw material verification to final dimension and print quality checks. We believe that consistency is what separates a good packaging supplier from a great one — and we hold ourselves to that standard every day.',
  'As the packaging industry evolves, so do we. Sustainability is no longer optional — it is a responsibility. We are actively expanding our range of recyclable, compostable, and mono-material solutions to help our clients meet their environmental goals without compromising performance.',
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <main className="flex-1">
        {/* Hero — full width split */}
        <section className="flex border-b border-mist max-md:flex-col">
          <div className="flex w-1/2 flex-col justify-center px-14 py-20 max-md:w-full max-md:px-6 max-md:py-14">
            <p className={`mb-4 ${EYEBROW}`}>{about.eyebrow}</p>
            <h1 className="mb-6 text-[clamp(44px,6vw,72px)] leading-none text-ink">
              ABOUT <span className="text-primary">US.</span>
            </h1>
            <div className="flex flex-col gap-5">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="max-w-[520px] text-[16px] leading-[1.8] text-ash">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/services" className="btn-primary">
                EXPLORE SERVICES
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="aspect-[4/3] w-1/2 shrink-0 overflow-hidden bg-mist max-md:aspect-[16/10] max-md:w-full">
            <img
              src={whyUs.image.src}
              alt={whyUs.image.alt}
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Our Story — full width */}
        <section className="border-b border-mist px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mb-10">
            <p className={`mb-4 ${EYEBROW}`}>Our Story</p>
            <Headline
              lines={['Built on Quality,', 'Driven by Trust.']}
              className="text-[clamp(36px,4vw,56px)]"
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-2 max-lg:grid-cols-1">
            {story.map((paragraph, i) => (
              <p key={i} className="text-[16px] leading-[1.85] text-ash">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Mission / Vision / Values */}
        <section className="border-b border-mist px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mb-10">
            <p className={`mb-4 ${EYEBROW}`}>What Drives Us</p>
            <Headline
              lines={['Mission, Vision', '& Values.']}
              className="text-[clamp(36px,4vw,56px)]"
            />
          </div>
          <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-1 max-lg:gap-6">
            {values.map(v => (
              <div key={v.title} className="border border-mist bg-white p-8 transition-colors hover:border-primary">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <v.icon className="h-6 w-6 text-primary" strokeWidth={2} />
                </div>
                <h3 className="mb-3 font-display text-[24px] uppercase leading-none text-ink">
                  {v.title}
                </h3>
                <p className="text-[15px] leading-[1.75] text-muted">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="border-b border-mist px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mb-10">
            <p className={`mb-4 ${EYEBROW}`}>What We Do</p>
            <Headline
              lines={['End-to-End', 'Capabilities.']}
              className="text-[clamp(36px,4vw,56px)]"
            />
          </div>
          <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
            {capabilities.map(c => (
              <div key={c.title} className="border-t-2 border-primary pt-6">
                <div className="mb-4">
                  <c.icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="mb-2 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
                  {c.title}
                </h3>
                <p className="text-sm leading-[1.65] text-muted">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Process */}
        <section className="border-b border-mist px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mb-10">
            <p className={`mb-4 ${EYEBROW}`}>How We Work</p>
            <Headline
              lines={['Our Process.']}
              className="text-[clamp(36px,4vw,56px)]"
            />
          </div>
          <div className="grid grid-cols-4 gap-8 max-lg:grid-cols-2 max-md:grid-cols-1">
            {process.map(p => (
              <div key={p.step}>
                <p className="mb-3 font-display text-[48px] leading-none text-primary/20">
                  {p.step}
                </p>
                <h3 className="mb-2 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
                  {p.title}
                </h3>
                <p className="text-sm leading-[1.65] text-muted">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Us — full width split */}
        <section className="flex border-b border-mist max-md:flex-col">
          <div className="w-1/2 shrink-0 overflow-hidden bg-mist max-md:aspect-[16/10] max-md:w-full">
            <img
              src="/lam machine.webp"
              alt="Lamination machine"
              className="h-full w-full object-cover max-md:h-full"
            />
          </div>

          <div className="flex w-1/2 flex-col justify-center px-14 py-16 max-md:w-full max-md:px-6 max-md:py-12">
            <p className={`mb-4 ${EYEBROW}`}>{whyUs.eyebrow}</p>
            <Headline
              lines={whyUs.title}
              className="mb-8 text-[clamp(36px,4vw,56px)]"
            />

            <div className="mb-10 grid grid-cols-2 gap-x-10 gap-y-8 max-md:grid-cols-1">
              {whyUs.benefits.map(benefit => (
                <div key={benefit.num}>
                  <p className="mb-2 font-body text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
                    {benefit.num}
                  </p>
                  <h3 className="mb-1.5 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-muted">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-3 divide-x divide-mist border border-mist max-md:grid-cols-1 max-md:divide-x-0 max-md:divide-y">
              {whyUs.kpis.map(kpi => (
                <div
                  key={kpi.label}
                  className="flex flex-col items-center justify-center bg-white px-6 py-8 text-center"
                >
                  <h3 className="mb-1.5 font-display text-[44px] leading-none text-ink max-md:text-[36px]">
                    {kpi.value}
                  </h3>
                  <p className="font-body text-[11px] font-semibold uppercase tracking-[0.1em] text-dim">
                    {kpi.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Countries — full width */}
        <section className="border-b border-mist px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mb-10">
            <p className={`mb-4 ${EYEBROW}`}>Global Presence</p>
            <Headline
              lines={['Countries of Operations']}
              className="text-[clamp(36px,4vw,56px)]"
            />
          </div>

          <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-4">
            {site.operations.map(country => (
              <div
                key={country.short}
                className="border border-mist bg-white px-8 py-10 transition-colors hover:border-primary"
              >
                <h3 className="border-b-2 border-primary pb-3 font-display text-[32px] leading-none uppercase tracking-[0.04em] text-ink max-md:text-[28px]">
                  <span className="max-md:hidden">{country.full}</span>
                  <span className="hidden max-md:inline">{country.short}</span>
                </h3>
              </div>
            ))}
          </div>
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
