import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PostCard from '@/pages/blog/components/PostCard';
import { blogPosts } from '@/mocks/blog';
import { useSeo, SITE_NAME, SITE_URL, absoluteUrl } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const BLOG_DESCRIPTION =
  'Honest, island-grade advice on car care, paint protection, and keeping your vehicle showroom-fresh in Hawaii\u2019s climate.';

const BLOG_SCHEMA = graph([
  webPageNode({
    path: '/blog',
    type: 'CollectionPage',
    name: "Car Care & Detailing Blog | Pacific Mobile Detailing",
    description: BLOG_DESCRIPTION,
  }),
  {
    '@type': 'Blog',
    '@id': `${absoluteUrl('/blog')}#blog`,
    url: absoluteUrl('/blog'),
    name: "Car Care & Detailing Blog",
    description: BLOG_DESCRIPTION,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      description: post.excerpt,
      datePublished: post.date,
      author: { '@type': 'Organization', name: SITE_NAME },
    })),
  },
  breadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]),
]);

export default function BlogPage() {
  useSeo({
    title: "Car Care & Detailing Blog | Pacific Mobile Detailing O'ahu HI",
    description: "Read car care and detailing tips for Honolulu and O'ahu drivers — pricing guides, ceramic coating advice, and more. Explore our latest posts today.",
    path: '/blog',
    keywords: "car detailing blog Oahu, car care tips Hawaii, ceramic coating advice, detailing cost guides Honolulu",
  });

  useJsonLd('blog', BLOG_SCHEMA);

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 bg-background-950 overflow-hidden">
          <div
            className="absolute inset-0 bg-center bg-cover opacity-30"
            style={{
              backgroundImage:
                'url(https://readdy.ai/api/search-image?query=Dark%20moody%20detail%20of%20a%20glossy%20car%20hood%20being%20polished%20with%20soft%20teal%20and%20orange%20studio%20lighting%20automotive%20detailing%20close%20up%20photography%20high%20contrast%20cinematic%20premium%20commercial%20aesthetic&width=1600&height=700&seq=blog-index-header&orientation=landscape)',
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background-950/70 via-background-950/55 to-background-950" aria-hidden="true" />

          <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
            <span className="inline-block font-oswald text-[11px] tracking-[0.4em] uppercase text-primary-400 mb-5">
              Detailing Insights
            </span>
            <h1 className="font-oswald font-bold text-4xl md:text-6xl lg:text-7xl text-foreground-100 tracking-[0.04em] uppercase leading-[0.95]">
              The Blog
            </h1>
            <p className="mt-6 max-w-2xl text-foreground-300 text-[14px] md:text-[15px] leading-relaxed tracking-wide">
              Honest, island-grade advice on car care, paint protection, and keeping your
              vehicle showroom-fresh in Hawaii&apos;s climate.
            </p>
          </div>
        </section>

        {/* Post grid */}
        <section className="max-w-[1400px] mx-auto px-8 md:px-16 py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}