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
    keywords:
      'Chandrarang Embercrest 3 BHK Wakad, 3 BHK luxury flats in Wakad, 3 BHK Kaspate Wasti Wakad, 1284 sq ft 3 BHK Wakad, 1392 sq ft 3 BHK Wakad, 3 BHK duplex Wakad Pune, PR1260002501760',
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
    body: 'Designed for discerning families in West Pune, the 3 BHK Palatial Residences at Chandrarang The Embercrest combine expansive living-dining salons (23\'0" × 12\'0"), cantilevered sky decks, and private entrance foyers across three iconic G+30 high-rise towers.',
    specs: [
      ['Living & Dining Salon', '23\'0" × 12\'0" opening to cantilevered sky deck'],
      ['Master Bedroom Suite', '12\'0" × 13\'11" with attached balcony & en-suite'],
      ['Floorplate Privacy', 'Only 4 corner residences per floor (Zero shared walls)'],
      ['MahaRERA & Possession', 'PR1260002501760 • Target Possession Dec 2029'],
    ],
    faqs: [
      {
        q: 'What is the carpet area and price of a 3 BHK at Chandrarang Embercrest Wakad?',
        a: '3 BHK residences span 1,284 to 1,392 sq.ft. carpet area starting at ₹ 1.91 Cr* to ₹ 2.05 Cr* onwards, while 3 BHK Sky Duplexes span 1,862 sq.ft. starting at ₹ 3.63 Cr* onwards.',
      },
      {
        q: 'Do 3 BHK apartments at Chandrarang Embercrest share walls?',
        a: 'No. Every floor across all three G+30 towers houses only 4 corner residences, eliminating shared walls and maximizing cross-ventilation.',
      },
    ],
  },
  {
    slug: '4-bhk-luxury-apartments-wakad',
    title: 'Chandrarang Embercrest 4 BHK Luxury Apartments in Wakad | 1,851 Sq.Ft. | ₹ 2.77 Cr*',
    description:
      'Discover 4 BHK Signature Residences (1,851 sq.ft. carpet) and 4 BHK Sky Duplexes (2,048–2,920 sq.ft.) at Chandrarang The Embercrest, Wakad, Pune. G+30 towers, 60+ amenities. MahaRERA: PR1260002501760.',
    keywords:
      'Chandrarang Embercrest 4 BHK Wakad, 4 BHK luxury apartments in Wakad, 1851 sq ft 4 BHK Wakad, 4 BHK duplex Wakad Pune, 4 BHK near Hinjewadi Baner, PR1260002501760',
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
    body: 'Crafted for multi-generational grace and CXO/HNI families in Wakad, Baner, Balewadi, and Hinjewadi, the 4 BHK Signature Residences offer unmatched spatial volume (24\'7" × 13\'1" living-dining), dual-aspect skyline vistas, and resort-grade privacy.',
    specs: [
      ['Living & Dining Salon', '24\'7" × 13\'1" with expansive balcony deck'],
      ['Kitchen + Store + Wash', '16\'2" × 9\'0" gourmet kitchen with utility area'],
      ['Master Suite & Walk-In', '12\'0" × 14\'9" master + dedicated walk-in wardrobe'],
      ['MahaRERA & Possession', 'PR1260002501760 • Target Possession Dec 2029'],
    ],
    faqs: [
      {
        q: 'What is the carpet area and price of a 4 BHK at Chandrarang The Embercrest?',
        a: '4 BHK Signature Residences offer 1,851 sq.ft. carpet area starting at ₹ 2.77 Cr* onwards, and 4 BHK Duplexes range from 2,048 to 2,920 sq.ft. starting at ₹ 3.99 Cr* to ₹ 5.69 Cr* onwards.',
      },
      {
        q: 'How is parking planned for 4 BHK residences at Embercrest Wakad?',
        a: 'The 3.21-acre estate features 3 levels of dedicated covered parking plus a vehicle-free landscaped podium with EV charging provisions.',
      },
    ],
  },
  {
    slug: '5-bhk-sky-duplex-wakad',
    title: 'Chandrarang Embercrest 5 BHK Crown Sky Duplex in Wakad | 3,120 Sq.Ft. | ₹ 5.89 Cr*',
    description:
      'Limited-edition 5 BHK Crown Sky Duplexes (3,120 sq.ft. RERA carpet) atop G+30 towers at Chandrarang The Embercrest, Wakad, Pune. 270-degree skyline views. MahaRERA: PR1260002501760.',
    keywords:
      'Chandrarang Embercrest 5 BHK duplex, 5 BHK sky villa Wakad Pune, 3120 sq ft penthouse Wakad, ultra luxury duplex West Pune, PR1260002501760',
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
    specs: [
      ['RERA Carpet Area', '3,120 Sq.Ft. across two connected sky tiers'],
      ['Indicative Price', '₹ 5.89 Cr* Onwards (Flexipay & Spot Benefits available)'],
      ['Sky Deck & Aspect', '270° panoramic skyline vista with dual sky decks'],
      ['Exclusivity', 'Limited Crown Collection in 3 iconic G+30 towers'],
    ],
    faqs: [
      {
        q: 'What makes the 5 BHK Crown Duplex unique in Pune’s luxury market?',
        a: 'Spanning 3,120 sq.ft. of pure RERA carpet across two levels atop G+30 towers, it pairs villa-like separation of formal and private zones with 60+ podium amenities.',
      },
      {
        q: 'How can I schedule a private walkthrough for the 5 BHK Crown Duplex?',
        a: 'Use the Private Viewing scheduler on the homepage or connect via our Private Concierge WhatsApp desk for bespoke floorplans and cost sheets.',
      },
    ],
  },
  {
    slug: 'floor-plans-master-layout',
    title: 'Chandrarang Embercrest Floor Plans & 3.21-Acre Master Layout | Wakad',
    description:
      'View original 3 BHK, 4 BHK, 5 BHK Duplex floor plans with exact room dimensions and the 3.21-acre master site layout of Chandrarang The Embercrest, Wakad, Pune.',
    keywords:
      'Chandrarang Embercrest floor plan, Chandrarang Embercrest master plan, Embercrest Wakad layout, 3 BHK 4 BHK 5 BHK floor plan Wakad',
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
    specs: [
      ['Master Estate', '3.21 Acres with landscaped gardens, clubhouse & pool'],
      ['Tower Configuration', '3 Iconic G+30 Towers • 4 Corner Homes Per Floor'],
      ['Unit Plans Available', '3 BHK, 3 BHK Duplex, 4 BHK, 4 BHK Duplex, 5 BHK Duplex'],
      ['Parking & Podium', '3-Level Dedicated Parking + Vehicle-Free Podium Deck'],
    ],
    faqs: [
      {
        q: 'Are the room dimensions and master layout verified?',
        a: 'Yes, all unit floor plans (including detailed 3 BHK and 4 BHK room dimensions) and the 3.21-acre master layout are integrated in high resolution.',
      },
      {
        q: 'Are the apartments Vastu-compliant?',
        a: 'Residences are planned with East/West Vastu-compliant orientations and three-sided natural daylight.',
      },
    ],
  },
  {
    slug: 'price-cost-sheet',
    title: 'Chandrarang Embercrest Wakad Price List, Carpet Area & Flexipay Cost Sheet',
    description:
      'Latest price sheet and carpet areas for Chandrarang The Embercrest, Wakad: 3 BHK ₹1.91 Cr*, 4 BHK ₹2.77 Cr*, 3 BHK Duplex ₹3.63 Cr*, 4 BHK Duplex ₹3.99 Cr*, 5 BHK Duplex ₹5.89 Cr*.',
    keywords:
      'Chandrarang Embercrest price, Chandrarang Embercrest cost sheet, Embercrest Wakad price list, 3 BHK 4 BHK 5 BHK price Wakad',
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
    specs: [
      ['3 BHK Palatial', '1,284 – 1,392 Sq.Ft. Carpet • ₹ 1.91 – 2.05 Cr* Onwards'],
      ['4 BHK Signature', '1,851 Sq.Ft. Carpet • ₹ 2.77 Cr* Onwards'],
      ['3 BHK & 4 BHK Duplex', '1,862 Sq.Ft. (₹ 3.63 Cr*) | 2,048–2,920 Sq.Ft. (₹ 3.99–5.69 Cr*)'],
      ['5 BHK Crown Duplex', '3,120 Sq.Ft. Carpet • ₹ 5.89 Cr* Onwards'],
    ],
    faqs: [
      {
        q: 'What is the starting price at Chandrarang The Embercrest, Wakad?',
        a: '3 BHK luxury residences start at ₹ 1.91 Cr* onwards, 4 BHK residences start at ₹ 2.77 Cr* onwards, and 5 BHK Crown Duplexes start at ₹ 5.89 Cr* onwards.',
      },
      {
        q: 'Are Flexipay and bank loan options available?',
        a: 'Yes, Flexipay schedules, spot-booking early-buy benefits, and leading bank home loans are available—use our interactive EMI Estimator on the homepage.',
      },
    ],
  },
  {
    slug: 'amenities-clubhouse-wakad',
    title: 'Chandrarang Embercrest Amenities | 60+ Clubhouse, Pool & Wellness Spaces in Wakad',
    description:
      'Explore 60+ curated lifestyle amenities at Chandrarang The Embercrest, Wakad: Grand Clubhouse, Infinity Swimming Pool, Gym, Mini Theatre, Amphitheatre, and Biophilic Podium.',
    keywords:
      'Chandrarang Embercrest amenities, Embercrest Wakad clubhouse, swimming pool gym mini theatre Wakad luxury flats',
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
    specs: [
      ['Wellness & Aquatics', 'Resort Swimming Pool, Kids’ Pool & High-Tech Gymnasium'],
      ['Social & Cinema', 'Grand Clubhouse, Multipurpose Banquet Hall & Mini Theatre'],
      ['Outdoor & Landscape', 'Amphitheatre Stage, Senior Citizens’ Plaza & Sports Court'],
      ['Security & EV', '3-Tier Biometric Security, ANPR Boom Barriers & EV Charging'],
    ],
    faqs: [
      {
        q: 'How many lifestyle amenities are offered at Chandrarang The Embercrest?',
        a: 'The project offers 60+ curated lifestyle, wellness, social, and recreational amenities across its vehicle-free podium and multi-level clubhouse.',
      },
      {
        q: 'Is the podium level vehicle-free?',
        a: 'Yes, all vehicular movement is routed to the 3-level parking zones, keeping the landscaped podium safe for families and seniors.',
      },
    ],
  },
  {
    slug: 'kaspate-wasti-wakad-location',
    title: 'Chandrarang Embercrest Location Map | Kaspate Wasti, Wakad, Metro & Hinjewadi',
    description:
      'Site address & connectivity map for Chandrarang The Embercrest at Kaspate Wasti, Wakad, Pune 411057: 2 mins Wakad Chowk, 5 mins Metro & Phoenix Mall, 17 mins Hinjewadi IT Park.',
    keywords:
      'Chandrarang Embercrest address, Chandrarang Embercrest location map, Kaspate Wasti Wakad Pune 411057, Bhujbal Chowk Metro flats',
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
    specs: [
      ['Site Address', 'Kapate, Waghmare Rd, Kaspate Wasti, Wakad, Pune 411057'],
      ['Transit & Metro', '2 Mins Wakad Chowk • 5 Mins Bhujbal Chowk Pink Line Metro'],
      ['Retail & Dining', '5–10 Mins Phoenix Mall of the Millennium • 11 Mins Balewadi High St'],
      ['IT & Healthcare', '17 Mins Hinjewadi IT Park • 13 Mins Jupiter & Manipal Hospital'],
    ],
    faqs: [
      {
        q: 'Where is Chandrarang The Embercrest located in Wakad?',
        a: 'It is located at Kapate, Waghmare Rd, Kaspate Wasti, Wakad Central, Pune, Maharashtra 411057.',
      },
      {
        q: 'How close is it to Hinjewadi IT Park and the upcoming Metro?',
        a: 'It is 5 minutes from the upcoming Wakad / Bhujbal Chowk Metro station and 17 minutes from Hinjewadi Rajiv Gandhi Infotech Park.',
      },
    ],
  },
  {
    slug: 'west-pune-luxury-residences',
    title: 'Most Luxury Residences in West Pune & Pune Real Estate | Chandrarang Embercrest',
    description:
      'Why Chandrarang The Embercrest in Wakad leads Pune and West Pune luxury real estate across Hinjewadi, Baner, Balewadi, Aundh, Koregaon Park & Kalyani Nagar benchmarks.',
    keywords:
      'most luxury residences in Pune, West Pune luxury real estate, ultra luxury flats Baner Wakad Hinjewadi, NRI luxury investment Pune',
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
    specs: [
      ['Developer Legacy', 'Chandrarang Group (Est. 1992 • 4.5M+ Sq.Ft. Delivered in Pune)'],
      ['West Pune Hubs', 'Wakad, Hinjewadi, Baner, Balewadi, Aundh, Bavdhan, Punawale'],
      ['Pune-Wide Appeal', 'Koregaon Park & Boat Club Road-grade 4-per-floor privacy'],
      ['MahaRERA Verified', 'PR1260002501760 • Dec 2029 Target Possession'],
    ],
    faqs: [
      {
        q: 'Why invest in West Pune luxury real estate at Wakad Central?',
        a: 'Wakad sits at the junction of Hinjewadi IT Park, Baner–Balewadi, Aundh, and the Mumbai–Pune Expressway, driving strong corporate rental demand and long-term appreciation.',
      },
      {
        q: 'Who is the developer of Chandrarang The Embercrest?',
        a: 'Chandrarang Group (est. 1992), a trusted Pune real estate developer with over 4.5 million sq.ft. of completed residential and commercial landmarks.',
      },
    ],
  },
];

