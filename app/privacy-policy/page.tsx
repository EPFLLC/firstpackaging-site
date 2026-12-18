import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import data from '@/data.json';

const { site } = data;

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${site.name}. Learn how we collect, use, and protect your personal information.`,
  alternates: { canonical: '/privacy-policy' },
};

const sections = [
  {
    title: '1. Information We Collect',
    content: [
      'When you visit firstpackagingoman.com, we may collect certain information about your visit, such as your IP address, browser type, operating system, referring URLs, and pages visited.',
      'If you choose to contact us through our website, we may collect your name, email address, phone number, and any information you provide in your message.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    content: [
      'We use the information we collect to respond to your inquiries, provide requested services, improve our website, and communicate with you about products and services that may interest you.',
      'We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.',
    ],
  },
  {
    title: '3. Cookies and Tracking Technologies',
    content: [
      'Our website may use cookies and similar tracking technologies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our site and improve our services.',
      'You can choose to disable cookies through your browser settings, though some features of the website may not function properly as a result.',
    ],
  },
  {
    title: '4. Data Security',
    content: [
      'We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    title: '5. Your Rights',
    content: [
      'You have the right to request access to the personal information we hold about you, request correction of inaccurate data, and request deletion of your data, subject to legal and contractual obligations.',
      'To exercise any of these rights, please contact us at the information provided below.',
    ],
  },
  {
    title: '6. Third-Party Links',
    content: [
      'Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit.',
    ],
  },
  {
    title: '7. Changes to This Policy',
    content: [
      'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.',
    ],
  },
  {
    title: '8. Contact Us',
    content: [
      `If you have any questions about this Privacy Policy, please contact us at ${site.email} or visit our office at ${site.address}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-mist px-14 py-20 max-md:px-6 max-md:py-14">
          <div className="mx-auto max-w-[900px]">
            <p className="mb-4 font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted">
              LEGAL
            </p>
            <h1 className="mb-6 text-[clamp(44px,6vw,72px)] leading-none text-ink">
              PRIVACY <span className="text-primary">POLICY.</span>
            </h1>
            <p className="text-[15px] leading-[1.75] text-ash">
              Last updated: January 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="px-14 py-16 max-md:px-6 max-md:py-12">
          <div className="mx-auto max-w-[900px]">
            <p className="mb-12 text-[15px] leading-[1.75] text-ash">
              {site.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates {site.url}. This
              page informs you of our policies regarding the collection, use,
              and disclosure of personal information when you use our website.
            </p>

            {sections.map(section => (
              <div key={section.title} className="mb-10">
                <h2 className="mb-4 font-display text-[28px] uppercase leading-none tracking-[0.02em] text-ink">
                  {section.title}
                </h2>
                {section.content.map((paragraph, i) => (
                  <p
                    key={i}
                    className="mb-4 text-[15px] leading-[1.75] text-ash"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
