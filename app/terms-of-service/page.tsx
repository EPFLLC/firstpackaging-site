import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import data from '@/data.json';

const { site } = data;

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${site.name}. The rules and guidelines for using our website and services.`,
  alternates: { canonical: '/terms-of-service' },
};

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: [
      'By accessing and using firstpackagingoman.com, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.',
    ],
  },
  {
    title: '2. Use of the Website',
    content: [
      'You agree to use this website for lawful purposes only. You may not use the site in any way that could damage, disable, overburden, or impair the website, or interfere with any other party\'s use and enjoyment of it.',
      'You may not attempt to gain unauthorised access to any part of the website, its servers, or any connected systems or networks.',
    ],
  },
  {
    title: '3. Intellectual Property',
    content: [
      'All content on this website, including text, graphics, logos, images, and software, is the property of ' + site.name + ' or its content suppliers and is protected by applicable intellectual property laws.',
      'You may not reproduce, distribute, modify, or create derivative works from any content on this site without our prior written consent.',
    ],
  },
  {
    title: '4. Product Information',
    content: [
      'We strive to provide accurate and up-to-date information about our products and services. However, we do not warrant that product descriptions, pricing, or other content on this website is accurate, complete, reliable, or error-free.',
      'All product specifications are subject to change without notice. Images of products are for illustrative purposes only.',
    ],
  },
  {
    title: '5. Limitation of Liability',
    content: [
      'In no event shall ' + site.name + ' be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or in connection with your use of this website.',
      'Your use of this website is at your own risk. The website is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied.',
    ],
  },
  {
    title: '6. Indemnification',
    content: [
      'You agree to indemnify, defend, and hold harmless ' + site.name + ' and its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, costs, or expenses arising from your use of the website or violation of these Terms of Service.',
    ],
  },
  {
    title: '7. Governing Law',
    content: [
      'These Terms of Service shall be governed by and construed in accordance with the laws of the Sultanate of Oman, without regard to its conflict of law provisions.',
    ],
  },
  {
    title: '8. Changes to These Terms',
    content: [
      'We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting on this page. Your continued use of the website after any changes constitutes acceptance of the new terms.',
    ],
  },
  {
    title: '9. Contact Us',
    content: [
      'If you have any questions about these Terms of Service, please contact us at ' + site.email + '.',
    ],
  },
];

export default function TermsOfServicePage() {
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
              TERMS OF <span className="text-primary">SERVICE.</span>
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
              Welcome to {site.name}. These Terms of Service govern your use of
              our website. By accessing or using this website, you agree to
              comply with these terms.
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
