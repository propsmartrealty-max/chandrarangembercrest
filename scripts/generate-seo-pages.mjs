import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://chandrarangembercrest.in';

const PAGES = [
  {
    slug: '3-bhk-luxury-flats-wakad',
    title: 'Chandrarang Embercrest 3 BHK Luxury Flats in Wakad | 1,284–1,392 Sq.Ft. | ₹ 1.91 Cr*',
    description:
      'Explore 3 BHK palatial corner residences (1,284–1,392 sq.ft. carpet) and 3 BHK Duplexes (1,862 sq.ft.) at Chandrarang The Embercrest, Kaspate Wasti, Wakad. Only 4 homes per floor. MahaRERA: PR1260002501760.',
    h1: '3 BHK Luxury Flats in Wakad — Chandrarang The Embercrest',
    kicker: 'Kaspate Wasti, Wakad Central • Starting ₹ 1.91 Cr* Onwards',
    image: '/official/floorplans/3_BHK_1284_1392.webp',
    ctaHash: '/#residences',
    ctaLabel: 'Open Interactive 3 BHK Floor Plan & EMI Estimator',
    highlights: [
      'Carpet Area: 1,284 – 1,392 Sq.Ft. (3 BHK) | 1,862 Sq.Ft. (3 BHK Duplex)',
      'Indicative Price: ₹ 1.91 – 2.05 Cr* (3 BHK) | ₹ 3.63 Cr* (3 BHK Duplex)',
      '4 Corner Residences Per Floor with Zero Shared Walls & 3-Sided Daylight',
      '2 Mins from Wakad Chowk, 5 Mins from Bhujbal Chowk Metro & Phoenix Mall',
    ],
    body: 'Designed for discerning families in West Pune, the 3 BHK Palatial Residences at Chandrarang The Embercrest combine expansive living-dining salons, cantilevered sky decks, and private entrance foyers across three iconic G+30 high-rise towers.',
  },
  {
    slug: '4-bhk-luxury-apartments-wakad',
    title: 'Chandrarang Embercrest 4 BHK Luxury Apartments in Wakad | 1,851 Sq.Ft. | ₹ 2.77 Cr*',
    description:
      'Discover 4 BHK Signature Residences (1,851 sq.ft. carpet) and 4 BHK Sky Duplexes (2,048–2,920 sq.ft.) at Chandrarang The Embercrest, Wakad, Pune. G+30 towers, 60+ amenities. MahaRERA: PR1260002501760.',
    h1: '4 BHK Signature Luxury Apartments in Wakad — Chandrarang Embercrest',
    kicker: 'Flagship Sky Residences • Starting ₹ 2.77 Cr* Onwards',
    image: '/official/floorplans/4_BHK_1851.webp',
    ctaHash: '/#residences',
    ctaLabel: 'Explore 4 BHK Signature Layout & Cost Sheet',
    highlights: [
      'Carpet Area: 1,851 Sq.Ft. (4 BHK) | 2,048 – 2,920 Sq.Ft. (4 BHK Duplex)',
      'Indicative Price: ₹ 2.77 Cr* (4 BHK) | ₹ 3.99 – 5.69 Cr* (4 BHK Duplex)',
      'Dual Master Suites, Walk-in Wardrobe & Separate Staff Utility Zone',
      '3-Level Dedicated Parking + Vehicle-Free Landscaped Podium',
    ],
    body: 'Crafted for multi-generational grace and CXO/HNI families in Wakad, Baner, Balewadi, and Hinjewadi, the 4 BHK Signature Residences offer unmatched spatial volume, dual-aspect skyline vistas, and resort-grade privacy.',
  },
  {
    slug: '5-bhk-sky-duplex-wakad',
    title: 'Chandrarang Embercrest 5 BHK Crown Sky Duplex in Wakad | 3,120 Sq.Ft. | ₹ 5.89 Cr*',
    description:
      'Limited-edition 5 BHK Crown Sky Duplexes (3,120 sq.ft. RERA carpet) atop G+30 towers at Chandrarang The Embercrest, Wakad, Pune. 270-degree skyline views. MahaRERA: PR1260002501760.',
    h1: '5 BHK Crown Sky Duplexes in Wakad — Chandrarang The Embercrest',
    kicker: 'Limited Crown Collection • ₹ 5.89 Cr* Onwards',
    image: '/official/floorplans/5_BHK_Duplex_3120.webp',
    ctaHash: '/#residences',
    ctaLabel: 'View 5 BHK Duplex Blueprint & Private Viewing',
    highlights: [
      'Carpet Area: 3,120 Sq.Ft. Pure RERA Carpet across Two Sky Levels',
      'Indicative Price: ₹ 5.89 Cr* Onwards • Possession Target Dec 2029',
      'Double-Height Living Salon, Private Upper Lounge & Dual Sky Decks',
      'Koregaon Park & Boat Club Road-Caliber Privacy in West Pune',
    ],
    body: 'Crowning the upper tiers of Chandrarang The Embercrest, the 5 BHK Crown Duplexes deliver villa-scale living in the sky—commanding uninterrupted 270-degree views over Wakad and the Western Ghats.',
  },
  {
    slug: 'floor-plans-master-layout',
    title: 'Chandrarang Embercrest Floor Plans & 3.21-Acre Master Layout | Wakad',
    description:
      'View original 3 BHK, 4 BHK, 5 BHK Duplex floor plans with exact room dimensions and the 3.21-acre master site layout of Chandrarang The Embercrest, Wakad, Pune.',
    h1: 'Master Site Layout & Original Floor Plans — Chandrarang Embercrest',
    kicker: '3.21 Acres • 3 G+30 Towers • 4 Homes Per Floor',
    image: '/official/floorplans/masterplan.webp',
    ctaHash: '/#master-plans',
    ctaLabel: 'Open Interactive Zoomable Blueprint Viewer',
    highlights: [
      '3.21-Acre Master Plan with Vehicle-Free Landscaped Podium',
      '3 BHK Detailed Dimensions (Living/Dining 23\'0" × 12\'0", Master 12\'0" × 13\'11")',
      '4 BHK Detailed Dimensions (Living/Dining 24\'7" × 13\'1", Kitchen+Store 16\'2" × 9\'0")',
      '5 BHK Crown Duplex Two-Level Architectural Layout (3,120 Sq.Ft.)',
    ],
    body: 'Inspect the complete architectural planning of Chandrarang The Embercrest: three sculpted 30-storey towers positioned for solar orientation, cross-ventilation, and zero shared walls between residences.',
  },
  {
    slug: 'price-cost-sheet',
    title: 'Chandrarang Embercrest Wakad Price List, Carpet Area & Flexipay Cost Sheet',
    description:
      'Latest price sheet and carpet areas for Chandrarang The Embercrest, Wakad: 3 BHK ₹1.91 Cr*, 4 BHK ₹2.77 Cr*, 3 BHK Duplex ₹3.63 Cr*, 4 BHK Duplex ₹3.99 Cr*, 5 BHK Duplex ₹5.89 Cr*.',
    h1: 'Price List, Carpet Areas & Flexipay Cost Sheet — Chandrarang Embercrest',
    kicker: 'MahaRERA: PR1260002501760 • Early-Buy & Flexipay Options',
    image: '/official/gallery/g1.webp',
    ctaHash: '/#residences',
    ctaLabel: 'Calculate Monthly EMI & Request Official Cost Sheet',
    highlights: [
      '3 BHK (1,284 – 1,392 Sq.Ft.): ₹ 1.91 – 2.05 Cr* Onwards',
      '4 BHK (1,851 Sq.Ft.): ₹ 2.77 Cr* Onwards',
      '3 BHK Duplex (1,862 Sq.Ft.): ₹ 3.63 Cr* Onwards',
      '4 BHK Duplex (2,048 – 2,920 Sq.Ft.): ₹ 3.99 – 5.69 Cr* | 5 BHK Duplex (3,120 Sq.Ft.): ₹ 5.89 Cr*',
    ],
    body: 'Transparent RERA carpet-area pricing backed by flexible construction-linked and Flexipay payment schedules, spot-booking benefits, and pre-approved home loans from leading banks.',
  },
  {
    slug: 'amenities-clubhouse-wakad',
    title: 'Chandrarang Embercrest Amenities | 60+ Clubhouse, Pool & Wellness Spaces in Wakad',
    description:
      'Explore 60+ curated lifestyle amenities at Chandrarang The Embercrest, Wakad: Grand Clubhouse, Infinity Swimming Pool, Gym, Mini Theatre, Amphitheatre, and Biophilic Podium.',
    h1: '60+ Podium & Clubhouse Amenities — Chandrarang The Embercrest, Wakad',
    kicker: 'Resort-Grade Urban Sanctuary • All-Generation Wellness',
    image: '/official/amenities/clubhouse.webp',
    ctaHash: '/#sanctuary',
    ctaLabel: 'Browse All Amenity Renders & Sanctuary Details',
    highlights: [
      'Grand Multi-Level Clubhouse, Private Mini Theatre & Indoor Games Arena',
      'Resort Swimming Pool, Kids\' Splash Pool & High-Tech Gymnasium',
      'Amphitheatre Stage, Senior Citizens\' Plaza & Landscaped Sit-Outs',
      '3-Tier Biometric Security, ANPR Boom Barriers & EV Charging Bays',
    ],
    body: 'Every amenity at Chandrarang The Embercrest is thoughtfully zoned across a vehicle-free podium and grand clubhouse—balancing active fitness, social entertaining, and quiet botanical reflection.',
  },
  {
    slug: 'kaspate-wasti-wakad-location',
    title: 'Chandrarang Embercrest Location Map | Kaspate Wasti, Wakad, Metro & Hinjewadi',
    description:
      'Site address & connectivity map for Chandrarang The Embercrest at Kaspate Wasti, Wakad, Pune 411057: 2 mins Wakad Chowk, 5 mins Metro & Phoenix Mall, 17 mins Hinjewadi IT Park.',
    h1: 'Kaspate Wasti, Wakad Central Location & Connectivity — Embercrest',
    kicker: 'Kapate, Waghmare Rd, Kaspate Wasti, Wakad, Pune 411057',
    image: '/official/floorplans/locationmap.webp',
    ctaHash: '/#neighborhood',
    ctaLabel: 'Inspect Interactive Location Map & Travel Times',
    highlights: [
      'Wakad Chowk (2 Mins) • Aundh Junction (3 Mins) • Bhujbal Chowk Metro (5 Mins)',
      'Phoenix Mall of the Millennium (5–10 Mins) • Balewadi High Street (11 Mins)',
      'Walnut School & EuroSchool (5 Mins) • Jupiter & Manipal Hospital (13 Mins)',
      'Hinjewadi Rajiv Gandhi Infotech Park (17 Mins) • Mumbai–Pune Expressway (6 Mins)',
    ],
    body: 'Situated in the prime Kaspate Wasti micro-market of Wakad Central, Chandrarang The Embercrest connects effortlessly to Pune Metro Line 3, Hinjewadi IT Park, Baner, Aundh, and the Mumbai–Pune Expressway.',
  },
  {
    slug: 'west-pune-luxury-residences',
    title: 'Most Luxury Residences in West Pune & Pune Real Estate | Chandrarang Embercrest',
    description:
      'Why Chandrarang The Embercrest in Wakad leads Pune and West Pune luxury real estate across Hinjewadi, Baner, Balewadi, Aundh, Koregaon Park & Kalyani Nagar benchmarks.',
    h1: 'Ultra-Luxury Residences in Pune & West Pune — Chandrarang Embercrest',
    kicker: 'Pune Real Estate Benchmark • HNI, CXO & NRI Investment',
    image: '/official/banners/deskban1.webp',
    ctaHash: '/#pune-luxury-market',
    ctaLabel: 'Explore Pune & West Pune Real Estate Intelligence',
    highlights: [
      'Benchmarking Wakad, Hinjewadi, Baner, Balewadi, Aundh & PCMC Luxury Homes',
      'Koregaon Park, Boat Club Road & Kalyani Nagar-Caliber 4-Homes/Floor Privacy',
      'Pune Metro Line 3, Mumbai–Pune Expressway & Airport Connectivity',
      'Developed by Chandrarang Group (Est. 1992 • 4.5M+ Sq.Ft. Delivered)',
    ],
    body: 'For homebuyers and NRI investors comparing luxury apartments across West Pune, Central Pune, and East Pune, Chandrarang The Embercrest delivers rare low-density architecture in Pune’s fastest-appreciating corridor.',
  },
];

