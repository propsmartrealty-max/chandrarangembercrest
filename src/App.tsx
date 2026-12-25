import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Mail,
  Maximize2,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  AMENITIES,
  BLOG_ARTICLES,
  BUYER_ARTIFACTS,
  CONNECTIVITY,
  EMBERCREST_WAKAD_KEYWORDS,
  FAQS,
  GALLERY_ITEMS,
  HERO_BANNERS,
  LUXURY_INTELLIGENCE,
  MARKET_CORRIDORS,
  MASTER_PLANS,
  PROJECT_META,
  RESIDENCES,
  RESIDENCE_COMPARISON_MATRIX,
  SERP_PILLAR_LINKS,
  SPECIFICATIONS,
  WEST_PUNE_BENCHMARK_MATRIX,
  type AmenityVisualItem,
  type GalleryItem,
  type ResidenceConfig,
} from './data/projectData';
import { useCountUp, useScrollProgress, useScrollReveal } from './hooks/useMotion';

type AmenityFilter = 'All' | AmenityVisualItem['category'];
type GalleryFilter = 'All' | GalleryItem['category'];

interface LightboxState {
  items: { src: string; title: string; subtitle?: string }[];
  index: number;
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  // Residence Configurator
  const [activeResidenceId, setActiveResidenceId] = useState<ResidenceConfig['id']>('4bhk');
  const [residenceViewMode, setResidenceViewMode] = useState<'render' | 'floorplan'>('render');

  // Master Plan & Floorplan Viewer
  const [activePlanId, setActivePlanId] = useState(MASTER_PLANS[0].id);

  // Gallery & Amenities Filters
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All');
  const [amenityFilter, setAmenityFilter] = useState<AmenityFilter>('All');

