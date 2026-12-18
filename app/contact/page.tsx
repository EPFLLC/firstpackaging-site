import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ContactForm from '../../components/ContactForm';
import data from '@/data.json';

const { site } = data;

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${site.name}. Request a quote, ask a question, or discuss your custom packaging project.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-mist px-14 py-20 max-md:px-6 max-md:py-14">
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-4 font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted">
              GET IN TOUCH
            </p>
            <h1 className="mb-6 text-[clamp(44px,6vw,72px)] leading-none text-ink">
              CONTACT <span className="text-primary">US.</span>
            </h1>
            <p className="max-w-[560px] text-[16px] leading-[1.7] text-soft">
              Whether you need a custom packaging solution or have questions
              about our services, our team is ready to help.
            </p>
          </div>
        </section>

        {/* Form + Info */}
        <section className="px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mx-auto max-w-[1100px]">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
