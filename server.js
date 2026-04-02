import express from 'express';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(compression());
const PORT = process.env.PORT || 5000;

app.use((req, res, next) => {
  const host = req.hostname || req.headers.host;
  if (host && host.startsWith('www.')) {
    const newHost = host.replace(/^www\./, '');
    return res.redirect(301, `https://${newHost}${req.originalUrl}`);
  }
  next();
});

app.get('/our-services', (req, res) => {
  res.redirect(301, '/services');
});

app.get('/home', (req, res) => {
  res.redirect(301, '/');
});

app.get('/book-now', (req, res) => {
  res.redirect(302, 'https://osteorehabto.janeapp.com/');
});

const WORDPRESS_API = 'https://s9zv1vnvqw.wpdns.site/wp-json/wp/v2';
const SITE_URL = 'https://osteowellto.com';

function stripHtml(html) {
  return html.replace(/<[^>]*>/g, '').trim();
}

function sanitizeWordPressContent(html) {
  let content = html;
  
  content = content.replace(/<!DOCTYPE[^>]*>/gi, '');
  content = content.replace(/<html[^>]*>|<\/html>/gi, '');
  content = content.replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '');
  content = content.replace(/<body[^>]*>|<\/body>/gi, '');
  content = content.replace(/<meta[^>]*>/gi, '');
  
  content = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  content = content.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  content = content.replace(/<link[^>]*>/gi, '');
  
  content = content.replace(/\sdata-[a-z-]+="[^"]*"/gi, '');
  content = content.replace(/\sclass="[^"]*elementor[^"]*"/gi, '');
  
  content = content.replace(/<div[^>]*class="[^"]*elementor-widget-html[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
  
  content = content.replace(/\s+/g, ' ').trim();
  
  return content;
}

// Sanitize post content for the client-side API proxy.
// Handles Google Docs exports (base64 images, c-class spans) and Elementor HTML.
// Pass postTitle (HTML-rendered) to also strip a duplicate title paragraph.
function sanitizePostContent(html, postTitle) {
  if (!html) return html;
  let content = html;

  // 1. Strip inline base64 images (Google Docs exports embed huge data URIs)
  content = content.replace(/<figure[^>]*>\s*<img[^>]+src="data:[^"]*"[^>]*\/?>\s*(?:<figcaption[^>]*>[\s\S]*?<\/figcaption>)?\s*<\/figure>/gi, '');
  content = content.replace(/<img[^>]+src="data:[^"]*"[^>]*\/?>/gi, '');

  // 2. Unwrap Google redirect URLs produced by Google Docs copy-paste.
  //    href="https://www.google.com/url?q=REAL_URL&sa=D&..." → href="REAL_URL"
  content = content.replace(/href="https:\/\/www\.google\.com\/url\?q=([^&"]+)[^"]*"/gi, (_, encodedUrl) => {
    try { return `href="${decodeURIComponent(encodedUrl)}"`; } catch { return `href="${encodedUrl}"`; }
  });

  // 2b. Upgrade any remaining plain http:// links to https:// to avoid mixed-content warnings
  content = content.replace(/href="http:\/\//gi, 'href="https://');

  // 3. Strip data-* attributes (Elementor and WordPress block attributes)
  //    Pattern must include underscores to match e.g. data-element_type, data-widget_type
  content = content.replace(/\s+data-[\w-]+(?:="[^"]*")?/gi, '');

  // 4. Strip class attributes from all elements (cleans Elementor and Google Docs class names)
  content = content.replace(/\s+class="[^"]*"/gi, '');

  // 5. Strip id attributes added by editors
  content = content.replace(/\s+id="[^"]*"/gi, '');

  // 6. Strip editor-specific inline styles (overflow, transform, inline-block positioning)
  //    that Google Docs and Elementor add but carry no visual meaning in a prose context.
  content = content.replace(/\s+style="[^"]*(?:overflow|(?:webkit-)?transform|display\s*:\s*inline-block)[^"]*"/gi, '');

  // 7. Remove empty spans (Google Docs uses these as line spacers)
  content = content.replace(/<span[^>]*>\s*<\/span>/gi, '');

  // 8. Remove empty paragraphs left behind after stripping images/spans
  content = content.replace(/<p[^>]*>\s*(?:<br\s*\/?>)?\s*<\/p>/gi, '');

  // 9. Remove duplicate title paragraph: Google Docs exports include the article title
  //    as the first plain paragraph. Strip any paragraph whose plain-text content
  //    exactly matches the post title.
  if (postTitle) {
    const plainTitle = postTitle.replace(/<[^>]*>/g, '').trim();
    if (plainTitle) {
      content = content.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (match, inner) => {
        const plainInner = inner.replace(/<[^>]*>/g, '').trim();
        return plainInner === plainTitle ? '' : match;
      });
    }
  }

  // 9. Collapse excessive whitespace
  content = content.replace(/\n{3,}/g, '\n\n');

  return content.trim();
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function fetchBlogPost(slug) {
  try {
    const response = await fetch(`${WORDPRESS_API}/posts?slug=${slug}&_embed`);
    if (!response.ok) return null;
    const data = await response.json();
    if (data.length === 0) return null;
    const post = data[0];
    const titleRendered = post.title?.rendered;
    post.content = { ...post.content, rendered: sanitizePostContent(post.content?.rendered, titleRendered) };
    post.excerpt = { ...post.excerpt, rendered: sanitizePostContent(post.excerpt?.rendered) };
    return post;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

async function fetchBlogPosts() {
  try {
    const response = await fetch(`${WORDPRESS_API}/posts?_embed&per_page=20`);
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

async function fetchAllBlogPosts() {
  const posts = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    try {
      const response = await fetch(`${WORDPRESS_API}/posts?per_page=100&page=${page}&_fields=slug,modified`);
      if (!response.ok) break;
      
      const data = await response.json();
      if (data.length === 0) {
        hasMore = false;
      } else {
        posts.push(...data);
        page++;
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      hasMore = false;
    }
  }

  return posts;
}

function generateSitemapIndex() {
  const today = new Date().toISOString().split('T')[0];
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap-pages.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-blog.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;
}

function generatePagesSitemap() {
  const staticPages = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/services', changefreq: 'monthly', priority: '0.8' },
    { loc: '/about', changefreq: 'monthly', priority: '0.8' },
    { loc: '/blog', changefreq: 'daily', priority: '0.8' },
    { loc: '/contact', changefreq: 'monthly', priority: '0.7' },
    { loc: '/osteopath-near-me-toronto', changefreq: 'monthly', priority: '0.8' },
    { loc: '/back-pain-treatment-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/neck-pain-treatment-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/sports-injury-osteopathy-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/sciatica-treatment-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/tmj-treatment-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/osteopathy-north-york', changefreq: 'monthly', priority: '0.8' },
    { loc: '/osteopathy-midtown-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/osteopathy-scarborough', changefreq: 'monthly', priority: '0.7' },
    { loc: '/massage-therapy-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/craniosacral-therapy-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/visceral-manipulation-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/what-is-osteopathy', changefreq: 'monthly', priority: '0.7' },
    { loc: '/faq', changefreq: 'monthly', priority: '0.6' },
    { loc: '/osteopathy-east-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/osteopathy-west-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/osteopathy-central-toronto', changefreq: 'monthly', priority: '0.7' },
    { loc: '/services/osteopathy', changefreq: 'monthly', priority: '0.9' },
    { loc: '/services/rmt', changefreq: 'monthly', priority: '0.8' },
    { loc: '/services/pediatric-infant-care', changefreq: 'monthly', priority: '0.9' },
    { loc: '/services/general-osteopathy', changefreq: 'monthly', priority: '0.9' },
    { loc: '/back-pain-sciatica', changefreq: 'monthly', priority: '0.9' },
    { loc: '/pediatric-infant-osteopathy', changefreq: 'monthly', priority: '0.9' },
    { loc: '/registered-massage-therapy', changefreq: 'monthly', priority: '0.8' },
    { loc: '/osteopath-posture-correction', changefreq: 'monthly', priority: '0.9' },
    { loc: '/herniated-disc-treatment-toronto', changefreq: 'monthly', priority: '0.9' },
    { loc: '/alok-kumar-osteopath-toronto', changefreq: 'monthly', priority: '0.9' },
    { loc: '/book', changefreq: 'monthly', priority: '0.9' },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;
  for (const page of staticPages) {
    xml += `  <url>
    <loc>${SITE_URL}${page.loc}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
  }
  xml += `</urlset>`;
  return xml;
}

function generateBlogSitemap(posts) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;
  for (const post of posts) {
    const lastmod = post.modified ? post.modified.split('T')[0] : new Date().toISOString().split('T')[0];
    xml += `  <url>
    <loc>${SITE_URL}/blog/${post.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
`;
  }
  xml += `</urlset>`;
  return xml;
}

function injectSSRContent(html, title, description, canonical, content, jsonLd, ogImage) {
  let modifiedHtml = html;
  
  modifiedHtml = modifiedHtml.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(title)}</title>`
  );
  
  modifiedHtml = modifiedHtml.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  
  modifiedHtml = modifiedHtml.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${SITE_URL}${canonical}" />`
  );
  
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  
  modifiedHtml = modifiedHtml.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${SITE_URL}${canonical}" />`
  );

  if (ogImage) {
    modifiedHtml = modifiedHtml.replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
    );
    modifiedHtml = modifiedHtml.replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
    );
  }

  modifiedHtml = modifiedHtml.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  
  modifiedHtml = modifiedHtml.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  
  if (jsonLd) {
    const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
    const scriptTags = schemas.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
    modifiedHtml = modifiedHtml.replace('</head>', `${scriptTags}\n</head>`);
  }
  
  modifiedHtml = modifiedHtml.replace(
    '<div id="root"></div>',
    `<div id="root"><div style="max-width:800px;margin:0 auto;padding:100px 20px;">${content}</div></div>`
  );
  
  return modifiedHtml;
}

let indexHtml = '';
try {
  indexHtml = fs.readFileSync(path.join(__dirname, 'dist', 'index.html'), 'utf-8');
} catch (e) {
  console.log('index.html not found, will read on first request');
}

app.get('/sitemap.xml', (req, res) => {
  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(generateSitemapIndex());
});

app.get('/sitemap-pages.xml', (req, res) => {
  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(generatePagesSitemap());
});

app.get('/sitemap-blog.xml', async (req, res) => {
  try {
    const posts = await fetchAllBlogPosts();
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, max-age=1800');
    res.send(generateBlogSitemap(posts));
  } catch (error) {
    console.error('Blog sitemap generation error:', error);
    res.status(500).send('Error generating blog sitemap');
  }
});

app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain');
  res.send(`User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml`);
});

