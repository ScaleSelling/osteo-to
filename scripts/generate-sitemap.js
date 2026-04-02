const fs = require('fs');

// Configuration
const SITEMAP_PATH = './public/sitemap.xml';
const BASE_URL = 'https://osteowellto.com';
const API_URL = 'https://s9zv1vnvqw.wpdns.site/wp-json/wp/v2/posts?_embed&per_page=100';

async function generateSitemap() {
  console.log('Generating sitemap...');
  try {
    // 1. Fetch Posts from WordPress
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`Failed to fetch posts: ${response.statusText}`);
    const posts = await response.json();

    // 2. Define Static Routes
    const staticUrls = [
      { loc: '/', priority: '1.0', freq: 'weekly' },
      { loc: '/services', priority: '0.8', freq: 'monthly' },
      { loc: '/about', priority: '0.8', freq: 'monthly' },
      { loc: '/blog', priority: '0.8', freq: 'daily' },
      { loc: '/contact', priority: '0.7', freq: 'monthly' }
    ];

    // 3. Build XML
    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Add Static URLs
    staticUrls.forEach(page => {
      sitemap += `
  <url>
    <loc>${BASE_URL}${page.loc}</loc>
    <changefreq>${page.freq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    });

    // Add Dynamic Blog Post URLs
    posts.forEach(post => {
      const date = post.modified ? post.modified.split('T')[0] : post.date.split('T')[0];
      sitemap += `
  <url>
    <loc>${BASE_URL}/blog/${post.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <lastmod>${date}</lastmod>
  </url>`;
    });

    sitemap += `
</urlset>`;

    // 4. Write to file
    fs.writeFileSync(SITEMAP_PATH, sitemap);
    console.log(`✅ Sitemap generated successfully at ${SITEMAP_PATH} with ${posts.length} blog posts.`);

  } catch (error) {
    console.error('❌ Error generating sitemap:', error);
    process.exit(1);
  }
}

generateSitemap();