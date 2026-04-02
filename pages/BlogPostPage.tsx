import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Clock, Loader2, Share2 } from 'lucide-react';
import { BlogPost } from '../types';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        // Fetch specific post by slug
        const response = await fetch(`/api/posts/${slug}`);
        if (!response.ok) {
          throw new Error('Failed to fetch post');
        }
        const data = await response.json();
        
        const post = Array.isArray(data) ? data[0] : data;
        if (post && post.id) {
          setPost(post);
        } else {
          setError('Article not found.');
        }
      } catch (err) {
        console.error(err);
        setError('Unable to load this article.');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug]);

  // Handle SEO Metadata and JSON-LD
  useEffect(() => {
    if (post) {
      const SITE_URL = 'https://osteowellto.com';
      const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
      const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || `${SITE_URL}/og-image.jpg`;
      
      // 1. Update Document Title (truncated to stay under 60 chars)
      const oldTitle = document.title;
      const BRAND_SUFFIX = ' | Toronto Osteopathy & Wellness';
      const maxTitleLen = 60 - BRAND_SUFFIX.length;
      let truncatedTitle = post.title.rendered.replace(/<[^>]+>/g, '');
      if (truncatedTitle.length > maxTitleLen) {
        truncatedTitle = truncatedTitle.substring(0, maxTitleLen - 1).replace(/\s+\S*$/, '') + '\u2026';
      }
      const docTitle = `${truncatedTitle}${BRAND_SUFFIX}`;
      document.title = docTitle;

      // 2. Update Meta Description
      const cleanExcerpt = post.excerpt.rendered.replace(/<[^>]+>/g, '').substring(0, 160).trim();
      let metaDesc = document.querySelector("meta[name='description']");
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      const oldDesc = metaDesc.getAttribute('content');
      metaDesc.setAttribute('content', cleanExcerpt);

      // 3. Update/Create Canonical Link
      let canonicalLink = document.querySelector("link[rel='canonical']") as HTMLLinkElement;
      const oldCanonical = canonicalLink?.href;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.href = canonicalUrl;

      // 4. Update Open Graph Tags
      const updateMeta = (property: string, content: string) => {
        let meta = document.querySelector(`meta[property='${property}']`) as HTMLMetaElement;
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('property', property);
          document.head.appendChild(meta);
        }
        meta.content = content;
      };
      
      updateMeta('og:title', docTitle);
      updateMeta('og:description', cleanExcerpt);
      updateMeta('og:url', canonicalUrl);
      updateMeta('og:type', 'article');
      updateMeta('og:image', featuredImage);
      
      // 5. Update Twitter Tags
      const updateTwitter = (name: string, content: string) => {
        let meta = document.querySelector(`meta[name='${name}']`) as HTMLMetaElement;
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('name', name);
          document.head.appendChild(meta);
        }
        meta.content = content;
      };
      
      updateTwitter('twitter:title', docTitle);
      updateTwitter('twitter:description', cleanExcerpt);
      updateTwitter('twitter:image', featuredImage);

      // 6. Inject JSON-LD Structure Data for Articles
      const scriptId = 'article-json-ld';
      let script = document.getElementById(scriptId) as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }

      const structuredData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `https://osteowellto.com/blog/${post.slug}`
        },
        "headline": post.title.rendered,
        "image": post._embedded?.['wp:featuredmedia']?.[0]?.source_url || "https://osteowellto.com/og-image.jpg",
        "datePublished": post.date,
        "dateModified": post.modified || post.date,
        "author": {
          "@type": "Person",
          "name": "Alok Kumar, DOMP"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Toronto Osteopathy & Wellness",
          "logo": {
            "@type": "ImageObject",
            "url": "https://osteowellto.com/logo.png"
          }
        },
        "description": cleanExcerpt
      };
      
      script.textContent = JSON.stringify(structuredData);

      // Cleanup function to reset title/meta when leaving page
      return () => {
        document.title = oldTitle;
        if (oldDesc) {
          metaDesc?.setAttribute('content', oldDesc);
        } else {
          metaDesc?.remove();
        }
        if (oldCanonical) {
          canonicalLink.href = oldCanonical;
        }
        script.remove();
      };
    }
  }, [post]);


  const createMarkup = (html: string) => {
    return { __html: html };
  };

  const cleanContent = (html: string, hasFeaturedImage: boolean) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // 1. Remove all H1s (The page title is already rendered in the header)
    doc.querySelectorAll('h1').forEach(el => el.remove());

    // 2. Remove the first image / figure ONLY when a featured image is already shown
    //    above the article. Without this guard, posts that have no WP featured image
    //    set would lose their first content image unnecessarily.
    if (hasFeaturedImage) {
      const firstImg = doc.querySelector('img');
      if (firstImg) {
        const figure = firstImg.closest('figure');
        if (figure) {
          figure.remove();
        } else {
          const parent = firstImg.parentElement;
          if (parent && (parent.tagName === 'P' || parent.tagName === 'DIV')) {
            if ((parent.textContent || '').trim().length === 0) {
              parent.remove();
            } else {
              firstImg.remove();
            }
          } else {
            firstImg.remove();
          }
        }
      }
    }

    // 3. Unwrap bare <div> elements (Elementor structural containers).
    //    After server-side sanitization all Elementor divs have no class/id/style/data
    //    attributes — they are pure layout noise. Replace each one with its children.
    //    Iterate in reverse document order so inner divs are unwrapped first.
    const divs = Array.from(doc.querySelectorAll('div'));
    for (let i = divs.length - 1; i >= 0; i--) {
      const div = divs[i];
      // Only unwrap divs that have no attributes at all (bare structural containers)
      if (div.attributes.length === 0 && div.parentNode) {
        const frag = doc.createDocumentFragment();
        while (div.firstChild) frag.appendChild(div.firstChild);
        div.parentNode.replaceChild(frag, div);
      }
    }

    // 4. Wrap every <table> in a div so overflow-hidden + border-radius work
    //    (border-collapse on a <table> prevents overflow-hidden from clipping)
    doc.querySelectorAll('table').forEach(table => {
      const wrapper = doc.createElement('div');
      wrapper.className = 'blog-table-wrap';
      table.parentNode!.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });

    return doc.body.innerHTML;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light pt-40 md:pt-48 flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-light pt-40 md:pt-48 pb-20 text-center px-4">
        <h2 className="font-serif text-3xl text-primary font-bold mb-4">Oops!</h2>
        <p className="text-gray-600 mb-8">{error || "We couldn't find the article you're looking for."}</p>
        <Link to="/blog" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-all">
          <ArrowLeft size={18} /> Back to Blog
        </Link>
      </div>
    );
  }

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const AUTHOR_MAP: Record<string, string> = {
    osteowellto: 'Alok Kumar, DOMP',
    admin: 'Alok Kumar, DOMP',
    osteorehabto: 'Alok Kumar, DOMP',
  };
  const rawAuthor = (post._embedded?.['author']?.[0]?.name || '').toLowerCase();
  const authorName = AUTHOR_MAP[rawAuthor] || 'Alok Kumar, DOMP';
  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white min-h-screen"
    >
      {/* --- Article Header --- */}
      <div className="pt-40 md:pt-48 pb-12 bg-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-8 text-sm font-medium">
            <ArrowLeft size={16} /> Back to All Articles
          </Link>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6">
            <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full font-semibold text-xs uppercase tracking-wide">
              News
            </span>
            <span className="flex items-center gap-2"><Calendar size={16} /> {date}</span>
            <span className="flex items-center gap-2"><User size={16} /> {authorName}</span>
          </div>

          <h1 
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight"
            dangerouslySetInnerHTML={createMarkup(post.title.rendered)}
          />
        </div>
      </div>

      {/* --- Featured Image --- */}
      {featuredImage && (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl mb-12">
          <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video relative z-10">
            <img 
              src={featuredImage} 
              alt={post.title.rendered} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* --- Main Content --- */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl pb-24">
        {/* Updated Prose Classes for better spacing, readability, links, and table styling */}
        <div
          className="prose prose-lg max-w-none text-gray-600 leading-loose
          prose-headings:font-serif prose-headings:text-primary prose-headings:font-bold
          prose-a:text-secondary prose-a:font-semibold prose-a:underline prose-a:decoration-secondary/50 prose-a:underline-offset-4
          hover:prose-a:text-primary hover:prose-a:decoration-primary hover:prose-a:bg-secondary/5 prose-a:transition-all
          prose-img:rounded-3xl prose-img:shadow-xl prose-img:my-10
          [&_a]:text-secondary [&_a]:font-semibold [&_a]:underline [&_a]:decoration-secondary/50 [&_a]:underline-offset-4
          [&_a:hover]:text-primary [&_a:hover]:decoration-primary [&_a:hover]:bg-secondary/5
          [&_img]:rounded-3xl [&_img]:shadow-xl [&_img]:my-10 [&_img]:w-full [&_img]:object-cover
          [&_p]:mb-8 [&_p]:text-lg
          [&_h2]:text-3xl [&_h2]:text-primary [&_h2]:mt-14 [&_h2]:mb-6 [&_h2]:font-bold [&_h2]:font-serif
          [&_h3]:text-2xl [&_h3]:text-primary [&_h3]:mt-10 [&_h3]:mb-4 [&_h3]:font-bold [&_h3]:font-serif
          [&_h4]:text-xl [&_h4]:mt-8 [&_h4]:mb-3 [&_h4]:font-bold [&_h4]:font-serif [&_h4]:text-dark
          [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-8 [&_ul]:space-y-2
          [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-8 [&_ol]:space-y-2
          [&_li]:text-lg
          [&_strong]:text-dark [&_strong]:font-semibold
          [&_blockquote]:border-l-4 [&_blockquote]:border-secondary [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-gray-700 [&_blockquote]:my-8
          [&_.blog-table-wrap]:overflow-hidden [&_.blog-table-wrap]:rounded-2xl [&_.blog-table-wrap]:shadow-md [&_.blog-table-wrap]:my-10 [&_.blog-table-wrap]:bg-white
          [&_table]:w-full [&_table]:border-collapse
          [&_thead]:bg-primary [&_thead]:text-white
          [&_th]:!bg-primary [&_th]:!text-white [&_th]:p-4 [&_th]:text-left [&_th]:font-serif [&_th]:font-semibold [&_th]:tracking-wide [&_th]:border-none
          [&_td]:p-4 [&_td]:border-b [&_td]:border-gray-100 [&_td]:text-base [&_td]:align-top
          [&_tr:nth-child(even)]:bg-gray-50/50
          [&_tr:hover]:bg-gray-50"
          dangerouslySetInnerHTML={{ __html: cleanContent(post.content.rendered, !!featuredImage) }}
        />

        {/* --- Related Reading --- */}
        <div className="mt-16 pt-8 border-t border-gray-100">
          <h2 className="font-serif text-2xl font-bold text-primary mb-6">Related Reading</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link to="/services/osteopathy" className="block p-4 rounded-xl bg-gray-50 hover:bg-secondary/5 transition-colors no-underline">
              <span className="font-semibold text-primary">Osteopathic Manual Therapy</span>
              <p className="text-sm text-gray-600 mt-1">Learn how osteopathy treats the root cause of pain with hands-on assessment.</p>
            </Link>
            <Link to="/back-pain-treatment-toronto" className="block p-4 rounded-xl bg-gray-50 hover:bg-secondary/5 transition-colors no-underline">
              <span className="font-semibold text-primary">Back Pain Treatment in Toronto</span>
              <p className="text-sm text-gray-600 mt-1">Discover effective osteopathic approaches for chronic and acute back pain.</p>
            </Link>
            <Link to="/neck-pain-treatment-toronto" className="block p-4 rounded-xl bg-gray-50 hover:bg-secondary/5 transition-colors no-underline">
              <span className="font-semibold text-primary">Neck Pain Treatment in Toronto</span>
              <p className="text-sm text-gray-600 mt-1">Find relief from neck pain, headaches, and tech neck with manual therapy.</p>
            </Link>
            <Link to="/sciatica-treatment-toronto" className="block p-4 rounded-xl bg-gray-50 hover:bg-secondary/5 transition-colors no-underline">
              <span className="font-semibold text-primary">Sciatica Treatment in Toronto</span>
              <p className="text-sm text-gray-600 mt-1">Effective sciatica relief through osteopathic techniques and rehabilitation.</p>
            </Link>
          </div>
        </div>

        {/* --- Share / CTA --- */}
        <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-4">
              <span className="font-serif font-bold text-dark">Share this article:</span>
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-secondary hover:text-white transition-colors">
                 <Share2 size={18} />
              </button>
           </div>
           
           <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-primary/90 transition-transform hover:-translate-y-1">
              Book an Appointment
           </a>
        </div>
      </div>

    </motion.article>
  );
};

export default BlogPostPage;