const CRM_API = 'https://services.leadconnectorhq.com';
const CRM_API_KEY = process.env.OSTEO_CRM_API_KEY;
const CRM_LOCATION_ID = process.env.OSTEO_CRM_LOCATION_ID;

app.use(express.json());

const bookingRateMap = new Map();
function bookingRateLimit(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60000;
  const maxRequests = 10;
  const entries = (bookingRateMap.get(ip) || []).filter(t => now - t < windowMs);
  if (entries.length >= maxRequests) {
    return res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
  }
  entries.push(now);
  bookingRateMap.set(ip, entries);
  next();
}

app.get('/api/booking/calendars', async (req, res) => {
  try {
    const response = await fetch(`${CRM_API}/calendars/?locationId=${CRM_LOCATION_ID}`, {
      headers: {
        'Authorization': `Bearer ${CRM_API_KEY}`,
        'Version': '2021-04-15',
        'Accept': 'application/json'
      }
    });
    if (!response.ok) {
      const err = await response.text();
      console.error('Scale Selling CRM calendars error:', response.status, err);
      return res.status(response.status).json({ error: 'Failed to fetch calendars' });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Scale Selling CRM calendars proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/booking/slots/:calendarId', async (req, res) => {
  try {
    const { startDate, endDate, timezone } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({ error: 'startDate and endDate are required' });
    }
    const params = new URLSearchParams({ startDate, endDate });
    if (timezone) params.append('timezone', timezone);
    const response = await fetch(`${CRM_API}/calendars/${req.params.calendarId}/free-slots?${params}`, {
      headers: {
        'Authorization': `Bearer ${CRM_API_KEY}`,
        'Version': '2021-04-15',
        'Accept': 'application/json'
      }
    });
    if (!response.ok) {
      const err = await response.text();
      console.error('Scale Selling CRM slots error:', response.status, err);
      return res.status(response.status).json({ error: 'Failed to fetch slots' });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Scale Selling CRM slots proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/booking/contact', bookingRateLimit, async (req, res) => {
  try {
    const { firstName, lastName, email, phone } = req.body;
    if (!firstName || !email) {
      return res.status(400).json({ error: 'firstName and email are required' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    const response = await fetch(`${CRM_API}/contacts/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CRM_API_KEY}`,
        'Version': '2021-07-28',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        firstName,
        lastName: lastName || '',
        email,
        phone: phone || '',
        locationId: CRM_LOCATION_ID
      })
    });
    if (!response.ok) {
      const err = await response.text();
      console.error('Scale Selling CRM contact error:', response.status, err);
      try {
        const errData = JSON.parse(err);
        if (errData.meta && errData.meta.contactId) {
          const existingId = errData.meta.contactId;
          // Update the existing contact with the latest patient info
          const updateRes = await fetch(`${CRM_API}/contacts/${existingId}`, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${CRM_API_KEY}`,
              'Version': '2021-07-28',
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({ firstName, lastName: lastName || '', email, phone: phone || '' })
          });
          if (!updateRes.ok) {
            const updateErr = await updateRes.text();
            console.error('Scale Selling CRM contact update error:', updateRes.status, updateErr);
          } else {
            console.log('Scale Selling CRM contact updated (duplicate):', existingId);
          }
          return res.json({ contact: { id: existingId } });
        }
      } catch (parseErr) {}
      return res.status(response.status).json({ error: 'Failed to create contact' });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Scale Selling CRM contact proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/booking/intake', bookingRateLimit, async (req, res) => {
  try {
    const { contactId, notes } = req.body;
    if (!contactId || !notes) {
      return res.status(400).json({ error: 'contactId and notes are required' });
    }
    if (typeof contactId !== 'string' || contactId.length > 100) {
      return res.status(400).json({ error: 'Invalid contactId' });
    }
    if (typeof notes !== 'string' || notes.length > 50000) {
      return res.status(400).json({ error: 'Notes content too large' });
    }
    const submittedAt = new Date().toLocaleString('en-CA', {
      timeZone: 'America/Toronto',
      dateStyle: 'full',
      timeStyle: 'short'
    });
    const timestampedNotes = `=== Intake Form Submitted: ${submittedAt} (Toronto) ===\n\n${notes}`;
    const response = await fetch(`${CRM_API}/contacts/${contactId}/notes`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CRM_API_KEY}`,
        'Version': '2021-07-28',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ body: timestampedNotes })
    });
    if (!response.ok) {
      const err = await response.text();
      console.error('Scale Selling CRM notes error:', response.status, err);
      return res.status(response.status).json({ error: 'Failed to save intake form' });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Scale Selling CRM notes proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Contact form endpoint — creates Scale Selling CRM contact with reason tag + message note
app.post('/api/contact', bookingRateLimit, async (req, res) => {
  try {
    const { firstName, lastName, email, phone, reason, message } = req.body;
    if (!firstName || !email) {
      return res.status(400).json({ error: 'firstName and email are required' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    const tags = ['Website Contact Form'];
    if (reason && typeof reason === 'string' && reason.length < 100) tags.push(reason);

    // 1. Create (or retrieve duplicate) Scale Selling CRM contact
    let contactId;
    const createRes = await fetch(`${CRM_API}/contacts/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CRM_API_KEY}`,
        'Version': '2021-07-28',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        firstName, lastName: lastName || '', email,
        phone: phone || '', locationId: CRM_LOCATION_ID,
        tags, source: 'Website Contact Form'
      })
    });

    if (!createRes.ok) {
      const errText = await createRes.text();
      console.error('Scale Selling CRM /api/contact create error:', createRes.status, errText);
      try {
        const errData = JSON.parse(errText);
        if (errData.meta?.contactId) {
          // Duplicate email — update existing contact with latest tags
          contactId = errData.meta.contactId;
          const updateRes = await fetch(`${CRM_API}/contacts/${contactId}`, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${CRM_API_KEY}`,
              'Version': '2021-07-28',
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({ firstName, lastName: lastName || '', phone: phone || '', tags })
          });
          if (!updateRes.ok) console.error('Scale Selling CRM contact update error:', updateRes.status);
        }
      } catch (_) {}
      if (!contactId) return res.status(createRes.status).json({ error: 'Failed to create contact' });
    } else {
      const createData = await createRes.json();
      contactId = createData.contact?.id || createData.id;
    }

    // 2. Attach message as a note (non-fatal if it fails)
    if (contactId && message && typeof message === 'string' && message.trim().length > 0) {
      const submittedAt = new Date().toLocaleString('en-CA', {
        timeZone: 'America/Toronto', dateStyle: 'full', timeStyle: 'short'
      });
      const noteLines = [
        `=== Website Contact Form: ${submittedAt} (Toronto) ===`,
        reason ? `Reason: ${reason}` : null,
        '',
        message.trim()
      ].filter(l => l !== null).join('\n');

      const noteRes = await fetch(`${CRM_API}/contacts/${contactId}/notes`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${CRM_API_KEY}`,
          'Version': '2021-07-28',
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ body: noteLines })
      });
      if (!noteRes.ok) console.error('Scale Selling CRM note error (non-fatal):', noteRes.status, await noteRes.text());
    }

    res.json({ success: true, contactId });
  } catch (error) {
    console.error('Scale Selling CRM contact form error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/booking/appointment', bookingRateLimit, async (req, res) => {
  try {
    const { calendarId, contactId, startTime, endTime, title } = req.body;
    if (!calendarId || !contactId || !startTime) {
      return res.status(400).json({ error: 'calendarId, contactId, and startTime are required' });
    }
    const response = await fetch(`${CRM_API}/calendars/events/appointments`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CRM_API_KEY}`,
        'Version': '2021-04-15',
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        calendarId,
        locationId: CRM_LOCATION_ID,
        contactId,
        startTime,
        endTime: endTime || '',
        title: title || 'Appointment',
        appointmentStatus: 'new',
        toNotify: true
      })
    });
    if (!response.ok) {
      const err = await response.text();
      console.error('Scale Selling CRM appointment error:', response.status, err);
      return res.status(response.status).json({ error: 'Failed to create appointment' });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Scale Selling CRM appointment proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/posts', async (req, res) => {
  try {
    const perPage = req.query.per_page || 20;
    const response = await fetch(`${WORDPRESS_API}/posts?_embed&per_page=${perPage}`);
    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch posts' });
    }
    const data = await response.json();
    const sanitized = data.map(post => ({
      ...post,
      content: { ...post.content, rendered: sanitizePostContent(post.content?.rendered, post.title?.rendered) },
      excerpt: { ...post.excerpt, rendered: sanitizePostContent(post.excerpt?.rendered) },
    }));
    res.json(sanitized);
  } catch (error) {
    console.error('API proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/posts/:slug', async (req, res) => {
  try {
    const response = await fetch(`${WORDPRESS_API}/posts?slug=${req.params.slug}&_embed`);
    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch post' });
    }
    const data = await response.json();
    if (data.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    const post = data[0];
    const sanitized = {
      ...post,
      content: { ...post.content, rendered: sanitizePostContent(post.content?.rendered, post.title?.rendered) },
      excerpt: { ...post.excerpt, rendered: sanitizePostContent(post.excerpt?.rendered) },
    };
    res.json(sanitized);
  } catch (error) {
    console.error('API proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Map WordPress usernames to display names for E-E-A-T / author credibility
const AUTHOR_DISPLAY_NAMES = {
  'osteowellto': 'Alok Kumar, DOMP',
  'admin': 'Alok Kumar, DOMP',
  'osteorehabto': 'Alok Kumar, DOMP',
};

app.get('/blog/:slug', async (req, res) => {
  try {
    if (!indexHtml) {
      indexHtml = fs.readFileSync(path.join(__dirname, 'dist', 'index.html'), 'utf-8');
    }
    
    const post = await fetchBlogPost(req.params.slug);
    
    if (!post) {
      return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    }

    // --- Title: include full post title + brand when ≤70 chars; drop brand if too long.
    // Never truncate with ellipsis — keywords in the title are what Google indexes.
    const BRAND_SUFFIX = ' | Toronto Osteopathy & Wellness';
    const MAX_TITLE_CHARS = 70;
    const fullPostTitle = stripHtml(post.title.rendered);
    const titleWithBrand = `${fullPostTitle}${BRAND_SUFFIX}`;
    const title = titleWithBrand.length <= MAX_TITLE_CHARS ? titleWithBrand : fullPostTitle;

    // --- Description: strip any leading repetition of the post title from the excerpt.
    // WordPress/Elementor often includes the heading text in the auto-generated excerpt.
    const rawExcerpt = stripHtml(post.excerpt.rendered).trim();
    let metaDesc = rawExcerpt;
    if (metaDesc.toLowerCase().startsWith(fullPostTitle.toLowerCase())) {
      metaDesc = metaDesc.substring(fullPostTitle.length).trim();
    }
    metaDesc = metaDesc.substring(0, 160).trim();

    const canonical = `/blog/${post.slug}`;

    // --- Author: map WP username to a real display name for E-E-A-T
    const rawAuthor = post._embedded?.author?.[0]?.name || '';
    const authorName = AUTHOR_DISPLAY_NAMES[rawAuthor.toLowerCase()] || 'Alok Kumar, DOMP';

    const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
    
    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `${SITE_URL}${canonical}`
        },
        "headline": fullPostTitle,
        "image": featuredImage || `${SITE_URL}/og-image.jpg`,
        "datePublished": post.date,
        "dateModified": post.modified || post.date,
        "author": {
          "@type": "Person",
          "name": authorName
        },
        "publisher": {
          "@type": "Organization",
          "name": "Toronto Osteopathy & Wellness",
          "logo": {
            "@type": "ImageObject",
            "url": `${SITE_URL}/logo.png`
          }
        },
        "description": metaDesc
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog` },
          { "@type": "ListItem", "position": 3, "name": fullPostTitle, "item": `${SITE_URL}${canonical}` }
        ]
      }
    ];

    // --- Content: sanitize, strip H1s (template provides its own), unwrap bare divs
    let sanitizedContent = sanitizeWordPressContent(post.content.rendered);
    // Remove H1s — the <article> template already renders the post title as H1
    sanitizedContent = sanitizedContent.replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, '');
    // Unwrap bare <div> elements (Elementor structural containers stripped of all attrs)
    sanitizedContent = sanitizedContent.replace(/<div>\s*/gi, '').replace(/\s*<\/div>/gi, '');
    
    const content = `
      <article>
        <h1 style="font-size:2.5rem;font-weight:bold;margin-bottom:1rem;font-family:Playfair Display,serif;">${escapeHtml(fullPostTitle)}</h1>
        <p style="color:#666;margin-bottom:2rem;">By ${escapeHtml(authorName)} | ${new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        ${featuredImage ? `<img src="${escapeHtml(featuredImage)}" alt="${escapeHtml(fullPostTitle)}" style="width:100%;max-height:400px;object-fit:cover;border-radius:12px;margin-bottom:2rem;" />` : ''}
        <div style="line-height:1.8;font-size:1.1rem;">${sanitizedContent}</div>
      </article>
    `;
    
    const ssrHtml = injectSSRContent(indexHtml, title, metaDesc, canonical, content, jsonLd, featuredImage || null);
    res.send(ssrHtml);
  } catch (error) {
    console.error('SSR error:', error);
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});

app.get('/blog', async (req, res) => {
  try {
    if (!indexHtml) {
      indexHtml = fs.readFileSync(path.join(__dirname, 'dist', 'index.html'), 'utf-8');
    }
    
    const posts = await fetchBlogPosts();
    
    const title = 'Blog | Toronto Osteopathy & Wellness';
    const description = 'Read expert articles on osteopathy, wellness tips, pain management, and holistic health from Toronto Osteopathy & Wellness.';
    const canonical = '/blog';
    
    let postsHtml = posts.map(post => {
      const excerpt = stripHtml(post.excerpt.rendered).substring(0, 150);
      const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
      return `
        <article style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;margin-bottom:1.5rem;">
          ${featuredImage ? `<img src="${featuredImage}" alt="${escapeHtml(stripHtml(post.title.rendered))}" style="width:100%;height:200px;object-fit:cover;" />` : ''}
          <div style="padding:1.5rem;">
            <h2 style="font-size:1.25rem;font-weight:600;margin-bottom:0.5rem;font-family:Playfair Display,serif;">
              <a href="/blog/${post.slug}" style="color:#2A4849;text-decoration:none;">${post.title.rendered}</a>
            </h2>
            <p style="color:#666;font-size:0.875rem;margin-bottom:0.75rem;">${new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p style="color:#333;">${excerpt}...</p>
            <a href="/blog/${post.slug}" style="color:#5A7D7C;font-weight:500;">Read Article →</a>
          </div>
        </article>
      `;
    }).join('');
    
    const content = `
      <h1 style="font-size:2.5rem;font-weight:bold;margin-bottom:0.5rem;font-family:Playfair Display,serif;">Health & Wellness Blog</h1>
      <p style="color:#666;margin-bottom:2rem;">Expert insights on osteopathy, wellness, and holistic health</p>
      <div style="display:grid;gap:1.5rem;">${postsHtml}</div>
    `;
    
    const ssrHtml = injectSSRContent(indexHtml, title, description, canonical, content, null);
    res.send(ssrHtml);
  } catch (error) {
    console.error('SSR error:', error);
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});

app.use(express.static(path.join(__dirname, 'dist'), { index: false }));

const PAGE_META = {
  '/': {
    title: 'Osteopathy & Pain Relief | Toronto Osteopathy & Wellness',
    description: 'Toronto Osteopathy & Wellness offers expert osteopathic treatment, massage therapy, and craniosacral therapy. Relieve chronic pain, improve mobility, and restore wellness.',
    canonical: '/',
    content: `<section aria-label="Patient Testimonials" style="padding:2rem 0;"><h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;color:#2A4849;margin:0 0 1.25rem;">What Our Patients Say</h2><div style="display:flex;flex-direction:column;gap:1rem;"><blockquote style="margin:0;padding:1.25rem;background:#f0f4f0;border-left:4px solid #5A7D7C;border-radius:0 8px 8px 0;"><p style="margin:0 0 0.5rem;line-height:1.7;">"I came in with chronic lower back pain that had been bothering me for years. After just a few sessions with Alok, I finally have real relief. He takes the time to understand the whole picture, not just the symptoms."</p><cite style="font-size:0.875rem;color:#5A7D7C;font-style:normal;">— Sarah M. &mdash; chronic lower back pain</cite></blockquote><blockquote style="margin:0;padding:1.25rem;background:#f0f4f0;border-left:4px solid #5A7D7C;border-radius:0 8px 8px 0;"><p style="margin:0 0 0.5rem;line-height:1.7;">"I was skeptical about osteopathy but after two sessions my sciatica pain was dramatically reduced. The clinic is professional, calm, and Alok's approach is both thorough and gentle."</p><cite style="font-size:0.875rem;color:#5A7D7C;font-style:normal;">— James T. &mdash; sciatica &amp; nerve pain</cite></blockquote><blockquote style="margin:0;padding:1.25rem;background:#f0f4f0;border-left:4px solid #5A7D7C;border-radius:0 8px 8px 0;"><p style="margin:0 0 0.5rem;line-height:1.7;">"Alok helped me through pregnancy-related pelvic pain when nothing else worked. I felt safe and genuinely cared for. Highly recommend to anyone looking for a holistic approach to pain relief."</p><cite style="font-size:0.875rem;color:#5A7D7C;font-style:normal;">— Priya K. &mdash; pregnancy-related pelvic pain</cite></blockquote></div></section>`
  },
  '/services': {
    title: 'Our Services | Toronto Osteopathy & Wellness',
    description: 'Explore our holistic therapies including osteopathy, massage therapy, craniosacral therapy, and visceral manipulation. Personalized treatment plans for pain relief and wellness in Toronto.',
    canonical: '/services'
  },
  '/about': {
    title: 'About Us | Toronto Osteopathy & Wellness',
    description: 'Meet Alok Kumar, founder of Toronto Osteopathy & Wellness. Learn about our philosophy, credentials, and commitment to holistic healing through osteopathic manual therapy.',
    canonical: '/about'
  },
  '/contact': {
    title: 'Contact Us | Toronto Osteopathy & Wellness',
    description: 'Book your appointment at Toronto Osteopathy & Wellness. Find our location at 335 Sheppard Ave E, North York. We offer flexible scheduling for osteopathic treatments.',
    canonical: '/contact'
  },
  '/osteopath-near-me-toronto': {
    title: 'Osteopath Near Me in Toronto | Toronto Osteopathy & Wellness',
    description: 'Looking for an osteopath near you in Toronto? Toronto Osteopathy & Wellness at 335 Sheppard Ave E, North York offers expert osteopathic manual therapy, same-week appointments, and direct insurance billing.',
    canonical: '/osteopath-near-me-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "Toronto Osteopathy & Wellness",
        "image": `${SITE_URL}/logo.png`,
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716",
        "url": `${SITE_URL}/osteopath-near-me-toronto`,
        "priceRange": "$$",
        "openingHoursSpecification": [
          { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
          { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
          { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
        ],
        "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
        "areaServed": ["North York", "Toronto", "Willowdale", "Don Mills", "Thornhill", "Scarborough", "Midtown Toronto"]
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Osteopath Near Me — Toronto", "item": `${SITE_URL}/osteopath-near-me-toronto` }
        ]
      }
    ],
    content: `<aside style="padding:1.5rem;background:#f0f4f0;border-radius:8px;margin-top:1rem;"><h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#2A4849;margin:0 0 0.75rem;">Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;"><li><a href="/blog/does-insurance-cover-osteopathy-in-ontario-coverage-receipts-and-common-plans" style="color:#5A7D7C;text-decoration:none;">Does Insurance Cover Osteopathy in Ontario?</a></li><li><a href="/blog/chiropractor-physio-or-osteopath-north-york-back-pain" style="color:#5A7D7C;text-decoration:none;">Chiropractor, Physio or Osteopath — Which Is Right for You?</a></li><li><a href="/blog/what-is-visceral-osteopathy-how-digestion-can-affect-back-pain-and-posture" style="color:#5A7D7C;text-decoration:none;">What Is Visceral Osteopathy?</a></li></ul></aside>`
  },
  '/back-pain-treatment-toronto': {
    title: 'Back Pain Treatment Toronto | Toronto Osteopathy & Wellness',
    description: 'Effective back pain treatment in Toronto using osteopathic manual therapy. Our North York clinic treats lower back pain, herniated discs, muscle spasms, and chronic back problems without surgery or medication.',
    canonical: '/back-pain-treatment-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Back Pain Treatment Toronto",
        "about": { "@type": "MedicalCondition", "name": "Back Pain", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Spine" } },
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Back Pain Treatment", "item": `${SITE_URL}/back-pain-treatment-toronto` }
        ]
      }
    ],
    content: `<aside style="padding:1.5rem;background:#f0f4f0;border-radius:8px;margin-top:1rem;"><h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#2A4849;margin:0 0 0.75rem;">Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;"><li><a href="/blog/is-osteopathy-safe-for-herniated-discs-key-facts" style="color:#5A7D7C;text-decoration:none;">Is Osteopathy Safe for Herniated Discs?</a></li><li><a href="/blog/why-your-lower-back-hurts-when-you-sit-all-day-tips-fixes" style="color:#5A7D7C;text-decoration:none;">Why Your Lower Back Hurts When You Sit All Day</a></li><li><a href="/blog/chiropractor-physio-or-osteopath-north-york-back-pain" style="color:#5A7D7C;text-decoration:none;">Chiropractor, Physio or Osteopath for Back Pain?</a></li></ul></aside>`
  },
  '/neck-pain-treatment-toronto': {
    title: 'Neck Pain Treatment Toronto | Toronto Osteopathy & Wellness',
    description: 'Expert neck pain and headache treatment in Toronto. Our osteopathic manual therapy treats cervical tension, migraines, tension headaches, whiplash, and tech neck at our North York clinic.',
    canonical: '/neck-pain-treatment-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Neck Pain Treatment Toronto",
        "about": [
          { "@type": "MedicalCondition", "name": "Neck Pain", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Cervical Spine" } },
          { "@type": "MedicalCondition", "name": "Tension Headache" },
          { "@type": "MedicalCondition", "name": "Migraine" }
        ],
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Neck Pain Treatment", "item": `${SITE_URL}/neck-pain-treatment-toronto` }
        ]
      }
    ],
    content: `<aside style="padding:1.5rem;background:#f0f4f0;border-radius:8px;margin-top:1rem;"><h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#2A4849;margin:0 0 0.75rem;">Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;"><li><a href="/blog/gentle-osteopathy-tips-fix-tech-neck-pain" style="color:#5A7D7C;text-decoration:none;">Gentle Osteopathy Tips to Fix Tech Neck Pain</a></li><li><a href="/blog/chiropractor-physio-or-osteopath-north-york-back-pain" style="color:#5A7D7C;text-decoration:none;">Chiropractor, Physio or Osteopath for Back &amp; Neck Pain?</a></li></ul></aside>`
  },
  '/sports-injury-osteopathy-toronto': {
    title: 'Sports Injury Treatment | Toronto Osteopathy & Wellness',
    description: 'Sports injury treatment in Toronto using osteopathic manual therapy. Recover from sprains, strains, tendinitis, runner\'s knee, and overuse injuries at our North York clinic.',
    canonical: '/sports-injury-osteopathy-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Sports Injury Treatment Toronto",
        "about": { "@type": "MedicalCondition", "name": "Sports Injury" },
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Sports Injury Treatment", "item": `${SITE_URL}/sports-injury-osteopathy-toronto` }
        ]
      }
    ],
    content: `<aside style="padding:1.5rem;background:#f0f4f0;border-radius:8px;margin-top:1rem;"><h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#2A4849;margin:0 0 0.75rem;">Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;"><li><a href="/blog/chiropractor-physio-or-osteopath-north-york-back-pain" style="color:#5A7D7C;text-decoration:none;">Chiropractor, Physio or Osteopath for Sports Injuries?</a></li><li><a href="/blog/is-osteopathy-safe-for-herniated-discs-key-facts" style="color:#5A7D7C;text-decoration:none;">Is Osteopathy Safe for Herniated Discs?</a></li></ul></aside>`
  },
  '/sciatica-treatment-toronto': {
    title: 'Sciatica Treatment Toronto | Toronto Osteopathy & Wellness',
    description: 'Sciatica treatment in Toronto using osteopathic manual therapy. Relieve sciatic nerve pain, leg numbness, and lower back pain at our North York clinic. Non-surgical, drug-free approach.',
    canonical: '/sciatica-treatment-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Sciatica Treatment Toronto",
        "about": { "@type": "MedicalCondition", "name": "Sciatica", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Sciatic Nerve" } },
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Sciatica Treatment", "item": `${SITE_URL}/sciatica-treatment-toronto` }
        ]
      }
    ],
    content: `<aside style="padding:1.5rem;background:#f0f4f0;border-radius:8px;margin-top:1rem;"><h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#2A4849;margin:0 0 0.75rem;">Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;"><li><a href="/blog/osteopathy-vs-chiropractor-for-sciatica-what-helps" style="color:#5A7D7C;text-decoration:none;">Osteopathy vs. Chiropractor for Sciatica — What Helps?</a></li><li><a href="/blog/is-osteopathy-safe-for-herniated-discs-key-facts" style="color:#5A7D7C;text-decoration:none;">Is Osteopathy Safe for Herniated Discs?</a></li><li><a href="/blog/why-your-lower-back-hurts-when-you-sit-all-day-tips-fixes" style="color:#5A7D7C;text-decoration:none;">Why Your Lower Back Hurts When You Sit All Day</a></li></ul></aside>`
  },
  '/thank-you': {
    title: 'Appointment Confirmed | Toronto Osteopathy & Wellness',
    description: 'Your appointment at Toronto Osteopathy & Wellness has been confirmed. Find directions, clinic hours, and what to expect at your first visit.',
    canonical: '/thank-you'
  },
  '/tmj-treatment-toronto': {
    title: 'TMJ Treatment Toronto | Toronto Osteopathy & Wellness',
    description: 'TMJ and jaw pain treatment in Toronto using osteopathic manual therapy. Relieve jaw clicking, lockjaw, teeth grinding pain, and facial tension at our North York clinic.',
    canonical: '/tmj-treatment-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "TMJ Treatment Toronto",
        "about": { "@type": "MedicalCondition", "name": "Temporomandibular Joint Disorder", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Temporomandibular Joint" } },
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "TMJ Treatment", "item": `${SITE_URL}/tmj-treatment-toronto` }
        ]
      }
    ],
    content: `<aside style="padding:1.5rem;background:#f0f4f0;border-radius:8px;margin-top:1rem;"><h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#2A4849;margin:0 0 0.75rem;">Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;"><li><a href="/blog/gentle-osteopathy-tips-fix-tech-neck-pain" style="color:#5A7D7C;text-decoration:none;">Gentle Osteopathy Tips for Neck &amp; Jaw Tension</a></li><li><a href="/blog/chiropractor-physio-or-osteopath-north-york-back-pain" style="color:#5A7D7C;text-decoration:none;">Chiropractor, Physio or Osteopath — Which Is Right for You?</a></li></ul></aside>`
  },
  '/osteopathy-north-york': {
    title: 'Osteopathy in North York | Toronto Osteopathy & Wellness',
    description: 'Expert osteopathic treatment in North York at 335 Sheppard Ave E. Our registered osteopath treats back pain, neck pain, sports injuries, and more. Direct insurance billing, evening & weekend hours.',
    canonical: '/osteopathy-north-york',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Toronto Osteopathy & Wellness",
      "image": `${SITE_URL}/logo.png`,
      "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
      "telephone": "+1-647-559-9716",
      "url": `${SITE_URL}/osteopathy-north-york`,
      "priceRange": "$$",
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
      ],
      "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
      "areaServed": ["North York", "Willowdale", "Bayview Village", "Don Mills", "Newtonbrook", "Lansing", "York Mills"]
    }
  },
  '/osteopathy-midtown-toronto': {
    title: 'Osteopathy Midtown Toronto | Toronto Osteopathy & Wellness',
    description: 'Osteopathic treatment for Midtown Toronto residents. Our North York clinic on Sheppard Ave E is a short commute from Yonge & Eglinton, Davisville, and Lawrence Park. Evening and weekend hours available.',
    canonical: '/osteopathy-midtown-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Toronto Osteopathy & Wellness",
      "image": `${SITE_URL}/logo.png`,
      "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
      "telephone": "+1-647-559-9716",
      "url": `${SITE_URL}/osteopathy-midtown-toronto`,
      "priceRange": "$$",
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
      ],
      "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
      "areaServed": ["Midtown Toronto", "Yonge & Eglinton", "Davisville Village", "Lawrence Park", "Forest Hill", "Leaside", "Mount Pleasant"]
    }
  },
  '/osteopathy-scarborough': {
    title: 'Osteopathy Scarborough | Toronto Osteopathy & Wellness',
    description: 'Osteopathic treatment near Scarborough at our Sheppard Ave E clinic. Easily accessible via Sheppard Line 4 from Don Mills. We treat back pain, neck pain, sports injuries, and more. Direct billing available.',
    canonical: '/osteopathy-scarborough',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Toronto Osteopathy & Wellness",
      "image": `${SITE_URL}/logo.png`,
      "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
      "telephone": "+1-647-559-9716",
      "url": `${SITE_URL}/osteopathy-scarborough`,
      "priceRange": "$$",
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
      ],
      "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
      "areaServed": ["Scarborough", "Agincourt", "Don Mills", "Golden Mile", "Birch Cliff", "Scarborough Village", "Wexford"]
    }
  },
  '/massage-therapy-toronto': {
    title: 'Massage Therapy Toronto | Toronto Osteopathy & Wellness',
    description: 'Professional massage therapy in Toronto. Deep tissue, sports, prenatal, and therapeutic relaxation massage at our North York clinic. Direct insurance billing. Book your session today.',
    canonical: '/massage-therapy-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Massage Therapy Toronto",
      "about": { "@type": "MedicalTherapy", "name": "Massage Therapy", "medicineSystem": "Osteopathic" },
      "mainEntity": {
        "@type": "MedicalClinic",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716"
      }
    }
  },
  '/craniosacral-therapy-toronto': {
    title: 'Craniosacral Therapy Toronto | Toronto Osteopathy & Wellness',
    description: 'Craniosacral therapy in Toronto for migraines, TMJ, concussions, and stress. Gentle hands-on treatment at our North York clinic. Experienced practitioner, direct insurance billing.',
    canonical: '/craniosacral-therapy-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Craniosacral Therapy Toronto",
      "about": { "@type": "MedicalTherapy", "name": "Craniosacral Therapy", "medicineSystem": "Osteopathic" },
      "mainEntity": {
        "@type": "MedicalClinic",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716"
      }
    }
  },
  '/visceral-manipulation-toronto': {
    title: 'Visceral Manipulation | Toronto Osteopathy & Wellness',
    description: 'Visceral manipulation therapy in Toronto for digestive issues, chronic back pain, and post-surgical adhesions. Gentle organ-focused treatment at our North York clinic.',
    canonical: '/visceral-manipulation-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Visceral Manipulation Toronto",
      "about": { "@type": "MedicalTherapy", "name": "Visceral Manipulation", "medicineSystem": "Osteopathic" },
      "mainEntity": {
        "@type": "MedicalClinic",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716"
      }
    }
  },
  '/what-is-osteopathy': {
    title: 'What is Osteopathy? | Toronto Osteopathy & Wellness',
    description: 'Learn what osteopathy is, how it works, and what conditions it treats. Understand the principles of osteopathic manual therapy and what to expect during your first visit in Toronto.',
    canonical: '/what-is-osteopathy',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "What is Osteopathy?",
      "about": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
      "mainEntity": {
        "@type": "MedicalClinic",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716"
      }
    }
  },
  '/faq': {
    title: 'Osteopathy FAQ | Toronto Osteopathy & Wellness',
    description: 'Frequently asked questions about osteopathy, insurance coverage, treatment expectations, and our Toronto clinic. Get answers about osteopathic manual therapy.',
    canonical: '/faq',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What is osteopathy and how does it work?", "acceptedAnswer": { "@type": "Answer", "text": "Osteopathy is a form of manual healthcare that focuses on diagnosing, treating, and preventing musculoskeletal conditions through hands-on techniques. Osteopathic manual practitioners use their hands to assess your body's structure — muscles, joints, ligaments, and connective tissue — and apply gentle techniques such as soft tissue manipulation, joint mobilization, craniosacral therapy, and myofascial release to restore proper alignment, improve circulation, and support your body's natural healing processes." } },
          { "@type": "Question", "name": "What conditions can osteopathy treat?", "acceptedAnswer": { "@type": "Answer", "text": "Osteopathy is effective for a wide range of conditions including back pain (lower and upper), neck pain and stiffness, headaches and migraines, sciatica and nerve pain, TMJ and jaw pain, sports injuries, repetitive strain injuries, postural problems, pregnancy-related discomfort, digestive issues, and stress-related tension. It is suitable for people of all ages, from infants to seniors." } },
          { "@type": "Question", "name": "Is osteopathy covered by insurance in Ontario?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, osteopathic manual therapy is covered by most extended health insurance plans in Ontario. At Toronto Osteopathy & Wellness, we offer direct billing to major insurance providers, which means you typically don't need to pay out of pocket and wait for reimbursement." } },
          { "@type": "Question", "name": "What is the difference between osteopathy and chiropractic?", "acceptedAnswer": { "@type": "Answer", "text": "Chiropractic treatment primarily focuses on spinal alignment and typically uses high-velocity, low-amplitude adjustments. Osteopathy takes a broader whole-body approach, using a wider variety of gentle techniques including soft tissue work, craniosacral therapy, visceral manipulation, and joint mobilization." } },
          { "@type": "Question", "name": "What should I expect during my first osteopathy appointment?", "acceptedAnswer": { "@type": "Answer", "text": "Your first visit typically lasts about 60 minutes. It begins with a thorough health history discussion covering your symptoms, medical background, lifestyle, and any previous treatments. Your osteopath will then perform a physical assessment and begin hands-on treatment during the same session. Wear comfortable, loose-fitting clothing." } },
          { "@type": "Question", "name": "How many osteopathy sessions will I need?", "acceptedAnswer": { "@type": "Answer", "text": "The number of sessions varies depending on your condition. Many patients experience noticeable improvement within two to four sessions. Acute injuries may resolve in three to five visits, while chronic conditions may require six to ten sessions or more." } },
          { "@type": "Question", "name": "Does osteopathic treatment hurt?", "acceptedAnswer": { "@type": "Answer", "text": "Osteopathic treatment is generally gentle and should not be painful. Most patients find it deeply relaxing. It's normal to experience mild soreness in the day or two following treatment, similar to post-exercise soreness." } },
          { "@type": "Question", "name": "Do I need a referral from my doctor to see an osteopath?", "acceptedAnswer": { "@type": "Answer", "text": "No, you do not need a doctor's referral to see an osteopathic manual practitioner in Ontario. You can book directly with our clinic." } },
          { "@type": "Question", "name": "What is craniosacral therapy?", "acceptedAnswer": { "@type": "Answer", "text": "Craniosacral therapy (CST) is an ultra-gentle osteopathic technique that works with the craniosacral system using very light touch. It is particularly effective for headaches, migraines, TMJ pain, stress-related conditions, and nervous system imbalances." } },
          { "@type": "Question", "name": "What is visceral manipulation?", "acceptedAnswer": { "@type": "Answer", "text": "Visceral manipulation is a gentle manual therapy technique that addresses the mobility and function of internal organs. It gently restores organ mobility to reduce compensatory patterns that can cause back pain, digestive discomfort, or other symptoms." } },
          { "@type": "Question", "name": "Where is your clinic located and what are your hours?", "acceptedAnswer": { "@type": "Answer", "text": "Toronto Osteopathy & Wellness is located at 335 Sheppard Avenue East, North York, ON M2N 3B3 — just steps from the Sheppard-Yonge subway station. Hours: Wednesday and Thursday 11 AM–7 PM, Friday 4–7 PM, Sunday 10 AM–5 PM. Call (647) 559-9716." } },
          { "@type": "Question", "name": "Can osteopathy help with pregnancy-related pain?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, osteopathy is a safe and effective option for managing pregnancy-related discomfort including lower back pain, hip pain, sciatica, and pelvic girdle pain. Techniques are adapted to each stage of pregnancy." } },
          { "@type": "Question", "name": "How is osteopathy different from physiotherapy?", "acceptedAnswer": { "@type": "Answer", "text": "Physiotherapy often emphasizes exercise prescription and modalities like ultrasound. Osteopathy relies primarily on hands-on manual techniques and takes a whole-body assessment approach, looking at how different body systems interact." } }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "FAQ", "item": `${SITE_URL}/faq` }
        ]
      }
    ]
  },
  '/osteopathy-east-toronto': {
    title: 'Osteopathy East Toronto | Toronto Osteopathy & Wellness',
    description: 'Osteopathic treatment for East Toronto residents. Serving the Danforth, Leslieville, the Beaches, East York, and Riverdale. Easy TTC access to our North York clinic. Direct billing available.',
    canonical: '/osteopathy-east-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Toronto Osteopathy & Wellness",
      "image": `${SITE_URL}/logo.png`,
      "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
      "telephone": "+1-647-559-9716",
      "url": `${SITE_URL}/osteopathy-east-toronto`,
      "priceRange": "$$",
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
      ],
      "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
      "areaServed": ["East Toronto", "The Danforth", "Leslieville", "The Beaches", "East York", "Riverdale", "Thorncliffe Park"]
    }
  },
  '/osteopathy-west-toronto': {
    title: 'Osteopathy West Toronto | Toronto Osteopathy & Wellness',
    description: 'Osteopathic treatment for West Toronto residents. Serving the Junction, High Park, Bloor West Village, Roncesvalles, and Parkdale. Easy TTC access to our North York clinic.',
    canonical: '/osteopathy-west-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Toronto Osteopathy & Wellness",
      "image": `${SITE_URL}/logo.png`,
      "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
      "telephone": "+1-647-559-9716",
      "url": `${SITE_URL}/osteopathy-west-toronto`,
      "priceRange": "$$",
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
      ],
      "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
      "areaServed": ["West Toronto", "The Junction", "High Park", "Bloor West Village", "Roncesvalles", "Parkdale", "Liberty Village"]
    }
  },
  '/osteopathy-central-toronto': {
    title: 'Osteopathy Central Toronto | Toronto Osteopathy & Wellness',
    description: 'Osteopathic treatment for Central Toronto residents. Serving Yorkville, the Annex, Forest Hill, Rosedale, and downtown. Quick subway ride to our Sheppard Ave clinic.',
    canonical: '/osteopathy-central-toronto',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Toronto Osteopathy & Wellness",
      "image": `${SITE_URL}/logo.png`,
      "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
      "telephone": "+1-647-559-9716",
      "url": `${SITE_URL}/osteopathy-central-toronto`,
      "priceRange": "$$",
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
      ],
      "geo": { "@type": "GeoCoordinates", "latitude": "43.7615", "longitude": "-79.4106" },
      "areaServed": ["Central Toronto", "Yorkville", "The Annex", "Forest Hill", "Rosedale", "Davisville Village", "Downtown Toronto"]
    }
  },
  '/osteopath-posture-correction': {
    title: 'Posture Correction | Toronto Osteopathy & Wellness',
    description: 'Correct poor posture with osteopathic manual therapy in Toronto. We treat forward head posture, rounded shoulders, kyphosis, and chronic desk pain. Direct insurance billing at our North York clinic.',
    canonical: '/osteopath-posture-correction',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Osteopath for Posture Correction Toronto",
        "about": [
          { "@type": "MedicalCondition", "name": "Postural Dysfunction" },
          { "@type": "MedicalCondition", "name": "Forward Head Posture" },
          { "@type": "MedicalCondition", "name": "Kyphosis" }
        ],
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Posture Correction", "item": `${SITE_URL}/osteopath-posture-correction` }
        ]
      }
    ]
  },
  '/herniated-disc-treatment-toronto': {
    title: 'Herniated Disc Treatment | Toronto Osteopathy & Wellness',
    description: 'Specialized osteopathic treatment for herniated and bulging discs in Toronto. Relieve nerve pain, sciatica, and disc back pain without surgery. Direct insurance billing at our North York clinic.',
    canonical: '/herniated-disc-treatment-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Herniated Disc Treatment Toronto",
        "about": [
          { "@type": "MedicalCondition", "name": "Herniated Disc", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Intervertebral Disc" } },
          { "@type": "MedicalCondition", "name": "Bulging Disc" },
          { "@type": "MedicalCondition", "name": "Sciatica" }
        ],
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Herniated Disc Treatment", "item": `${SITE_URL}/herniated-disc-treatment-toronto` }
        ]
      }
    ]
  },
  '/alok-kumar-osteopath-toronto': {
    title: 'Alok Kumar DOMP | Toronto Osteopathy & Wellness',
    description: 'Meet Alok Kumar, DOMP, RMT — a registered Manual Osteopath in Toronto with 10+ years of experience. Graduate of McMaster University (Honours Kinesiology) and the Canadian College of Osteopathy.',
    canonical: '/alok-kumar-osteopath-toronto',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Alok Kumar",
        "honorificSuffix": "DOMP, RMT",
        "jobTitle": "Manual Osteopath & Registered Massage Therapist",
        "description": "Registered Manual Osteopath and RMT with 10+ years of experience treating musculoskeletal conditions in Toronto. Graduate of McMaster University (Honours Kinesiology) and the Canadian College of Osteopathy.",
        "image": "https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/69722fd7014576583773182e.webp",
        "url": `${SITE_URL}/alok-kumar-osteopath-toronto`,
        "telephone": "+1-647-559-9716",
        "worksFor": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "url": SITE_URL,
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" }
        },
        "alumniOf": [
          { "@type": "EducationalOrganization", "name": "McMaster University", "description": "Honours Kinesiology" },
          { "@type": "EducationalOrganization", "name": "Canadian College of Osteopathy", "description": "Diploma of Osteopathic Manual Practice (D.O.M.P.)" }
        ],
        "knowsAbout": [
          "Osteopathic Manual Therapy", "Registered Massage Therapy", "Myofascial Release",
          "Cranial Osteopathy", "Visceral Manipulation", "Back Pain Treatment",
          "Sciatica Treatment", "Herniated Disc Treatment", "Sports Injury Rehabilitation",
          "Pediatric Osteopathy", "TMJ Treatment", "Posture Correction"
        ],
        "hasCredential": [
          { "@type": "EducationalOccupationalCredential", "credentialCategory": "Diploma", "name": "Diploma of Osteopathic Manual Practice (D.O.M.P.)", "recognizedBy": { "@type": "Organization", "name": "Canadian College of Osteopathy" } },
          { "@type": "EducationalOccupationalCredential", "credentialCategory": "Registration", "name": "Registered Massage Therapist (R.M.T.)", "recognizedBy": { "@type": "Organization", "name": "College of Massage Therapists of Ontario" } }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "About", "item": `${SITE_URL}/about` },
          { "@type": "ListItem", "position": 3, "name": "Alok Kumar, DOMP", "item": `${SITE_URL}/alok-kumar-osteopath-toronto` }
        ]
      }
    ]
  },
  '/services/pediatric-infant-care': {
    title: 'Pediatric Osteopathy | Toronto Osteopathy & Wellness',
    description: 'Gentle osteopathic care for infants, babies, and children in Toronto. We treat colic, torticollis, plagiocephaly, ear infections, and growing pains. Direct insurance billing.',
    canonical: '/services/pediatric-infant-care',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Infant & Pediatric Osteopathy Toronto",
        "about": [
          { "@type": "MedicalCondition", "name": "Infant Colic" },
          { "@type": "MedicalCondition", "name": "Torticollis" },
          { "@type": "MedicalCondition", "name": "Plagiocephaly" }
        ],
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": `${SITE_URL}/services` },
          { "@type": "ListItem", "position": 3, "name": "Pediatric & Infant Care", "item": `${SITE_URL}/services/pediatric-infant-care` }
        ]
      }
    ]
  },
  '/pediatric-infant-osteopathy': {
    title: 'Pediatric Osteopathy Toronto | Toronto Osteopathy & Wellness',
    description: 'Gentle osteopathic care for infants and children in Toronto. Colic, torticollis, plagiocephaly, ear infections, growing pains. Direct insurance billing at our North York clinic.',
    canonical: '/pediatric-infant-osteopathy',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Pediatric Osteopathy Toronto",
      "about": [
        { "@type": "MedicalCondition", "name": "Infant Colic" },
        { "@type": "MedicalCondition", "name": "Torticollis" }
      ],
      "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
      "mainEntity": {
        "@type": "MedicalClinic",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716"
      }
    }
  },
  '/services/general-osteopathy': {
    title: 'Back & Sciatica Relief | Toronto Osteopathy & Wellness',
    description: 'Get lasting back pain and sciatica relief in Toronto with osteopathic manual therapy. Treating the root cause — no surgery, no medication. Direct insurance billing at our North York clinic.',
    canonical: '/services/general-osteopathy',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Back Pain & Sciatica Relief Toronto",
        "about": [
          { "@type": "MedicalCondition", "name": "Back Pain", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Spine" } },
          { "@type": "MedicalCondition", "name": "Sciatica", "associatedAnatomy": { "@type": "AnatomicalStructure", "name": "Sciatic Nerve" } }
        ],
        "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
        "mainEntity": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": `${SITE_URL}/services` },
          { "@type": "ListItem", "position": 3, "name": "Back Pain & Sciatica", "item": `${SITE_URL}/services/general-osteopathy` }
        ]
      }
    ]
  },
  '/back-pain-sciatica': {
    title: 'Back Pain & Sciatica | Toronto Osteopathy & Wellness',
    description: 'Relieve back pain and sciatica in Toronto. Osteopathic manual therapy targets the root cause — no surgery, no medication. Most patients see improvement in 1–3 sessions.',
    canonical: '/back-pain-sciatica',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Back Pain & Sciatica Treatment Toronto",
      "about": [
        { "@type": "MedicalCondition", "name": "Back Pain" },
        { "@type": "MedicalCondition", "name": "Sciatica" }
      ],
      "mentions": { "@type": "MedicalTherapy", "name": "Osteopathic Manual Therapy", "medicineSystem": "Osteopathic" },
      "mainEntity": {
        "@type": "MedicalClinic",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716"
      }
    }
  },
  '/registered-massage-therapy': {
    title: 'Massage Therapy (RMT) | Toronto Osteopathy & Wellness',
    description: 'Licensed Registered Massage Therapy in Toronto at our North York clinic. Relief from muscle tension, injuries, and chronic pain. Direct insurance billing — Sun Life, Manulife & more.',
    canonical: '/registered-massage-therapy',
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "MedicalTherapy",
        "name": "Registered Massage Therapy",
        "alternateName": "RMT",
        "description": "Licensed Registered Massage Therapy providing therapeutic massage for pain management, injury recovery, and wellness.",
        "provider": {
          "@type": "MedicalClinic",
          "name": "Toronto Osteopathy & Wellness",
          "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
          "telephone": "+1-647-559-9716"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}` },
          { "@type": "ListItem", "position": 2, "name": "Registered Massage Therapy", "item": `${SITE_URL}/registered-massage-therapy` }
        ]
      }
    ]
  },
  '/services/osteopathy': {
    title: 'Osteopathic Manual Therapy | Toronto Osteopathy & Wellness',
    description: 'Expert osteopathic manual therapy in Toronto. Hands-on assessment and treatment for back pain, neck pain, headaches, sciatica, and joint dysfunction. Direct insurance billing at our North York clinic.',
    canonical: '/services/osteopathy',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Osteopathic Manual Therapy",
      "alternateName": "Osteopathic Manual Practice",
      "description": "Hands-on assessment and treatment of the musculoskeletal system using osteopathic techniques including soft tissue therapy, joint mobilization, craniosacral therapy, and visceral manipulation.",
      "medicalSpecialty": "Musculoskeletal",
      "relevantSpecialty": { "@type": "MedicalSpecialty", "name": "Osteopathic Manual Therapy" },
      "provider": {
        "@type": "MedicalBusiness",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716",
        "url": `${SITE_URL}/services/osteopathy`
      }
    }
  },
  '/book': {
    title: 'Book Your Appointment | Toronto Osteopathy & Wellness',
    description: 'Book your osteopathy or massage therapy appointment online. Choose your service, pick a convenient time, and confirm your booking at our North York clinic in minutes.',
    canonical: '/book'
  },
  '/services/rmt': {
    title: 'Massage Therapy (RMT) | Toronto Osteopathy & Wellness',
    description: 'Registered Massage Therapy in Toronto with direct insurance billing. Our RMT provides therapeutic massage for pain relief, injury recovery, and stress management at our North York clinic.',
    canonical: '/services/rmt',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Registered Massage Therapy",
      "alternateName": "RMT Massage Therapy",
      "description": "Licensed Registered Massage Therapy providing therapeutic massage for pain management, injury rehabilitation, and wellness maintenance with direct insurance billing.",
      "medicalSpecialty": "Musculoskeletal",
      "relevantSpecialty": { "@type": "MedicalSpecialty", "name": "Massage Therapy" },
      "provider": {
        "@type": "MedicalBusiness",
        "name": "Toronto Osteopathy & Wellness",
        "address": { "@type": "PostalAddress", "streetAddress": "335 Sheppard Ave E", "addressLocality": "North York", "addressRegion": "ON", "postalCode": "M2N 3B3", "addressCountry": "CA" },
        "telephone": "+1-647-559-9716",
        "url": `${SITE_URL}/services/rmt`
      }
    }
  }
};

app.use((req, res) => {
  if (!indexHtml) {
    try {
      indexHtml = fs.readFileSync(path.join(__dirname, 'dist', 'index.html'), 'utf-8');
    } catch (e) {
      return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    }
  }
  
  const normalizedPath = req.path.replace(/\/+$/, '') || '/';
  const pageMeta = PAGE_META[normalizedPath];
  if (pageMeta) {
    let html = indexHtml;
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${pageMeta.title}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${pageMeta.description}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${SITE_URL}${pageMeta.canonical}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${pageMeta.title}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*" \/>/,
      `<meta property="og:description" content="${pageMeta.description}" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${SITE_URL}${pageMeta.canonical}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*" \/>/,
      `<meta name="twitter:title" content="${pageMeta.title}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*" \/>/,
      `<meta name="twitter:description" content="${pageMeta.description}" />`
    );
    if (pageMeta.jsonLd) {
      const schemas = Array.isArray(pageMeta.jsonLd) ? pageMeta.jsonLd : [pageMeta.jsonLd];
      const scriptTags = schemas.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
      html = html.replace('</head>', `${scriptTags}\n</head>`);
    }
    if (pageMeta.content) {
      html = html.replace(
        '<div id="root"></div>',
        `<div id="root">${pageMeta.content}</div>`
      );
    }
    return res.send(html);
  }
  
  res.send(indexHtml);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
