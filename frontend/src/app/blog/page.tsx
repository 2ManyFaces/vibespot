import { API_URL } from '@/lib/api';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Tag } from 'lucide-react';

async function getBlogPosts() {
  try {
    const res = await fetch(`${API_URL}/blog`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  } catch {
    return { data: [] };
  }
}

export const metadata = {
  title: 'Blog & Guides | VibeSpot',
  description: 'Curated city guides, neighbourhood spotlights, and editorial features about Dhaka.',
};

export default async function BlogPage() {
  const { data: posts } = await getBlogPosts();

  // Find the post marked as featured, fallback to the latest if none exists
  const featured = posts?.find((p: any) => p.is_featured) || posts?.[0];
  
  // All other posts excluding the featured one
  const rest = posts?.filter((p: any) => p.id !== featured?.id) || [];

  return (
    <div className="pb-16 sm:pb-24">

      <header className="mx-auto max-w-7xl space-y-2 px-4 pb-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl" style={{ color: 'var(--text-primary)' }}>
          City guides and stories
        </h1>
        <p className="max-w-xl text-base sm:text-lg" style={{ color: 'var(--text-muted)' }}>
          Neighbourhood spotlights and insider tips from the VibeSpot team.
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-12 sm:space-y-16">

        {/* Featured Post */}
        {featured && (
          <section>
            <div className="text-xs font-bold text-brand-500 mb-4 sm:mb-6">Featured Story</div>
            <Link href={`/blog/${featured.slug}`}>
              <div
                className="group grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <div className="relative h-56 sm:h-72 lg:h-auto lg:min-h-[22rem] overflow-hidden">
                  <img
                    src={featured.featured_image_url?.startsWith('http') ? featured.featured_image_url : `${featured.featured_image_url}`}
                    alt={featured.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                </div>
                <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-center gap-4 sm:gap-5">
                  <div className="flex flex-wrap gap-2">
                    {(featured.tags || []).map((tag: string) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full font-medium text-brand-400"
                        style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug group-hover:text-brand-500 transition-colors" style={{ color: 'var(--text-primary)' }}>
                    {featured.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                    {featured.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-1 sm:mt-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span>{featured.published_at}</span>
                      <span>·</span>
                      <span>{featured.author_name}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-500">
                      Read More <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* All Posts Grid */}
        {rest.length > 0 && (
          <section>
            <div className="text-xs font-bold text-brand-500 mb-4 sm:mb-6">More Guides</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {rest.map((post: any) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <article
                    className="group rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.featured_image_url?.startsWith('http') ? post.featured_image_url : `${post.featured_image_url}`}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5 flex flex-col flex-grow gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {(post.tags || []).slice(0, 2).map((tag: string) => (
                          <span
                            key={tag}
                            className="text-xs font-semibold px-2 py-0.5 rounded-full text-brand-400"
                            style={{ backgroundColor: 'var(--bg-elevated)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="font-bold text-base leading-snug group-hover:text-brand-500 transition-colors" style={{ color: 'var(--text-primary)' }}>
                        {post.title}
                      </h3>
                      <p className="text-sm line-clamp-2 flex-grow" style={{ color: 'var(--text-muted)' }}>
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs pt-2" style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}>
                        <Calendar className="h-3 w-3 shrink-0" />
                        <span>{post.published_at}</span>
                        <span>·</span>
                        <span>{post.author_name}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(!posts || posts.length === 0) && (
          <div className="text-center py-20 sm:py-32 px-4 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <p style={{ color: 'var(--text-muted)' }}>No blog posts found. Make sure the backend is running.</p>
          </div>
        )}

      </div>
    </div>
  );
}