function renderPage(p) {
  const canonical = `${BASE_URL}/${p.slug}/`;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/official/logo/logo.svg" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="en-IN" href="${canonical}" />
    <title>${p.title}</title>
    <meta name="description" content="${p.description}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${p.title}" />
    <meta property="og:description" content="${p.description}" />
    <meta property="og:image" content="${BASE_URL}${p.image}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Chandrarang The Embercrest, Wakad", "item": "${BASE_URL}/" },
          { "@type": "ListItem", "position": 2, "name": "${p.h1.replace(/"/g, '\\"')}", "item": "${canonical}" }
        ]
      }
    </script>
    <style>
      *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:'Plus Jakarta Sans',sans-serif;background:#fffdf9;color:#0f172a;line-height:1.7}
      .wrap{width:min(1080px,92vw);margin:0 auto;padding:2.5rem 0 4rem}
      .nav{display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border:1px solid rgba(245,158,11,.35);border-radius:999px;margin-bottom:2.5rem;box-shadow:0 10px 28px -8px rgba(15,23,42,.12)}
      .nav img{height:36px}
      .btn{display:inline-flex;align-items:center;gap:.5rem;padding:.85rem 1.75rem;border-radius:999px;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;text-decoration:none;font-weight:700;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase}
      .kicker{font-size:.75rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#ea580c;margin-bottom:.75rem}
      h1{font-family:'Cormorant Garamond',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);line-height:1.08;margin-bottom:1.25rem}
      .lead{font-size:1.05rem;color:#475569;margin-bottom:2rem;max-width:70ch}
      .hero-img{width:100%;max-height:480px;object-fit:contain;background:#fff;border:2px solid rgba(245,158,11,.3);border-radius:18px;padding:1rem;margin-bottom:2rem}
      ul{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;margin-bottom:2.5rem}
      li{background:#fff7e8;border:1px solid rgba(245,158,11,.35);border-radius:14px;padding:1.2rem;font-weight:600;font-size:.92rem;color:#9a3412}
      .links{margin-top:3rem;padding-top:2rem;border-top:1px solid rgba(245,158,11,.25);display:flex;flex-wrap:wrap;gap:.65rem}
      .links a{font-size:.8rem;color:#0f172a;text-decoration:none;padding:.45rem .9rem;border-radius:999px;background:#fff;border:1px solid rgba(245,158,11,.3)}
      .links a:hover{background:#fff7e8;color:#ea580c}
    </style>
  </head>
  <body>
    <main class="wrap">
      <header class="nav">
        <a href="/"><img src="/official/logo/logo.svg" alt="Chandrarang The Embercrest Wakad" /></a>
        <a class="btn" href="${p.ctaHash}">Interactive Experience</a>
      </header>
      <p class="kicker">${p.kicker}</p>
      <h1>${p.h1}</h1>
      <p class="lead">${p.body}</p>
      <img class="hero-img" src="${p.image}" alt="${p.h1}" />
      <ul>
        ${p.highlights.map((h) => `<li>${h}</li>`).join('\n        ')}
      </ul>
      <a class="btn" href="${p.ctaHash}">${p.ctaLabel}</a>
      <nav class="links" aria-label="Explore Chandrarang Embercrest">
        <a href="/">Home</a>
        ${PAGES.map((other) => `<a href="/${other.slug}/">${other.slug.replace(/-/g, ' ')}</a>`).join('\n        ')}
      </nav>
    </main>
  </body>
</html>
`;
}

// 1. Write static SEO landing pages into dist/<slug>/index.html
for (const page of PAGES) {
  const dir = path.join(DIST_DIR, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderPage(page), 'utf-8');
}

// 2. Regenerate dist/sitemap.xml & public/sitemap.xml with all programmatic URLs
const urls = ['/', ...PAGES.map((p) => `/${p.slug}/`)];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urls
  .map(
    (u, idx) => `  <url>
    <loc>${BASE_URL}${u}</loc>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${BASE_URL}${u}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${u}" />
    <lastmod>2026-12-11</lastmod>
    <changefreq>daily</changefreq>
    <priority>${idx === 0 ? '1.0' : '0.9'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf-8');

console.log(`Generated ${PAGES.length} programmatic SEO pages and updated sitemap.xml (${urls.length} URLs).`);
