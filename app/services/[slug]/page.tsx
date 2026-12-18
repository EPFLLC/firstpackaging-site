import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import data from '@/data.json';
import blog from '@/blog.json';

const { services } = data;

export function generateStaticParams() {
  return blog.posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blog.posts.find(p => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `/services/${post.slug}` },
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      url: `/services/${post.slug}`,
      type: 'article',
    },
  };
}

const EYEBROW =
  'font-body text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted';

export default async function ServiceBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blog.posts.find(p => p.slug === slug);
  if (!post) notFound();

  const currentIndex = blog.posts.findIndex(p => p.slug === slug);
  const prevPost = currentIndex > 0 ? blog.posts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blog.posts.length - 1 ? blog.posts[currentIndex + 1] : null;

  const otherPosts = blog.posts.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col pt-[72px] max-md:pt-16">
      <Navbar />
      <main className="flex-1">
        {/* Full-width hero with image overlay */}
        <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-night max-md:min-h-[45vh]">
          <img
            src={post.image}
            alt={post.alt}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />

          <div className="relative z-10 w-full px-14 pb-16 pt-24 max-md:px-6 max-md:pb-10">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Link>

            <p className="mb-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              {post.num} — {services.eyebrow}
            </p>
            <h1 className="mb-4 max-w-[800px] text-[clamp(40px,6vw,80px)] leading-[0.95] text-white">
              {post.title}
            </h1>
            {post.subtitle && (
              <p className="mb-4 font-body text-[13px] font-semibold uppercase tracking-[0.1em] text-primary">
                {post.subtitle}
              </p>
            )}
            <p className="max-w-[560px] text-[16px] leading-[1.7] text-white/70">
              {post.excerpt}
            </p>
          </div>
        </section>

        {/* Article + sidebar */}
        <section className="flex border-b border-mist max-md:flex-col">
          {/* Main article */}
          <div className="w-2/3 border-r border-mist px-14 py-16 max-lg:w-3/5 max-md:w-full max-md:border-r-0 max-md:px-6 max-md:py-12">
            <div className="max-w-[680px]">
              {post.content.map((paragraph, i) => (
                <p
                  key={i}
                  className="mb-6 text-[17px] leading-[1.9] text-ash"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-1/3 px-10 py-16 max-lg:w-2/5 max-md:w-full max-md:border-t max-md:border-mist max-md:px-6 max-md:py-12">
            <div className="sticky top-[100px] max-md:static">
              {/* Quick info */}
              <div className="mb-10 rounded-xl border border-mist bg-mist/20 p-7">
                <p className={`mb-4 ${EYEBROW}`}>Materials</p>
                <p className="mb-6 text-[15px] leading-[1.7] text-ink">
                  {post.subtitle || '—'}
                </p>

                <div className="border-t border-mist pt-5">
                  <p className={`mb-3 ${EYEBROW}`}>Need a quote?</p>
                  <Link href="/contact" className="btn-primary w-full justify-center">
                    GET A QUOTE
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Other services */}
              <p className={`mb-5 ${EYEBROW}`}>Other Services</p>
              <ul className="flex flex-col">
                {otherPosts.map(p => (
                  <li key={p.slug} className="border-b border-mist first:border-t">
                    <Link
                      href={`/services/${p.slug}`}
                      className="group flex items-center justify-between gap-3 py-4"
                    >
                      <span className="text-sm font-semibold text-ink transition-colors group-hover:text-primary">
                        {p.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* CTA — full width */}
        <section className="relative flex min-h-[42vh] flex-col items-center justify-center overflow-hidden bg-night px-12 py-24 text-center text-white max-md:min-h-0 max-md:px-6 max-md:py-16">
          <div className="absolute inset-0 opacity-[0.12]">
            <img
              src="/rotogravure.webp"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="relative z-10 mb-5 max-w-[760px] font-display text-[clamp(36px,4.5vw,68px)] uppercase leading-none text-white">
            NEED THIS <span className="text-primary">PRODUCT?</span>
          </h2>
          <p className="relative z-10 mb-8 max-w-[440px] text-[15px] leading-[1.7] text-white/60">
            Get in touch with our team for a custom quote or to request a
            sample.
          </p>
          <div className="relative z-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              CONTACT US
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="btn-secondary--white">
              ALL SERVICES
            </Link>
          </div>
        </section>

        {/* Prev / Next */}
        <nav className="border-b border-mist px-14 py-10 max-md:px-6">
          <div className="flex justify-between gap-6">
            {prevPost ? (
              <Link
                href={`/services/${prevPost.slug}`}
                className="group flex flex-col items-start"
              >
                <span className={`mb-2 ${EYEBROW}`}>Previous</span>
                <span className="text-[15px] font-semibold text-ink transition-colors group-hover:text-primary">
                  ← {prevPost.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {nextPost && (
              <Link
                href={`/services/${nextPost.slug}`}
                className="group flex flex-col items-end text-right"
              >
                <span className={`mb-2 ${EYEBROW}`}>Next</span>
                <span className="text-[15px] font-semibold text-ink transition-colors group-hover:text-primary">
                  {nextPost.title} →
                </span>
              </Link>
            )}
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
