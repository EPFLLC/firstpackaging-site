'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import data from '@/data.json';

const { site } = data;

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@firstpackagingoman.com',
    href: 'mailto:info@firstpackagingoman.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+968 7774 2045',
    href: 'tel:+96877742045',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Falaj al Ouhi, Sohar, Sultanate of Oman - Zipcode 311',
    href: '',
  },
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [formStartTime] = useState(() => Date.now());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot: bots fill hidden fields, humans don't
    const honeypot = form.elements.namedItem('website') as HTMLInputElement;
    if (honeypot?.value) {
      // Silently pretend success so bots don't learn
      setSubmitted(true);
      return;
    }

    // Time trap: submissions faster than 3 seconds are likely bots
    const elapsed = Date.now() - formStartTime;
    if (elapsed < 3000) {
      setSubmitted(true);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      );
      setSubmitted(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-mist bg-mist/20 px-8 py-16 text-center">
        <CheckCircle className="mb-5 h-12 w-12 text-primary" strokeWidth={1.5} />
        <h3 className="mb-3 font-display text-[28px] uppercase leading-none text-ink">
          MESSAGE SENT.
        </h3>
        <p className="mb-8 max-w-[400px] text-[15px] leading-[1.7] text-soft">
          Thank you for reaching out. We&apos;ll get back to you as soon as
          possible.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-secondary"
        >
          SEND ANOTHER
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      {/* Contact Info */}
      <div>
        <h2 className="mb-6 font-display text-[32px] uppercase leading-none text-ink">
          GET IN <span className="text-primary">TOUCH.</span>
        </h2>
        <p className="mb-10 text-[15px] leading-[1.75] text-ash">
          Have a project in mind? Need a custom packaging solution? We&apos;d
          love to hear from you. Fill out the form or reach out directly.
        </p>

        <div className="flex flex-col gap-6">
          {contactInfo.map(item => (
            <div key={item.label} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="h-5 w-5 text-primary" strokeWidth={2} />
              </div>
              <div>
                <p className="mb-1 font-body text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-[15px] leading-[1.6] text-ink transition-colors duration-200 ease hover:text-primary"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-[15px] leading-[1.6] text-ink">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Honeypot — hidden from humans, bots will fill it */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
            >
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="rounded-lg border border-mist bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="rounded-lg border border-mist bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="phone"
            className="font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+968 ..."
            className="rounded-lg border border-mist bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="subject"
            className="font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
          >
            Subject *
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            placeholder="What is this about?"
            className="rounded-lg border border-mist bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your project..."
            className="resize-none rounded-lg border border-mist bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">
            Something went wrong. Please try again or email us directly.
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary mt-2 self-start disabled:opacity-60"
        >
          {loading ? 'SENDING...' : 'SEND MESSAGE'}
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
