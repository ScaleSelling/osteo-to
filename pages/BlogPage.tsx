import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';
import { useSEO } from '../hooks/useSEO';

const BlogPage: React.FC = () => {
  useSEO({
    title: 'Blog',
    description: 'Read expert articles on osteopathy, wellness tips, pain management, and holistic health from Toronto Osteopathy & Wellness. Stay informed about your health journey.',
    canonical: '/blog'
  });

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Fetch posts embedded to get featured images and author info
        const response = await fetch('/api/posts?per_page=9');
        if (!response.ok) {
          throw new Error('Failed to fetch blog posts');
        }
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
        setError('Unable to load articles at this time. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Helper to strip HTML tags for the excerpt if needed, though WP provides a rendered excerpt
  const createMarkup = (html: string) => {
    return { __html: html };
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-light min-h-screen"
    >
      {/* --- Page Header --- */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-20 bg-primary text-white text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-white/5 skew-y-3 origin-top-left" />
        <div className="container mx-auto relative z-10">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            Wellness Resources
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-6">
            Latest News & Insights
          </h1>
          <p className="text-gray-300 max-w-xl mx-auto text-lg">
            Expert advice on holistic health, osteopathy, and family wellness from our team of practitioners.
          </p>
        </div>
      </section>

      {/* --- Blog Grid --- */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
              <p className="text-gray-500">Loading articles...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-500 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="text-primary underline font-semibold"
              >
                Try refreshing
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, idx) => {
                const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url 
                  || 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=800&auto=format&fit=crop'; // Fallback image
                
                const authorName = post._embedded?.['author']?.[0]?.name || 'Toronto Osteopathy';
                const date = new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                });

                return (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100"
                  >
                    {/* Image */}
                    <div className="h-60 overflow-hidden relative">
                      <img 
                        src={featuredImage} 
                        alt={post.title.rendered}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                        <span className="flex items-center gap-1"><Calendar size={14} /> {date}</span>
                        <span className="flex items-center gap-1"><User size={14} /> {authorName}</span>
                      </div>

                      <Link to={`/blog/${post.slug}`}>
                        <h2 
                          className="font-serif text-xl font-bold text-dark mb-3 leading-snug group-hover:text-primary transition-colors hover:text-primary cursor-pointer"
                          dangerouslySetInnerHTML={createMarkup(post.title.rendered)}
                        />
                      </Link>

                      <div 
                        className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3"
                        dangerouslySetInnerHTML={createMarkup(post.excerpt.rendered)}
                      />

                      <div className="mt-auto pt-6 border-t border-gray-50">
                        <Link 
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-2 text-secondary font-bold text-sm uppercase tracking-wide hover:text-primary transition-colors group-hover:translate-x-1 duration-300"
                        >
                          Read Article <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default BlogPage;