function renderPage(p) {
  const canonical = `${BASE_URL}/${p.slug}/`;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/official/logo/logo.svg" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="en-IN" href="${canonical}" />
    <link rel="alternate" hreflang="x-default" href="${canonical}" />
    <title>${p.title}</title>
    <meta name="description" content="${p.description}" />
    <meta name="keywords" content="${p.keywords}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="geo.region" content="IN-MH" />
    <meta name="geo.placename" content="Wakad, Pune, Maharashtra" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Chandrarang The Embercrest" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${p.title}" />
    <meta property="og:description" content="${p.description}" />
    <meta property="og:image" content="${BASE_URL}${p.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${p.title}" />
    <meta name="twitter:description" content="${p.description}" />
    <meta name="twitter:image" content="${BASE_URL}${p.image}" />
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
    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
    <style>
      *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:'Plus Jakarta Sans',sans-serif;background:#fffdf9;color:#0f172a;line-height:1.7}
      .wrap{width:min(1080px,92vw);margin:0 auto;padding:2.5rem 0 4rem}
      .nav{display:flex;justify-content:space-between;align-items:center;padding:.85rem 1.5rem;background:#fff;border:1px solid rgba(245,158,11,.35);border-radius:999px;margin-bottom:2.5rem;box-shadow:0 10px 28px -8px rgba(15,23,42,.12)}
      .nav img{height:38px}
      .btn{display:inline-flex;align-items:center;gap:.5rem;padding:.85rem 1.75rem;border-radius:999px;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;text-decoration:none;font-weight:700;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase}
      .kicker{font-size:.75rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#ea580c;margin-bottom:.75rem}
      h1{font-family:'Cormorant Garamond',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);line-height:1.08;margin-bottom:1.25rem}
      h2{font-family:'Cormorant Garamond',serif;font-size:1.9rem;margin:2.5rem 0 1rem;color:#0f172a}
      .lead{font-size:1.05rem;color:#475569;margin-bottom:2rem;max-width:72ch}
      .hero-img{width:100%;max-height:480px;object-fit:contain;background:#fff;border:2px solid rgba(245,158,11,.3);border-radius:18px;padding:1rem;margin-bottom:2rem}
      ul{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;margin-bottom:2.5rem}
      li{background:#fff7e8;border:1px solid rgba(245,158,11,.35);border-radius:14px;padding:1.2rem;font-weight:600;font-size:.92rem;color:#9a3412}
      table{width:100%;border-collapse:collapse;background:#fff;border:1px solid rgba(245,158,11,.3);border-radius:14px;overflow:hidden;margin-bottom:2rem}
      th,td{padding:1rem 1.25rem;text-align:left;border-bottom:1px solid rgba(245,158,11,.15);font-size:.92rem}
      th{background:#fff7e8;color:#9a3412;font-weight:700;width:34%}
      .faq-box{background:#fff;border:1px solid rgba(245,158,11,.28);border-radius:14px;padding:1.25rem 1.5rem;margin-bottom:.85rem}
      .faq-box strong{display:block;font-family:'Cormorant Garamond',serif;font-size:1.25rem;margin-bottom:.35rem;color:#0f172a}
      .faq-box p{font-size:.92rem;color:#475569}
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
      <h2>Key Architectural &amp; Project Specifications</h2>
      <table>
        <tbody>
          ${p.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      <h2>Frequently Asked Questions</h2>
      ${p.faqs.map((f) => `<div class="faq-box"><strong>${f.q}</strong><p>${f.a}</p></div>`).join('\n      ')}
      <div style="margin-top:2rem;display:flex;flex-wrap:wrap;gap:.85rem">
        <a class="btn" href="${p.ctaHash}">${p.ctaLabel}</a>
        <a class="btn" style="background:#0f172a" href="tel:+917744009295">Call +91 77440 09295</a>
        <a class="btn" style="background:#16a34a" href="https://wa.me/917744009295?text=Hello!%20Interested%20in%20Chandrarang%20The%20Embercrest%20Wakad" target="_blank" rel="noopener noreferrer">WhatsApp Concierge</a>
      </div>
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
    <lastmod>2026-12-12</lastmod>
    <changefreq>daily</changefreq>
    <priority>${idx === 0 ? '1.0' : '0.9'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf-8');

console.log(`Generated ${PAGES.length} hardened programmatic SEO pages and updated sitemap.xml (${urls.length} URLs).`);
