import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
}

const SITE_URL = 'https://osteowellto.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export function useSEO({ title, description, canonical, ogImage, ogType = 'website' }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | Toronto Osteopathy & Wellness`;
    const oldTitle = document.title;
    document.title = fullTitle;

    const metaUpdates: { selector: string; attr: string; value: string; oldValue?: string | null }[] = [];

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attrName = isProperty ? 'property' : 'name';
      const selector = `meta[${attrName}='${name}']`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      const oldContent = meta?.content || null;
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attrName, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
      
      metaUpdates.push({ selector, attr: 'content', value: content, oldValue: oldContent });
    };

    setMeta('description', description);
    setMeta('og:title', fullTitle, true);
    setMeta('og:description', description, true);
    setMeta('og:type', ogType, true);
    setMeta('og:image', ogImage || DEFAULT_OG_IMAGE, true);
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage || DEFAULT_OG_IMAGE);

    let oldCanonical: string | null = null;
    let oldOgUrl: string | null = null;
    
    if (canonical) {
      setMeta('og:url', `${SITE_URL}${canonical}`, true);
      
      let link = document.querySelector("link[rel='canonical']") as HTMLLinkElement;
      oldCanonical = link?.href || null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = `${SITE_URL}${canonical}`;
    }

    return () => {
      document.title = oldTitle;
      
      metaUpdates.forEach(({ selector, oldValue }) => {
        const meta = document.querySelector(selector) as HTMLMetaElement;
        if (meta) {
          if (oldValue !== null) {
            meta.content = oldValue;
          }
        }
      });
      
      if (canonical && oldCanonical) {
        const link = document.querySelector("link[rel='canonical']") as HTMLLinkElement;
        if (link) {
          link.href = oldCanonical;
        }
      }
    };
  }, [title, description, canonical, ogImage, ogType]);
}
