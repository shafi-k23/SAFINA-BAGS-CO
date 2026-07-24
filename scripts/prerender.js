/**
 * postbuild prerender script
 * 
 * Generates route-specific HTML files from the built index.html.
 * Each page gets its own <title>, <meta description>, <link canonical>,
 * Open Graph tags, and structured data — so Googlebot sees unique SEO
 * signals on the very first fetch, without waiting for JS to execute.
 *
 * Run after `vite build`: node scripts/prerender.js
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, '..', 'dist');

// ── Route SEO data ──────────────────────────────────────────────────
const ROUTES = [
  {
    path: '/manufacturing',
    title: 'Collection & Craft | Safina Bags Co.',
    description:
      'Explore our premium product collection and discover our 30+ years of expertise in high-quality B2B manufacturing.',
    canonical: 'https://www.safinabags.com/manufacturing',
    ogType: 'website',
  },
  {
    path: '/contact',
    title: 'Contact & Quotes | Safina Bags Co.',
    description:
      'Request a custom bulk order quote from Safina Bags. Read client reviews, check FAQs, and get in touch with our Bengaluru manufacturing team.',
    canonical: 'https://www.safinabags.com/contact',
    ogType: 'website',
  },
  {
    path: '/videos/cutting-machine',
    title: 'Bag Cutting Machine – Safina Bags Factory | Safina Bags',
    description:
      'Precision cutting machine in action at Safina Bags factory in Bengaluru. Watch our advanced machinery cut fabric with accuracy for premium backpack manufacturing.',
    canonical: 'https://www.safinabags.com/videos/cutting-machine',
    ogType: 'video.other',
    ogVideo: 'https://www.safinabags.com/images/CuttinMachine.mp4',
    ogImage: 'https://www.safinabags.com/images/factory-layout-horizontal.webp',
    videoSchema: {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'Bag Cutting Machine – Safina Bags Factory',
      description:
        'Precision cutting machine in action at Safina Bags factory in Bengaluru. Watch our advanced machinery cut fabric with accuracy for premium backpack manufacturing.',
      thumbnailUrl:
        'https://www.safinabags.com/images/factory-layout-horizontal.webp',
      contentUrl: 'https://www.safinabags.com/images/CuttinMachine.mp4',
      embedUrl: 'https://www.safinabags.com/videos/cutting-machine',
      uploadDate: '2026-01-15T12:00:00+05:30',
      duration: 'PT30S',
      isFamilyFriendly: true,
      publisher: {
        '@type': 'Organization',
        name: 'Safina Bags',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.safinabags.com/images/logo.png',
        },
      },
    },
  },
  {
    path: '/videos/bag-stitching',
    title: 'Bag Stitching Process – Safina Bags Factory | Safina Bags',
    description:
      'Skilled artisans performing precision stitching at Safina Bags factory. See the craftsmanship behind every seam in our custom backpack manufacturing process.',
    canonical: 'https://www.safinabags.com/videos/bag-stitching',
    ogType: 'video.other',
    ogVideo:
      'https://www.safinabags.com/images/stitching-video1-horizontal.mp4',
    ogImage:
      'https://www.safinabags.com/images/factory-layout-vertical.webp',
    videoSchema: {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'Bag Stitching Process – Safina Bags Factory',
      description:
        'Skilled artisans performing precision stitching at Safina Bags factory. See the craftsmanship behind every seam in our custom backpack manufacturing process.',
      thumbnailUrl:
        'https://www.safinabags.com/images/factory-layout-vertical.webp',
      contentUrl:
        'https://www.safinabags.com/images/stitching-video1-horizontal.mp4',
      embedUrl: 'https://www.safinabags.com/videos/bag-stitching',
      uploadDate: '2026-01-15T12:00:00+05:30',
      duration: 'PT30S',
      isFamilyFriendly: true,
      publisher: {
        '@type': 'Organization',
        name: 'Safina Bags',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.safinabags.com/images/logo.png',
        },
      },
    },
  },
  {
    path: '/videos/advanced-stitching',
    title: 'Advanced Stitching Techniques – Safina Bags Factory | Safina Bags',
    description:
      'Close-up of advanced stitching techniques used at Safina Bags factory in Bengaluru for durable, high-quality backpack production.',
    canonical: 'https://www.safinabags.com/videos/advanced-stitching',
    ogType: 'video.other',
    ogVideo:
      'https://www.safinabags.com/images/stitching%20video2-horizontal.mp4',
    ogImage:
      'https://www.safinabags.com/images/quality%20check%20vertical.webp',
    videoSchema: {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'Advanced Stitching Techniques – Safina Bags Factory',
      description:
        'Close-up of advanced stitching techniques used at Safina Bags factory in Bengaluru for durable, high-quality backpack production.',
      thumbnailUrl:
        'https://www.safinabags.com/images/quality%20check%20vertical.webp',
      contentUrl:
        'https://www.safinabags.com/images/stitching%20video2-horizontal.mp4',
      embedUrl: 'https://www.safinabags.com/videos/advanced-stitching',
      uploadDate: '2026-01-15T12:00:00+05:30',
      duration: 'PT30S',
      isFamilyFriendly: true,
      publisher: {
        '@type': 'Organization',
        name: 'Safina Bags',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.safinabags.com/images/logo.png',
        },
      },
    },
  },
];

// ── Helpers ──────────────────────────────────────────────────────────

function injectSEO(html, route) {
  let output = html;

  // 1. Replace <title>
  output = output.replace(
    /<title>[^<]*<\/title>/,
    `<title>${route.title}</title>`
  );

  // 2. Replace meta description
  output = output.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${route.description}">`
  );

  // 3. Replace canonical
  output = output.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${route.canonical}">`
  );

  // 4. Add/replace Open Graph tags (insert before </head>)
  const ogTags = [
    `<meta property="og:title" content="${route.title}">`,
    `<meta property="og:description" content="${route.description}">`,
    `<meta property="og:url" content="${route.canonical}">`,
    `<meta property="og:type" content="${route.ogType || 'website'}">`,
  ];

  if (route.ogVideo) {
    ogTags.push(`<meta property="og:video" content="${route.ogVideo}">`);
    ogTags.push(`<meta property="og:video:type" content="video/mp4">`);
  }

  if (route.ogImage) {
    // Replace the existing og:image
    output = output.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${route.ogImage}">`
    );
  }

  // Replace existing twitter:image too for video pages
  if (route.ogImage) {
    output = output.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${route.ogImage}">`
    );
  }

  // For video pages, add max-video-preview directive to robots meta
  if (route.ogVideo) {
    output = output.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`
    );
  }

  // Inject OG tags before </head>
  output = output.replace('</head>', `    ${ogTags.join('\n    ')}\n</head>`);

  // 5. Inject VideoObject structured data (for video pages)
  if (route.videoSchema) {
    const schemaTag = `<script type="application/ld+json">${JSON.stringify(route.videoSchema)}</script>`;
    output = output.replace('</head>', `    ${schemaTag}\n</head>`);
  }

  return output;
}

// ── Main ────────────────────────────────────────────────────────────

const indexPath = resolve(DIST, 'index.html');

if (!existsSync(indexPath)) {
  console.error('❌ dist/index.html not found. Run "vite build" first.');
  process.exit(1);
}

const baseHTML = readFileSync(indexPath, 'utf-8');
let created = 0;

for (const route of ROUTES) {
  // e.g. /videos/cutting-machine  →  dist/videos/cutting-machine/index.html
  const outDir = resolve(DIST, route.path.replace(/^\//, ''));
  const outFile = resolve(outDir, 'index.html');

  mkdirSync(outDir, { recursive: true });

  const html = injectSEO(baseHTML, route);
  writeFileSync(outFile, html, 'utf-8');

  created++;
  console.log(`  ✅ ${route.path}  →  ${outFile.replace(DIST, 'dist')}`);
}

console.log(`\n🎉 Pre-rendered ${created} route(s) successfully.\n`);