  // Lightbox & FAQ
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // EMI Estimator State
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);

  // 3D Tilt state for Hero Stat Card
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });

  // Scroll progress & reveal choreography
  const scrollProgress = useScrollProgress();
  useScrollReveal([galleryFilter, amenityFilter]);

  // Animated Metric Counters
  const acresCounter = useCountUp(3.21, 2, 1200);
  const storeysCounter = useCountUp(30, 0, 1200);
  const perFloorCounter = useCountUp(4, 0, 1000);
  const possessionCounter = useCountUp(2029, 0, 1400);

  // Private Viewing Modal & Form State
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<string>('4 BHK (1,851 Sq.Ft.) — ₹ 2.77 Cr*');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    visitDate: '',
  });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        setModalOpen(false);
        setMobileMenuOpen(false);
      } else if (lightbox && lightbox.items.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
          );
        } else if (e.key === 'ArrowLeft') {
          setLightbox((prev) =>
            prev
              ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
              : null
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const activeResidence =
    RESIDENCES.find((r) => r.id === activeResidenceId) ?? RESIDENCES[0];

  const activePlan =
    MASTER_PLANS.find((p) => p.id === activePlanId) ?? MASTER_PLANS[0];

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryFilter);

  const filteredAmenities =
    amenityFilter === 'All'
      ? AMENITIES
      : AMENITIES.filter((a) => a.category === amenityFilter);

  const openModalWithConfig = (configLabel: string) => {
    setSelectedConfig(configLabel);
    setFormError('');
    setSubmitted(false);
    setModalOpen(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello! I am interested in Chandrarang The Embercrest, Wakad (${selectedConfig}).${
      formData.name ? ` Name: ${formData.name}.` : ''
    }${formData.phone ? ` Phone: ${formData.phone}.` : ''}${
      formData.email ? ` Email: ${formData.email}.` : ''
    }${formData.visitDate ? ` Preferred Visit Date: ${formData.visitDate}.` : ''} Please share the floorplan & cost sheet.`
  );
  const whatsappUrl = `https://wa.me/917744009295?text=${whatsappText}`;
  const mailtoSubject = encodeURIComponent(
    `Chandrarang The Embercrest Wakad Enquiry — ${selectedConfig}`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Chandrarang Embercrest Concierge,\n\nI would like to enquire about: ${selectedConfig}\nName: ${
      formData.name || 'N/A'
    }\nPhone: ${formData.phone || 'N/A'}\nEmail: ${formData.email || 'N/A'}\nPreferred Visit Date: ${
      formData.visitDate || 'Flexible'
    }\n\nPlease share the floorplan, brochure, and cost sheet.`
  );
  const mailtoUrl = `mailto:propsmartrealty@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          configuration: selectedConfig,
          visitDate: formData.visitDate,
          source: modalOpen ? 'dossier_modal' : 'private_viewing_form',
        }),
      });
    } catch {
      // Fallback to confirmation + WhatsApp handoff if offline/local preview
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // EMI Calculation for active residence
  const totalPriceInr = activeResidence.priceCr * 1_00_00_000;
  const downPaymentInr = (totalPriceInr * downPaymentPct) / 100;
  const loanPrincipal = totalPriceInr - downPaymentInr;
  const monthlyRate = interestRate / 12 / 100;
  const months = tenureYears * 12;
  const monthlyEmi =
    monthlyRate > 0
      ? (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : loanPrincipal / months;

  const formatInrCompact = (amount: number) => {
    if (amount >= 1_00_00_000) return `₹ ${(amount / 1_00_00_000).toFixed(2)} Cr`;
    if (amount >= 1_00_000) return `₹ ${(amount / 1_00_000).toFixed(2)} L`;
    return `₹ ${Math.round(amount).toLocaleString('en-IN')}`;
  };

  return (
    <div>
      {/* Scroll Progress Ribbon */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Floating Single-Line Pill Navigation */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#top" className="brand-mark" aria-label="Chandrarang The Embercrest Home">
            <img
              src="/official/logo/logo.svg"
              alt="The Embercrest by Chandrarang"
              className="brand-logo-img"
              width={134}
              height={38}
            />
          </a>

          <ul className="nav-links">
            <li>
              <a href="#residences">Residences</a>
            </li>
            <li>
              <a href="#master-plans">Plans</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
            <li>
              <a href="#sanctuary">Amenities</a>
            </li>
            <li>
              <a href="#neighborhood">Location</a>
            </li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
            <button
              type="button"
              className="nav-cta nav-cta-desktop"
              onClick={() => openModalWithConfig('4 BHK (1,851 Sq.Ft.) — ₹ 2.77 Cr*')}
            >
              Book Viewing
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              marginTop: '0.6rem',
              background: 'rgba(255, 255, 255, 0.98)',
              border: '1.5px solid rgba(245, 158, 11, 0.38)',
              borderRadius: '20px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.18)',
            }}
          >
            {[
              ['Overview', '#architecture'],
              ['Residences & Price', '#residences'],
              ['Master & Floor Plans', '#master-plans'],
              ['Gallery', '#gallery'],
              ['Amenities', '#sanctuary'],
              ['Location', '#neighborhood'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: '#0f172a',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              className="btn-primary"
              style={{ justifyContent: 'center' }}
              onClick={() => {
                setMobileMenuOpen(false);
                openModalWithConfig('4 BHK (1,851 Sq.Ft.) — ₹ 2.77 Cr*');
              }}
            >
              Book Viewing <ArrowRight size={15} />
            </button>
          </div>
        )}
      </header>

      {/* Main Semantic Content */}
      <main id="main-content">
      {/* Hero Section with Original Official Banners (Smooth Crossfade) */}
      <section id="top" className="hero">
        <div className="hero-media">
          {HERO_BANNERS.map((banner, idx) => (
            <img
              key={banner.src}
              src={banner.src}
              alt={banner.alt}
              width={1920}
              height={1080}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              decoding={idx === 0 ? 'sync' : 'async'}
              style={{
                position: 'absolute',
                inset: 0,
                opacity: idx === heroIndex ? 1 : 0,
                transition: 'opacity 1.1s ease-in-out',
              }}
            />
          ))}
        </div>
        <div className="hero-scrim" />

        <div className="container hero-content">
          <div>
            <p className="kicker kicker-light hero-anim-1">
              <span className="live-dot" aria-hidden="true" />
              Kaspate Wasti • Wakad Central, Pune &nbsp;|&nbsp; MahaRERA: {PROJECT_META.rera}
            </p>
            <h1 className="display-title hero-title hero-anim-2">
              Where the Skyline Bows to <em>Quiet Permanence.</em>
            </h1>
            <p className="hero-subtitle hero-anim-3">
              Three iconic G+30 architectural towers across 3.21 acres in Wakad. Ultra-spacious 3,
              4 &amp; 5 BHK residences and sky duplexes—crafted with only four corner homes per
              floor, starting at {PROJECT_META.startingPrice}.
            </p>
            <div className="hero-actions hero-anim-4">
              <a href="#residences" className="btn-primary">
                Explore Floor Plans &amp; Pricing <ArrowRight size={16} />
              </a>
              <button
                type="button"
                className="btn-outline-light"
                onClick={() => openModalWithConfig('Private Lounge Walkthrough')}
              >
                Book Private Viewing <Calendar size={16} />
              </button>
            </div>

            {/* Banner Switcher */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '2rem' }}>
              {HERO_BANNERS.map((b, idx) => (
                <button
                  key={b.src}
                  type="button"
                  aria-label={`View hero elevation ${idx + 1}`}
                  onClick={() => setHeroIndex(idx)}
                  style={{
                    width: idx === heroIndex ? '36px' : '14px',
                    height: '3px',
                    border: 'none',
                    cursor: 'pointer',
                    background:
                      idx === heroIndex ? 'var(--accent-gold)' : 'rgba(246, 242, 233, 0.35)',
                    transition: 'all 0.35s ease',
                  }}
                />
              ))}
            </div>
          </div>

          <aside
            className="hero-aside hero-aside-tilt hero-anim-4"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setHeroTilt({ rx: -y * 8, ry: x * 8 });
            }}
            onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(900px) rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
            }}
          >
            <div>
              <div className="hero-stat-label">Land &amp; Elevation</div>
              <div className="hero-stat-value">3.21 Acres • G + 30 Floors</div>
            </div>
            <div>
              <div className="hero-stat-label">Low-Density Floorplate</div>
              <div className="hero-stat-value">Only 4 Homes Per Floor</div>
            </div>
            <div>
              <div className="hero-stat-label">Starting Guide</div>
              <div className="hero-stat-value">₹ 1.91 Cr* Onwards</div>
            </div>
          </aside>
        </div>
      </section>

      {/* Architectural Ethos & Key Metrics */}
      <section id="architecture" className="section-pad section-with-orbs">
        <div className="ambient-orb orb-1" aria-hidden="true" />
        <div className="ambient-orb orb-2" aria-hidden="true" />
        <div className="container ethos-grid">
          <div data-reveal="left">
            <p className="kicker">Chandrarang Group • Est. 1992</p>
            <h2 className="section-heading">
              Rarefied Space in the Heart of Wakad Central.
            </h2>
            <p className="ethos-copy">
              With over 4.5 million sq. ft. of landmark developments across Pune, Chandrarang
              Group presents <strong>The Embercrest</strong>—an ultra-low-density residential
              enclave at Kaspate Wasti, Wakad.
            </p>
            <p className="ethos-copy">
              Three sculptural 30-storey towers rise above a 3-level parking and vehicle-free
              podium deck, placing just four corner residences on every floor for uninterrupted
              daylight, cross-ventilation, and acoustic calm.
            </p>
            <div style={{ marginTop: '2.2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#master-plans" className="btn-outline-dark">
                Inspect Master Layout <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="metrics-grid">
            <div className="metric-cell" data-reveal="scale" data-delay="1" ref={acresCounter.ref}>
              <div className="metric-num">
                {acresCounter.value.toFixed(2)}<span>Acres</span>
              </div>
              <div className="metric-title">Expansive Estate</div>
              <p className="metric-desc">
                Vehicle-free landscaped podium and 3 levels of dedicated parking.
              </p>
            </div>
            <div className="metric-cell" data-reveal="scale" data-delay="2" ref={storeysCounter.ref}>
              <div className="metric-num">
                G+{storeysCounter.value}<span>Storeys</span>
              </div>
              <div className="metric-title">3 Iconic Towers</div>
              <p className="metric-desc">
                Commanding skyline views across Wakad, Baner, and Hinjewadi.
              </p>
            </div>
            <div className="metric-cell" data-reveal="scale" data-delay="3" ref={perFloorCounter.ref}>
              <div className="metric-num">
                0{perFloorCounter.value}<span>Per Floor</span>
              </div>
              <div className="metric-title">Corner Privacy</div>
              <p className="metric-desc">
                Every home is a corner sanctuary with zero shared walls.
              </p>
            </div>
            <div className="metric-cell" data-reveal="scale" data-delay="4" ref={possessionCounter.ref}>
              <div className="metric-num">
                Dec<span>{possessionCounter.value}</span>
              </div>
              <div className="metric-title">Target Possession</div>
              <p className="metric-desc">
                MahaRERA Registered: PR1260002501760.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Residences Configurator & Full Pricing Schedule */}
      <section id="residences" className="residences-section">
        <div className="container">
          <div className="residences-header">
            <div>
              <p className="kicker kicker-light">The Residence Collection</p>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Configurations, Carpet Areas &amp; Pricing.
              </h2>
            </div>

            <div className="tab-bar" role="tablist" aria-label="Residence configurations">
              {RESIDENCES.map((res) => (
                <button
                  key={res.id}
                  type="button"
                  role="tab"
                  aria-selected={activeResidence.id === res.id}
                  className={`tab-btn ${activeResidence.id === res.id ? 'active' : ''}`}
                  onClick={() => setActiveResidenceId(res.id)}
                >
                  {res.label}
                </button>
              ))}
            </div>
          </div>

          <div className="residence-card" data-reveal="up">
            <div className="residence-media" style={{ background: '#141210' }}>
              <img
                key={`${activeResidence.id}-${residenceViewMode}`}
                className="stage-swap"
                src={
                  residenceViewMode === 'render'
                    ? activeResidence.image
                    : activeResidence.floorplanImage
                }
                alt={activeResidence.title}
                width={800}
                height={520}
                loading="lazy"
                decoding="async"
                style={{
                  objectFit: residenceViewMode === 'floorplan' ? 'contain' : 'cover',
                  background: residenceViewMode === 'floorplan' ? '#faf8f4' : 'transparent',
                }}
              />
              <span className="residence-badge">{activeResidence.badge}</span>

              <div
                style={{
                  position: 'absolute',
                  bottom: '1.25rem',
                  left: '1.25rem',
                  display: 'flex',
                  gap: '0.5rem',
                }}
              >
                <button
                  type="button"
                  className={`tab-btn ${residenceViewMode === 'render' ? 'active' : ''}`}
                  style={{ padding: '0.5rem 1rem', background: residenceViewMode === 'render' ? 'var(--accent-gold)' : 'rgba(14,13,12,0.85)' }}
                  onClick={() => setResidenceViewMode('render')}
                >
                  Interior View
                </button>
                <button
                  type="button"
                  className={`tab-btn ${residenceViewMode === 'floorplan' ? 'active' : ''}`}
                  style={{ padding: '0.5rem 1rem', background: residenceViewMode === 'floorplan' ? 'var(--accent-gold)' : 'rgba(14,13,12,0.85)' }}
                  onClick={() => setResidenceViewMode('floorplan')}
                >
                  Floor Plan
                </button>
              </div>
            </div>

            <div className="residence-body">
              <div>
                <span className="kicker">Configuration Dossier</span>
                <h3 className="residence-name">{activeResidence.title}</h3>
                <p className="residence-tagline">{activeResidence.tagline}</p>
              </div>

              <div className="spec-list">
                <div>
                  <div className="spec-label">Carpet Area</div>
                  <div className="spec-value">{activeResidence.carpetArea}</div>
                </div>
                <div>
                  <div className="spec-label">Price Guide</div>
                  <div className="spec-value" style={{ color: 'var(--accent-coral)' }}>
                    {activeResidence.priceGuide}
                  </div>
                </div>
                <div>
                  <div className="spec-label">Floorplate</div>
                  <div className="spec-value">{activeResidence.floorDensity}</div>
                </div>
                <div>
                  <div className="spec-label">Orientation</div>
                  <div className="spec-value">{activeResidence.orientation}</div>
                </div>
              </div>

              <div>
                <div className="feature-pills" style={{ marginBottom: '1.8rem' }}>
                  {activeResidence.highlights.map((h) => (
                    <span key={h} className="feature-pill">
                      {h}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flex: '1 1 220px', justifyContent: 'center' }}
                    onClick={() =>
                      openModalWithConfig(
                        `${activeResidence.label} (${activeResidence.carpetArea}) — ${activeResidence.priceGuide}`
                      )
                    }
                  >
                    Request Cost Sheet &amp; Floorplan <ArrowRight size={16} />
                  </button>
                  <a
                    href={`https://wa.me/917744009295?text=${encodeURIComponent(
                      `Hello! I would like the floorplan & cost sheet for ${activeResidence.label} (${activeResidence.carpetArea}) at Chandrarang The Embercrest, Wakad.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ background: '#16a34a', justifyContent: 'center' }}
                  >
                    <MessageCircle size={16} /> WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Pricing & Carpet Area Schedule */}
          <div className="schedule-table-wrap">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Configuration</th>
                  <th>Carpet Area</th>
                  <th>Indicative Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {RESIDENCES.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>
                      {r.label}
                    </td>
                    <td>{r.carpetArea}</td>
                    <td style={{ color: 'var(--accent-coral)', fontWeight: 700 }}>
                      {r.priceGuide}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="nav-cta"
                        onClick={() =>
                          openModalWithConfig(`${r.label} (${r.carpetArea}) — ${r.priceGuide}`)
                        }
                      >
                        Price Breakup
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Investment & EMI Estimator */}
          <div className="emi-card" data-reveal="up">
            <div className="emi-controls">
              <div>
                <span className="kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Calculator size={15} /> Flexipay &amp; Home Loan Estimator
                </span>
                <h3 className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 700, marginTop: '0.35rem' }}>
                  Plan Your {activeResidence.label} Investment
                </h3>
              </div>

              <div className="emi-slider-row">
                <div className="emi-slider-head">
                  <label htmlFor="dp-slider">Down Payment</label>
                  <span>{downPaymentPct}% ({formatInrCompact(downPaymentInr)})</span>
                </div>
                <input
                  id="dp-slider"
                  className="emi-slider"
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                />
              </div>

              <div className="emi-slider-row">
                <div className="emi-slider-head">
                  <label htmlFor="tenure-slider">Loan Tenure</label>
                  <span>{tenureYears} Years</span>
                </div>
                <input
                  id="tenure-slider"
                  className="emi-slider"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                />
              </div>

              <div className="emi-slider-row">
                <div className="emi-slider-head">
                  <label htmlFor="rate-slider">Indicative Interest Rate</label>
                  <span>{interestRate.toFixed(1)}% p.a.</span>
                </div>
                <input
                  id="rate-slider"
                  className="emi-slider"
                  type="range"
                  min={7.5}
                  max={11.0}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="emi-result-box">
              <div className="spec-label">Estimated Monthly EMI</div>
              <div className="emi-monthly">{formatInrCompact(monthlyEmi)} / mo</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted-dark)' }}>
                Based on {activeResidence.label} indicative base price of{' '}
                <strong>₹ {activeResidence.priceCr.toFixed(2)} Cr*</strong>.
              </p>

              <div className="emi-breakdown">
                <div>
                  <div className="spec-label">Loan Amount</div>
                  <div className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                    {formatInrCompact(loanPrincipal)}
                  </div>
                </div>
                <div>
                  <div className="spec-label">Down Payment</div>
                  <div className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                    {formatInrCompact(downPaymentInr)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                onClick={() =>
                  openModalWithConfig(
                    `${activeResidence.label} Flexipay Plan (EMI ~${formatInrCompact(monthlyEmi)}/mo)`
                  )
                }
              >
                Request Official Cost Sheet <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Master Site Layout & Original Floor Plans */}
      <section id="master-plans" className="plans-section">
        <div className="container">
          <p className="kicker">Architectural Blueprints</p>
          <h2 className="section-heading" style={{ marginBottom: '0.6rem' }}>
            Master Layout &amp; Original Floor Plans.
          </h2>
          <p style={{ color: 'var(--text-muted-dark)', maxWidth: '58ch' }}>
            Select any master layout, unit floor plan, or tower wing plate below. Click the
            blueprint to inspect it in full-screen high resolution.
          </p>

          <div className="plans-viewer">
            <div className="plans-list">
              {MASTER_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  className={`plan-item-btn ${activePlan.id === plan.id ? 'active' : ''}`}
                  onClick={() => setActivePlanId(plan.id)}
                >
                  <div className="plan-item-title">{plan.title}</div>
                  <div className="plan-item-sub">{plan.subtitle}</div>
                </button>
              ))}
            </div>

            <div className="plan-stage">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div>
                  <h3 className="font-serif" style={{ fontSize: '1.75rem', fontWeight: 500 }}>
                    {activePlan.title}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted-dark)' }}>
                    {activePlan.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-outline-dark"
                  style={{ padding: '0.6rem 1.2rem' }}
                  onClick={() =>
                    openModalWithConfig(`High-Res PDF: ${activePlan.title}`)
                  }
                >
                  Download PDF
                </button>
              </div>

              <div
                className="plan-stage-img-wrap"
                onClick={() =>
                  setLightbox({
                    items: MASTER_PLANS.map((p) => ({
                      src: p.src,
                      title: p.title,
                      subtitle: p.subtitle,
                    })),
                    index: MASTER_PLANS.findIndex((p) => p.id === activePlan.id),
                  })
                }
              >
                <img
                  key={activePlan.id}
                  className="stage-swap"
                  src={activePlan.src}
                  alt={activePlan.title}
                  width={900}
                  height={560}
                  loading="lazy"
                  decoding="async"
                />
                <span className="zoom-pill">
                  <Maximize2 size={14} /> Click to Zoom
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Original Architectural Gallery */}
      <section id="gallery" className="gallery-section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '2rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p className="kicker">Visual Archive</p>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                The Complete Embercrest Gallery.
              </h2>
            </div>

            <div className="tab-bar">
              {(['All', 'Exterior & Towers', 'Interiors & Living', 'Skyline & Podium'] as GalleryFilter[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-btn ${galleryFilter === cat ? 'active' : ''}`}
                    onClick={() => setGalleryFilter(cat)}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="gallery-grid">
            {filteredGallery.map((item, idx) => (
              <div
                key={item.id}
                data-reveal="scale"
                data-delay={String((idx % 4) + 1)}
                className={`gallery-tile ${idx === 0 && galleryFilter === 'All' ? 'featured' : ''}`}
                onClick={() =>
                  setLightbox({
                    items: filteredGallery.map((g) => ({
                      src: g.src,
                      title: g.title,
                      subtitle: g.category,
                    })),
                    index: idx,
                  })
                }
              >
                <img
                  src={item.src}
                  alt={item.title}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
                <div className="gallery-tile-overlay">
                  <span className="kicker kicker-light" style={{ fontSize: '0.62rem' }}>
                    {item.category}
                  </span>
                  <div className="font-serif" style={{ fontSize: '1.3rem', marginTop: '0.2rem' }}>
                    {item.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Sanctuary — Official Amenities with Original Visuals */}
      <section id="sanctuary" className="sanctuary-section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '2rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p className="kicker">60+ Lifestyle &amp; Wellness Amenities</p>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                The Podium &amp; Clubhouse Sanctuary.
              </h2>
            </div>
            <p style={{ maxWidth: '44ch', color: 'var(--text-muted-dark)', fontSize: '0.96rem' }}>
              Every lifestyle amenity rendered across the podium and clubhouse levels—designed for
              all generations.
            </p>
          </div>

          <div
            className="amenity-filter-row"
            style={{ marginTop: '2.5rem' }}
            role="group"
            aria-label="Filter amenities by category"
          >
            {(['All', 'Wellness', 'Clubhouse', 'Landscape', 'Recreation'] as AmenityFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-chip ${amenityFilter === cat ? 'active' : ''}`}
                  onClick={() => setAmenityFilter(cat)}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="amenity-grid">
            {filteredAmenities.map((amenity, idx) => (
              <article
                key={amenity.title}
                data-reveal="up"
                data-delay={String((idx % 3) + 1)}
                className="amenity-visual-card"
                style={{ cursor: 'zoom-in' }}
                onClick={() =>
                  setLightbox({
                    items: filteredAmenities.map((a) => ({
                      src: a.image,
                      title: a.title,
                      subtitle: a.description,
                    })),
                    index: filteredAmenities.findIndex((a) => a.title === amenity.title),
                  })
                }
              >
                <div className="amenity-visual-img">
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="amenity-visual-body">
                  <span className="kicker" style={{ fontSize: '0.64rem' }}>
                    {amenity.category}
                  </span>
                  <h3 className="amenity-title" style={{ marginTop: '0.35rem' }}>
                    {amenity.title}
                  </h3>
                  <p className="amenity-desc">{amenity.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Specifications */}
      <section id="specifications" className="specs-section">
        <div className="container">
          <p className="kicker">Engineering &amp; Craftsmanship</p>
          <h2 className="section-heading">
            Detailed Architectural Specifications.
          </h2>

          <div className="specs-grid">
            {SPECIFICATIONS.map((spec, idx) => (
              <article
                key={spec.num}
                className="spec-card"
                data-reveal="up"
                data-delay={String((idx % 3) + 1)}
              >
                <div className="spec-card-num">{spec.num}</div>
                <h3 className="spec-card-title">{spec.title}</h3>
                <ul className="spec-card-list">
                  {spec.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Wakad Neighborhood, Connectivity & Official Location Map */}
      <section id="neighborhood" className="location-section">
        <div className="container location-grid">
          <div>
            <p className="kicker">Wakad Central Connectivity</p>
            <h2 className="section-heading">
              Connected to Everything. Removed from the Noise.
            </h2>
            <p
              style={{
                color: 'var(--text-muted-light)',
                fontSize: '0.96rem',
                lineHeight: 1.8,
                marginBottom: '1.8rem',
              }}
            >
              {PROJECT_META.location}
            </p>

            <div className="connectivity-list">
              {CONNECTIVITY.map((item) => (
                <div key={item.place} className="connectivity-row">
                  <div>
                    <div className="connectivity-place">{item.place}</div>
                    <div className="connectivity-cat">{item.category}</div>
                  </div>
                  <div className="connectivity-time">{item.time}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                border: '1px solid var(--border-dark)',
                background: '#ffffff',
                padding: '1rem',
                cursor: 'zoom-in',
                position: 'relative',
              }}
              onClick={() =>
                setLightbox({
                  items: [
                    {
                      src: '/official/floorplans/locationmap.webp',
                      title: 'Chandrarang The Embercrest — Official Location Map',
                      subtitle: PROJECT_META.location,
                    },
                  ],
                  index: 0,
                })
              }
            >
              <img
                src="/official/floorplans/locationmap.webp"
                alt="Chandrarang Embercrest Wakad Official Location Map"
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 'auto' }}
              />
              <span className="zoom-pill">
                <Maximize2 size={14} /> Inspect Location Map
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Private Viewing & Concierge Inquiry */}
      <section id="private-viewing" className="inquiry-section">
        <div className="container">
          <div className="inquiry-box">
            <div>
              <p className="kicker">By Private Appointment</p>
              <h2 className="section-heading">
                Schedule a Private Lounge Walkthrough.
              </h2>
              <p
                style={{
                  color: 'var(--text-muted-light)',
                  fontSize: '0.96rem',
                  lineHeight: 1.8,
                  marginBottom: '2rem',
                }}
              >
                Request the official brochure, detailed cost sheet, or a guided site tour at
                Chandrarang The Embercrest, Kaspate Wasti, Wakad.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <MapPin size={18} color="#c69c57" />
                  <span>{PROJECT_META.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Compass size={18} color="#c69c57" />
                  <span>MahaRERA No.: {PROJECT_META.rera}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Phone size={18} color="#c69c57" />
                  <a
                    href="tel:+917744009295"
                    style={{ color: '#0f172a', fontWeight: 700, textDecoration: 'none' }}
                  >
                    +91 77440 09295 • Call / WhatsApp Concierge (10:00 AM – 7:30 PM)
                  </a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Mail size={18} color="#c69c57" />
                  <a
                    href="mailto:propsmartrealty@gmail.com"
                    style={{ color: '#0f172a', fontWeight: 700, textDecoration: 'none' }}
                  >
                    propsmartrealty@gmail.com • Email Enquiries
                  </a>
                </div>
              </div>
            </div>

            <div>
              {submitted ? (
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: '1rem',
                    padding: '2.5rem',
                    border: '1px solid rgba(201, 158, 90, 0.35)',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  <CheckCircle2 size={36} color="#dfc088" />
                  <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: 400 }}>
                    Private Viewing Requested
                  </h3>
                  <p style={{ color: 'var(--text-muted-light)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    Thank you, <strong>{formData.name || 'Guest'}</strong>. Our Senior Residence
                    Advisor will connect with you shortly regarding{' '}
                    <strong>{selectedConfig}</strong>.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ background: '#16a34a' }}
                    >
                      <MessageCircle size={16} /> WhatsApp Enquiry
                    </a>
                    <a href={mailtoUrl} className="btn-outline-dark">
                      <Mail size={16} /> Email propsmartrealty@gmail.com
                    </a>
                    <button
                      type="button"
                      className="btn-outline-dark"
                      onClick={() => setSubmitted(false)}
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form className="form-grid" onSubmit={handleInquirySubmit}>
                  {formError && (
                    <div
                      className="form-field full"
                      style={{
                        padding: '0.75rem 1rem',
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        borderRadius: '10px',
                        color: '#b91c1c',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      {formError}
                    </div>
                  )}
                  <div className="form-field">
                    <label htmlFor="full-name">Full Name</label>
                    <input
                      id="full-name"
                      type="text"
                      required
                      placeholder="Aarav Deshmukh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="config">Preferred Residence</label>
                    <select
                      id="config"
                      value={selectedConfig}
                      onChange={(e) => setSelectedConfig(e.target.value)}
                    >
                      {RESIDENCES.map((r) => (
                        <option
                          key={r.id}
                          value={`${r.label} (${r.carpetArea}) — ${r.priceGuide}`}
                        >
                          {r.label} ({r.carpetArea}) — {r.priceGuide}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field full">
                    <label htmlFor="visit-date">Preferred Viewing Date (Optional)</label>
                    <input
                      id="visit-date"
                      type="date"
                      value={formData.visitDate}
                      onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                    />
                  </div>
                  <div className="form-field full" style={{ marginTop: '0.5rem' }}>
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={submitting}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      {submitting ? 'Confirming Appointment...' : 'Confirm Private Appointment'}{' '}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Buyer FAQs */}
      <section id="faq" className="faq-section">
        <div className="container">
          <p className="kicker">Buyer &amp; Investor Clarity</p>
          <h2 className="section-heading">Frequently Asked Questions.</h2>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                        color: 'var(--accent-coral)',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pune & West Pune Luxury Real Estate Authority */}
      <section id="pune-luxury-market" className="market-section">
        <div className="container">
          <p className="kicker">Pune Luxury Real Estate • West Pune Benchmark</p>
          <h2 className="section-heading">
            Pune’s Premier Address for Ultra-Luxury &amp; Premium Residences.
          </h2>
          <p style={{ color: 'var(--text-muted-dark)', maxWidth: '72ch', fontSize: '0.98rem', lineHeight: 1.8 }}>
            Across Pune’s luxury real estate landscape—from Koregaon Park, Boat Club Road, and
            Kalyani Nagar to West Pune’s booming IT and lifestyle corridor of Wakad, Hinjewadi,
            Baner, Balewadi High Street, and Aundh—<strong>Chandrarang The Embercrest</strong>{' '}
            sets a rare benchmark. With 3 iconic G+30 towers on 3.21 acres, only 4 corner homes
            per floor, and 3, 4 &amp; 5 BHK sky duplexes up to 3,120 sq.ft., it delivers
            generational luxury in Pune’s highest-appreciating residential corridor.
          </p>

          <div className="market-grid">
            {MARKET_CORRIDORS.map((corridor, idx) => (
              <div
                key={corridor.region}
                className="market-card"
                data-reveal="up"
                data-delay={String((idx % 3) + 1)}
              >
                <h3>{corridor.region}</h3>
                <div className="market-tags">
                  {corridor.highlights.map((tag) => (
                    <span key={tag} className="market-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="market-grid" style={{ marginTop: '1.5rem' }}>
            {LUXURY_INTELLIGENCE.map((item) => (
              <div
                key={item.label}
                className="market-card"
                style={{ background: '#fff7e8', borderColor: 'rgba(234, 88, 12, 0.32)' }}
              >
                <span className="kicker" style={{ fontSize: '0.66rem' }}>
                  Pune Luxury Benchmark
                </span>
                <h3 style={{ marginTop: '0.35rem' }}>{item.label}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted-dark)', lineHeight: 1.7 }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div
            className="market-card"
            style={{
              marginTop: '1.5rem',
              background: '#ffffff',
              borderColor: 'rgba(245, 158, 11, 0.35)',
            }}
          >
            <span className="kicker" style={{ fontSize: '0.68rem' }}>
              Official Price &amp; Carpet Matrix • MahaRERA PR1260002501760
            </span>
            <h3 style={{ marginTop: '0.35rem' }}>
              Chandrarang The Embercrest, Wakad — Residence Configurations &amp; Price Guide
            </h3>
            <div className="serp-table-wrap">
              <table className="serp-table">
                <thead>
                  <tr>
                    <th>Residence Type</th>
                    <th>RERA Carpet Area</th>
                    <th>Privacy &amp; Density</th>
                    <th>Aspect &amp; Orientation</th>
                    <th>Indicative Price</th>
                  </tr>
                </thead>
                <tbody>
                  {RESIDENCE_COMPARISON_MATRIX.map((row) => (
                    <tr key={row.configuration}>
                      <td>
                        <a href={row.href} className="serp-table-link">
                          {row.configuration}
                        </a>
                      </td>
                      <td>{row.carpetArea}</td>
                      <td>{row.density}</td>
                      <td>{row.aspect}</td>
                      <td>
                        <strong>{row.priceGuide}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            className="market-card"
            style={{
              marginTop: '1.5rem',
              background: '#fffdf8',
              borderColor: 'rgba(245, 158, 11, 0.35)',
            }}
          >
            <span className="kicker" style={{ fontSize: '0.68rem' }}>
              West Pune Luxury Micro-Market Comparison
            </span>
            <h3 style={{ marginTop: '0.35rem' }}>
              Central Wakad vs. Baner, Balewadi, Aundh &amp; Hinjewadi Luxury Apartments
            </h3>
            <div className="serp-table-wrap">
              <table className="serp-table">
                <thead>
                  <tr>
                    <th>West Pune Corridor</th>
                    <th>Floor Density</th>
                    <th>3 BHK Carpet</th>
                    <th>4 BHK Carpet</th>
                    <th>Metro &amp; Value Advantage</th>
                  </tr>
                </thead>
                <tbody>
                  {WEST_PUNE_BENCHMARK_MATRIX.map((row) => (
                    <tr key={row.microMarket}>
                      <td>
                        <strong>{row.microMarket}</strong>
                      </td>
                      <td>{row.floorDensity}</td>
                      <td>{row.threeBhkCarpet}</td>
                      <td>{row.fourBhkCarpet}</td>
                      <td>
                        {row.metroAccess} • {row.highlight}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            className="market-card"
            style={{
              marginTop: '1.5rem',
              background: '#ffffff',
              borderColor: 'rgba(245, 158, 11, 0.35)',
            }}
          >
            <span className="kicker" style={{ fontSize: '0.68rem' }}>
              Chandrarang The Embercrest • Dedicated Wakad &amp; West Pune Guides
            </span>
            <h3 style={{ marginTop: '0.35rem' }}>
              Explore Floor Plans, Price Lists, Connectivity &amp; MahaRERA Pillar Pages
            </h3>
            <nav className="market-tags" aria-label="Chandrarang Embercrest Pillar Directory">
              {SERP_PILLAR_LINKS.map((pillar) => (
                <a
                  key={pillar.href}
                  href={pillar.href}
                  className="market-tag market-tag-link"
                >
                  {pillar.label}
                </a>
              ))}
            </nav>
            <div className="market-tags" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(245, 158, 11, 0.2)' }}>
              {EMBERCREST_WAKAD_KEYWORDS.map((kw) => (
                <span key={kw} className="market-tag">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Footer with Official MahaRERA QR */}
      {/* Wakad & West Pune Editorial Blogs & Guides */}
      <section id="insights" className="blogs-section">
        <div className="container">
          <p className="kicker">Wakad &amp; West Pune Editorial Insights</p>
          <h2 className="section-heading">
            In-Depth Guides on Chandrarang The Embercrest.
          </h2>
          <p style={{ color: 'var(--text-muted-dark)', maxWidth: '64ch', fontSize: '0.96rem' }}>
            Explore research-backed guides on floor plans, carpet efficiency, Kaspate Wasti
            connectivity, MahaRERA disclosures, and West Pune luxury investment.
          </p>

          <div className="blogs-grid">
            {BLOG_ARTICLES.map((post, idx) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="blog-card"
                data-reveal="up"
                data-delay={String((idx % 3) + 1)}
              >
                <div className="blog-card-img">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                </div>
              </a>
            ))}
          </div>

          <div id="buyer-artifacts" style={{ marginTop: '3.5rem' }}>
            <p className="kicker">Official RERA, Blueprint &amp; Market Dossiers</p>
            <h3 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
              Verified Buyer Artifacts for Chandrarang The Embercrest.
            </h3>
            <div className="market-grid" style={{ marginTop: '1.5rem' }}>
              {BUYER_ARTIFACTS.map((art) => (
                <a
                  key={art.code}
                  href={art.href}
                  className="market-card"
                  style={{
                    textDecoration: 'none',
                    background: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.65rem',
                  }}
                >
                  <div>
                    <span className="kicker" style={{ fontSize: '0.66rem' }}>
                      {art.code}
                    </span>
                    <h4
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.28rem',
                        color: '#0f172a',
                        marginTop: '0.35rem',
                      }}
                    >
                      {art.title}
                    </h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted-dark)', lineHeight: 1.6, marginTop: '0.4rem' }}>
                      {art.summary}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    {art.cta} <ArrowUpRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-top" style={{ alignItems: 'center' }}>
            <div>
              <a href="#top" className="footer-logo-badge" aria-label="Back to top">
                <img
                  src="/official/logo/logo.svg"
                  alt="The Embercrest by Chandrarang"
                  width={134}
                  height={40}
                  loading="lazy"
                />
              </a>
              <div className="brand-sub" style={{ color: '#fbbf24' }}>{PROJECT_META.developer} • Wakad, Pune</div>
              <p style={{ marginTop: '0.75rem', fontSize: '0.82rem', maxWidth: '48ch' }}>
                {PROJECT_META.location}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <img
                src={PROJECT_META.reraQr}
                alt={`MahaRERA QR Code ${PROJECT_META.rera}`}
                width={74}
                height={74}
                loading="lazy"
                style={{
                  width: '74px',
                  height: '74px',
                  background: '#fff',
                  padding: '4px',
                  borderRadius: '8px',
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#fbbf24',
                    fontWeight: 700,
                  }}
                >
                  MahaRERA Registration
                </div>
                <div
                  style={{
                    fontSize: '1rem',
                    color: '#ffffff',
                    marginTop: '0.2rem',
                    letterSpacing: '0.08em',
                  }}
                >
                  {PROJECT_META.rera}
                </div>
                <div style={{ fontSize: '0.74rem', marginTop: '0.2rem' }}>
                  maharera.maharashtra.gov.in
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Chandrarang Group. Architectural renders, floor plans,
              and pricing are subject to developer terms &amp; MahaRERA disclosures.
            </span>
            <span>Possession: {PROJECT_META.possession}</span>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Galleries, Floor Plans & Location Map */}
      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="modal-close"
            style={{ top: '1.5rem', right: '1.5rem', zIndex: 10 }}
            aria-label="Close lightbox"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>

          {lightbox.items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav prev"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length,
                  });
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox-nav next"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index + 1) % lightbox.items.length,
                  });
                }}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <img
            className="lightbox-img"
            src={lightbox.items[lightbox.index].src}
            alt={lightbox.items[lightbox.index].title}
            onClick={(e) => e.stopPropagation()}
          />
          <div
            style={{
              marginTop: '1.1rem',
              textAlign: 'center',
              color: 'var(--text-light)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-serif" style={{ fontSize: '1.5rem' }}>
              {lightbox.items[lightbox.index].title}
            </div>
            {lightbox.items[lightbox.index].subtitle && (
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted-light)', marginTop: '0.25rem' }}>
                {lightbox.items[lightbox.index].subtitle}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Private Dossier / Viewing Modal */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close dialog"
              onClick={() => setModalOpen(false)}
            >
              <X size={18} />
            </button>

            <span className="kicker">Private Concierge</span>
            <h3
              id="modal-title"
              className="font-serif"
              style={{ fontSize: '2.2rem', fontWeight: 700, margin: '0.5rem 0 0.75rem' }}
            >
              Request the Embercrest Dossier
            </h3>
            <p
              style={{
                color: 'var(--text-muted-light)',
                fontSize: '0.92rem',
                marginBottom: '1.8rem',
              }}
            >
              Receive curated floorplans, carpet-area breakdowns, and cost sheet details for{' '}
              <strong>{selectedConfig}</strong>.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: '2rem',
                  border: '1px solid rgba(201, 158, 90, 0.35)',
                  background: 'rgba(255,255,255,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                }}
              >
                <CheckCircle2 size={32} color="#dfc088" />
                <div className="font-serif" style={{ fontSize: '1.65rem' }}>
                  Dossier Request Confirmed
                </div>
                <p style={{ color: 'var(--text-muted-light)', fontSize: '0.9rem' }}>
                  Our private advisor will reach out to <strong>{formData.phone}</strong> with the{' '}
                  {selectedConfig} architectural dossier.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ background: '#16a34a', justifyContent: 'center' }}
                >
                  <MessageCircle size={16} /> Instant WhatsApp Dossier
                </a>
                <a
                  href={mailtoUrl}
                  className="btn-outline-dark"
                  style={{ justifyContent: 'center' }}
                >
                  <Mail size={16} /> Email propsmartrealty@gmail.com
                </a>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleInquirySubmit}>
                {formError && (
                  <div
                    className="form-field full"
                    style={{
                      padding: '0.75rem 1rem',
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      color: '#b91c1c',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                    }}
                  >
                    {formError}
                  </div>
                )}
                <div className="form-field full">
                  <label htmlFor="modal-name">Full Name</label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-phone">Phone Number</label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-email">Email</label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-field full" style={{ marginTop: '0.5rem' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={submitting}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {submitting ? 'Sending Dossier...' : 'Send Architectural Dossier'}{' '}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {/* Floating Quick-Action Dock */}
      <div className="floating-dock" aria-label="Quick actions">
        {scrolled && (
          <a href="#top" className="dock-btn top-btn" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        )}
        <a
          href="tel:+917744009295"
          className="dock-btn"
          style={{ background: '#0f172a' }}
          aria-label="Call +91 77440 09295"
        >
          <Phone size={16} /> 77440 09295
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn whatsapp"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
        <button
          type="button"
          className="dock-btn primary"
          onClick={() => openModalWithConfig('Private Lounge Walkthrough')}
        >
          <Calendar size={16} /> Book Visit
        </button>
      </div>
    </div>
  );
}
