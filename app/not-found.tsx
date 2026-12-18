import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="mb-4 font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted">
          ERROR 404
        </p>
        <h1 className="mb-6 text-[clamp(64px,12vw,140px)] leading-none text-ink">
          FRESH SHEET, NO <span className="text-primary">INK.</span>
        </h1>
        <p className="mb-10 max-w-[520px] text-base leading-[1.7] text-soft">
          This link turned up blank—either the page moved or there&apos;s a
          small typo in the URL. Pick a starting point below.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { label: 'HOME', href: '/' },
            { label: 'SERVICES', href: '/#services' },
            { label: 'ABOUT US', href: '/#about' },
            { label: 'CONTACT US', href: '/contact' },
          ].map(link => (
            <Link
              key={link.label}
              href={link.href}
              className="btn-primary"
            >
              {link.label}
              <ArrowLeft className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
