import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  X,
  Calendar,
  Download,
  Compass,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Phone,
  FileText,
  ArrowDown,
  BookOpen,
  Layers,
  Play,
  ExternalLink,
} from 'lucide-react';
import {
  ASSETS,
  HERO_METRICS,
  CONFIGURATIONS,
  CONNECTIVITY,
  RERA_RECORDS,
  FAQS,
  PUNE_CORRIDORS,
  TOPICAL_CLUSTER_LINKS,
} from './data/projectData';
import { ARTICLES, RESEARCH_ARTIFACTS } from './data/articlesData';
import { GOOGLE_CONTENT_PLAN } from './data/contentPlan';
import { GOOGLE_CONTENT_STRATEGY } from './data/contentStrategy';
import { VLOGS, PUNE_DIRECTORY_ENTRIES } from './data/vlogsData';
import {
  DEVELOPER_METRICS,
  KOLTE_PATIL_PORTFOLIO,
  ECOSYSTEM_PILLARS,
  WEST_PUNE_MICRO_MARKETS,
} from './data/ecosystemData';
import { Reveal, AnimatedCounter, useScrollProgress } from './hooks/useMotion';

const WHATSAPP_URL =
  'https://wa.me/917744009295?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20Little%20Earth%20by%20Kolte-Patil%2C%20Kiwale.';

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const toWebp = (src) => (src ? src.replace(/\.(jpe?g|png)$/i, '.webp') : src);

const SECTIONS = [
  { id: 'top', path: '/', label: 'Home', title: 'Kolte Patil Little Earth, Kiwale | Little Earth by Kolte Patil, Kiwale, PCMC — 2, 2.5 & 3 BHK Flats' },
  { id: 'overview', path: '/overview', label: 'Overview', title: 'Project Overview | Kolte Patil Little Earth, Kiwale, PCMC' },
  { id: 'amenities', path: '/amenities', label: 'Amenities', title: '21+ Lifestyle Amenities | Kolte Patil Little Earth, Kiwale, PCMC' },
  { id: 'gallery', path: '/gallery', label: 'Gallery', title: 'Project Gallery & Sample Flats | Little Earth by Kolte Patil, Kiwale' },
  { id: 'plans', path: '/floor-plans', label: 'Plans', title: 'Masterplan & 24 Floor Plans (2, 2.5 & 3 BHK) | Little Earth Kiwale' },
  { id: 'connectivity', path: '/location', label: 'Location', title: 'Location & Connectivity | Kolte Patil Little Earth, Kiwale, PCMC' },
  { id: 'articles', path: '/articles', label: 'Guides', title: 'Articles, Guides & Research Artifacts | Kolte Patil Little Earth, Kiwale' },
  { id: 'faqs', path: '/maharera-faqs', label: 'FAQs', title: 'MahaRERA Registration & FAQs | Little Earth by Kolte Patil, Kiwale' },
];

export default function App() {
  const scrollProgress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [planFilter, setPlanFilter] = useState('All');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [selectedConfigId, setSelectedConfigId] = useState('2bhk');
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);
  const [copiedRera, setCopiedRera] = useState(null);
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [faqCategory, setFaqCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [activeArticle, setActiveArticle] = useState(null);

  const [lightbox, setLightbox] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('visit');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    config: '2 BHK',
    date: '',
    time: '11:00',
    consent: true,
  });

  // Clean History API navigation (zero # in URLs)
  const navigateTo = (e, path, sectionId, opts = {}) => {
    if (e) e.preventDefault();
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    if (opts.configId) setSelectedConfigId(opts.configId);
    if (opts.planFilter) setPlanFilter(opts.planFilter);
    const sec = SECTIONS.find((s) => s.path === path) || SECTIONS.find((s) => s.id === sectionId);
    if (sec) document.title = opts.title || sec.title;
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  // Initial route & browser back/forward sync across all topical cluster & article routes
  useEffect(() => {
    const syncRoute = () => {
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
      if (cleanPath.startsWith('/articles/')) {
        const slug = cleanPath.replace('/articles/', '');
        const foundArticle = ARTICLES.find((a) => a.slug === slug);
        if (foundArticle) {
          setActiveArticle(foundArticle);
          document.title = `${foundArticle.title} | Kolte Patil Little Earth Kiwale`;
          setActiveSection('articles');
          setTimeout(() => {
            document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
          return;
        }
      }

      const clusterMatch = TOPICAL_CLUSTER_LINKS.find((l) => l.path === cleanPath);
      const secMatch = SECTIONS.find((s) => s.path === cleanPath);
      const isStrategyRoute = cleanPath === '/google-content-strategy' || cleanPath === '/content-plan';
      const targetId = isStrategyRoute ? 'google-content-strategy' : clusterMatch?.sectionId || secMatch?.id || 'top';

      if (clusterMatch?.configId) setSelectedConfigId(clusterMatch.configId);
      if (clusterMatch?.planFilter) setPlanFilter(clusterMatch.planFilter);
      if (secMatch) document.title = secMatch.title;
      setActiveSection(targetId);

      if (targetId !== 'top') {
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    };
    syncRoute();
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  // Scroll & Active Section tracking
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 45);
      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard navigation for Lightbox & Modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        setModalOpen(false);
      } else if (lightbox && e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      } else if (lightbox && e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const activeConfig = useMemo(
    () => CONFIGURATIONS.find((c) => c.id === selectedConfigId) || CONFIGURATIONS[0],
    [selectedConfigId]
  );

  const estimatedEmi = useMemo(() => {
    const principal = activeConfig.basePriceLakhs * 100000 * (1 - downPaymentPct / 100);
    const monthlyRate = 8.5 / 12 / 100;
    const months = tenureYears * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (principal * monthlyRate * factor) / (factor - 1);
    return Math.round(emi).toLocaleString('en-IN');
  }, [activeConfig, downPaymentPct, tenureYears]);

  const filteredFloorPlans = useMemo(() => {
    if (planFilter === 'All') return ASSETS.floorplans;
    const key = planFilter.toLowerCase();
    return ASSETS.floorplans.filter((fp) => fp.title.toLowerCase().includes(key));
  }, [planFilter]);

  const filteredFaqs = useMemo(() => {
    if (faqCategory === 'All') return FAQS;
    return FAQS.filter((f) => f.category === faqCategory);
  }, [faqCategory]);

  const filteredPortfolio = useMemo(() => {
    if (portfolioFilter === 'All') return KOLTE_PATIL_PORTFOLIO;
    return KOLTE_PATIL_PORTFOLIO.filter((p) => p.segment === portfolioFilter);
  }, [portfolioFilter]);

  const openArticle = (e, article) => {
    if (e) e.preventDefault();
    const path = `/articles/${article.slug}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    document.title = `${article.title} | Kolte Patil Little Earth Kiwale`;
    setActiveArticle(article);
  };

  const closeArticle = () => {
    setActiveArticle(null);
    if (window.location.pathname.startsWith('/articles/')) {
      window.history.pushState(null, '', '/articles');
    }
  };

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return ASSETS.gallery;
    return ASSETS.gallery.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  const elevationPhoto = useMemo(
    () =>
      ASSETS.gallery.find((g) => g.title.toLowerCase().includes('elevation')) ||
      ASSETS.gallery[0],
    []
  );

  const handleCopyRera = (rera) => {
    navigator.clipboard?.writeText(rera);
    setCopiedRera(rera);
    setTimeout(() => setCopiedRera(null), 1800);
  };

  const openModal = (mode) => {
    setModalMode(mode);
    setSubmitted(false);
    setSubmitError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!cleanName || phoneDigits.length < 8) {
      setSubmitError('Please enter your name and a valid mobile number (at least 8 digits).');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const payload = {
      _subject: `New Little Earth Kiwale ${modalMode === 'brochure' ? 'Brochure Request' : 'Site Visit Enquiry'} - ${cleanName}`,
      _template: 'table',
      _captcha: 'false',
      Name: cleanName,
      Phone: formData.phone.trim(),
      Email: formData.email.trim() || 'Not provided',
      Configuration: formData.config,
      EnquiryType: modalMode === 'brochure' ? 'Brochure Download' : 'Site Visit / Virtual Presentation',
      PreferredDate: formData.date || 'Flexible',
      PreferredTime: formData.time || '11:00',
      SourceURL: window.location.href,
    };

    const formSubmitTarget = import.meta.env.VITE_FORMSUBMIT_ENDPOINT;
    const primaryUrl = formSubmitTarget
      ? `https://formsubmit.co/ajax/${encodeURIComponent(formSubmitTarget)}`
      : '/api/enquire';

    const postJson = async (url) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: ctrl.signal,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false || data.success === 'false') {
          throw new Error(data.message || 'Submission failed');
        }
        return true;
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      await postJson(primaryUrl);
      setSubmitted(true);
    } catch (primaryErr) {
      if (primaryUrl !== '/api/enquire') {
        try {
          await postJson('/api/enquire');
          setSubmitted(true);
          return;
        } catch {
          // Fall through to friendly user message
        }
      }
      setSubmitError(
        primaryErr?.name === 'AbortError'
          ? 'Request timed out. Please tap WhatsApp or Call Now to connect immediately.'
          : 'Could not submit right now. Please tap WhatsApp or Call Now to connect immediately.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openLightbox = (items, index) => {
    setLightbox({ items, index });
  };

  const stepLightbox = (dir) => {
    if (!lightbox) return;
    const total = lightbox.items.length;
    setLightbox({
      ...lightbox,
      index: (lightbox.index + dir + total) % total,
    });
  };

  const getProximityWidth = (timeStr) => {
    const mins = parseInt(timeStr, 10) || 10;
    // Closer = fuller bar
    return `${Math.max(22, 100 - mins * 3.4)}%`;
  };

  return (
    <div>
      {/* Top Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Right-Edge Section Dot Navigator */}
      <aside className="section-dots" aria-label="Section navigation">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={s.path}
            onClick={(e) => navigateTo(e, s.path, s.id)}
            className={`section-dot ${activeSection === s.id ? 'active' : ''}`}
            title={s.label}
            aria-label={`Jump to ${s.label}`}
          />
        ))}
      </aside>

      {/* Navigation with Original Logos & Uppercase Pill Menu */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="/"
            onClick={(e) => navigateTo(e, '/', 'top')}
            className="brand-logos"
            aria-label="Little Earth by Kolte-Patil"
          >
            <div className="logo-pill">
              <picture>
                <source type="image/webp" srcSet={toWebp(ASSETS.logos.koltePatil)} />
                <img src={ASSETS.logos.koltePatil} alt="Kolte-Patil Developers Pune Logo — Little Earth, Kiwale, PCMC" width="30" height="30" decoding="async" />
              </picture>
            </div>
            <picture>
              <source type="image/webp" srcSet={toWebp(ASSETS.logos.littleEarth)} />
              <img
                src={ASSETS.logos.littleEarth}
                alt="Little Earth by Kolte-Patil, Kiwale, PCMC Official Township Logo"
                className="le-logo-img"
                width="63"
                height="36"
                decoding="async"
              />
            </picture>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {SECTIONS.slice(1).map((s) => (
              <a
                key={s.id}
                href={s.path}
                onClick={(e) => navigateTo(e, s.path, s.id)}
                className={`nav-link ${activeSection === s.id ? 'active' : ''}`}
              >
                {s.label.toUpperCase()}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              style={{
                padding: '0.72rem 1.15rem',
                fontSize: '0.74rem',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
              }}
              aria-label="WhatsApp Enquiry"
            >
              <WhatsAppIcon size={15} /> WHATSAPP
            </a>
            <button
              className="btn-primary"
              style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.76rem' }}
              onClick={() => openModal('visit')}
            >
              ENQUIRE NOW <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Landmark */}
      <main>
      {/* Hero Section with Ken Burns Motion & Animated Counters */}
      <section id="top" className="hero">
        <picture>
          <source media="(max-width: 767px)" type="image/webp" srcSet={toWebp(ASSETS.hero.mobile)} />
          <source media="(max-width: 767px)" srcSet={ASSETS.hero.mobile} />
          <source type="image/webp" srcSet={toWebp(ASSETS.hero.desktop)} />
          <img
            src={ASSETS.hero.desktop}
            alt="Kolte Patil Little Earth, Kiwale, PCMC — 25-Acre Integrated Residential Township"
            className="hero-bg-img"
            width="1440"
            height="810"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero-gradient-overlay" />

        <div className="container">
          <div className="hero-content">
            <div className="hero-anim-1">
              <span className="live-badge">
                <span className="live-dot" />
                800+ Families Residing • Kiwale–Mamurdi Road, PCMC, Pune
              </span>
            </div>

            <h1 className="hero-title hero-anim-2">
              Kolte Patil Little Earth, Kiwale — <em>Create Your Own Small World</em>
            </h1>

            <p className="hero-subtitle hero-anim-3">
              Little Earth by Kolte-Patil, Kiwale, Pimpri-Chinchwad (PCMC), Pune: 2 BHK, 2.5 BHK
              &amp; 3 BHK flats in a 25-acre integrated township just 1 minute from the
              Mumbai–Pune Expressway.
            </p>

            <div className="hero-actions hero-anim-4">
              <a
                href="/floor-plans"
                onClick={(e) => navigateTo(e, '/floor-plans', 'plans')}
                className="btn-primary"
              >
                Explore Master &amp; Floor Plans <ArrowRight size={16} />
              </a>
              <button className="btn-outline-light" onClick={() => openModal('brochure')}>
                <Download size={16} /> Download Brochure
              </button>
              <a
                href="https://www.koltepatil.com/assets/uploads/sixmonthly.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-outline-light"
              >
                <FileText size={16} /> Compliance Report
              </a>
            </div>

            <a
              href="/overview"
              onClick={(e) => navigateTo(e, '/overview', 'overview')}
              className="scroll-cue"
              style={{ textDecoration: 'none' }}
            >
              <ArrowDown size={14} /> Scroll to explore township
            </a>
          </div>

          <div className="metrics-strip hero-anim-4">
            <div className="metric-cell">
              <div className="metric-value">
                <AnimatedCounter target={800} suffix="+" />
              </div>
              <div className="metric-label">Happy Families Residing</div>
            </div>
            <div className="metric-cell">
              <div className="metric-value">
                <AnimatedCounter target={25} suffix=" Acres" />
              </div>
              <div className="metric-label">Integrated Township</div>
            </div>
            <div className="metric-cell">
              <div className="metric-value">2, 2.5 &amp; 3 BHK</div>
              <div className="metric-label">Smart Residences</div>
            </div>
            <div className="metric-cell">
              <div className="metric-value">
                <AnimatedCounter target={21} suffix="+" />
              </div>
              <div className="metric-label">Curated Lifestyle Amenities</div>
            </div>
            <div className="metric-cell">
              <div className="metric-value">
                <AnimatedCounter target={1} suffix=" Min" />
              </div>
              <div className="metric-label">Mumbai–Pune Expressway</div>
            </div>
          </div>

          <div
            id="google-content-strategy"
            style={{
              marginTop: '1.75rem',
              background: '#142820',
              color: '#FAF7F2',
              borderRadius: '20px',
              padding: '1.75rem',
            }}
          >
            <div style={{ marginBottom: '1.25rem' }}>
              <span className="eyebrow" style={{ color: '#DFAF7E' }}>Topical Authority &amp; Funnel Architecture</span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#FFFFFF', marginTop: '0.35rem' }}>
                {GOOGLE_CONTENT_STRATEGY.strategyName}
              </h3>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '0.9rem',
              }}
            >
              {GOOGLE_CONTENT_STRATEGY.pillars.map((pillar) => {
                const hubPath = pillar.hubUrl.replace('https://littleearthbykoltepatil.com', '') || '/';
                return (
                  <a
                    key={pillar.pillar}
                    href={hubPath}
                    onClick={(e) => navigateTo(e, hubPath, 'articles')}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(223,175,126,0.28)',
                      borderRadius: '14px',
                      padding: '1rem',
                      textDecoration: 'none',
                      color: '#FAF7F2',
                      display: 'grid',
                      gap: '0.35rem',
                    }}
                  >
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#DFAF7E', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {pillar.funnelStage} • {pillar.spokes.length} Spokes
                    </span>
                    <strong style={{ fontSize: '0.96rem', color: '#FFFFFF' }}>{pillar.pillar}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(250,247,242,0.78)' }}>
                      {pillar.primaryKeywords.join(' · ')}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Amenity Marquee Strip */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...ASSETS.amenities, ...ASSETS.amenities].map((item, i) => (
            <span key={`${item.label}-${i}`} className="marquee-item">
              <span className="marquee-dot" />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Project Overview */}
      <section id="overview" className="section">
        <div className="container overview-grid">
          <Reveal variant="left">
            <div className="photo-frame">
              <picture>
                <source type="image/webp" srcSet={toWebp(elevationPhoto.src)} />
                <img
                  src={elevationPhoto.src}
                  alt={`Kolte Patil Little Earth, Kiwale, PCMC — ${elevationPhoto.title}: ${elevationPhoto.caption}`}
                  width="640"
                  height="440"
                  decoding="async"
                />
              </picture>
              <div className="visual-caption">
                <span style={{ textTransform: 'capitalize' }}>{elevationPhoto.title}</span>
                <span style={{ color: '#DFAF7E', fontWeight: 600 }}>800+ Families</span>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <span className="eyebrow">Project Overview • Kiwale-Mamurdi Road</span>
            <h2 className="section-heading">
              Ultimate Luxurious Living &amp; Lifelong Memories
            </h2>
            <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
              No wonder 800+ families have already chosen this one-of-its-kind residential
              project near the Mumbai–Pune Expressway as their home. And now for the upcoming
              phases, life is going to be even more exciting.
            </p>
            <p style={{ color: '#4E5652', fontSize: '0.96rem', marginBottom: '1.75rem' }}>
              Designed around sustainable living principles, Little Earth blends expansive green
              open spaces, a lush green-way boulevard, rainwater harvesting, and solar energy
              with modern 2, 2.5 &amp; 3 BHK residences.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button className="btn-forest" onClick={() => openModal('visit')}>
                Request Virtual Presentation <ArrowRight size={15} />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon size={16} /> WhatsApp Enquiry
              </a>
              <a
                href="tel:7744009295"
                className="tab-btn"
                aria-label="Call Sales Desk"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
              >
                <Phone size={15} /> Call Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 21 Official Amenities with Staggered Animations */}
      <section id="amenities" className="section section-forest">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">Project Amenities</span>
            <h2 className="section-heading">21+ Curated Lifestyle &amp; Wellness Spaces</h2>
            <p className="section-lead">
              From a 27×9 mt swimming pool + kid’s pool, glasshouse café, spa, and amphitheatre
              to two tennis courts, cricket practice area, and central park—every generation
              has its own sanctuary.
            </p>
          </Reveal>

          <div className="amenities-icon-grid">
            {ASSETS.amenities.map((item, idx) => (
              <Reveal key={item.label} variant="scale" delay={(idx % 7) * 55}>
                <div className="amenity-icon-card">
                  <div className="amenity-icon-wrap">
                    <picture>
                      <source type="image/webp" srcSet={toWebp(item.icon)} />
                      <img
                        src={item.icon}
                        alt={`${item.label} amenity at Kolte Patil Little Earth, Kiwale, PCMC`}
                        width="44"
                        height="44"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <span className="amenity-icon-label">{item.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project Gallery (21 Real Photos) */}
      <section id="gallery" className="section">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">Project Gallery</span>
            <h2 className="section-heading">Inside &amp; Around Little Earth</h2>
            <p className="section-lead">
              Explore real photographs of our completed interiors, green-way boulevard,
              glasshouse café, swimming pool deck, bonfire area, and amphitheatre.
            </p>
          </Reveal>

          <div className="tabs-bar">
            {['All', 'Interior', 'Exterior'].map((cat) => (
              <button
                key={cat}
                className={`tab-btn ${galleryFilter === cat ? 'active' : ''}`}
                onClick={() => setGalleryFilter(cat)}
              >
                {cat}{' '}
                {cat === 'All'
                  ? `(${ASSETS.gallery.length})`
                  : `(${ASSETS.gallery.filter((g) => g.category === cat).length})`}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredGallery.map((g, idx) => (
              <Reveal key={g.id} variant="up" delay={(idx % 4) * 70}>
                <div
                  className="gallery-card"
                  onClick={() => openLightbox(filteredGallery, idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openLightbox(filteredGallery, idx)}
                >
                  <picture>
                    <source type="image/webp" srcSet={toWebp(g.src)} />
                    <img
                      src={g.src}
                      alt={`Kolte Patil Little Earth, Kiwale ${g.category} (${g.title}) — ${g.caption}`}
                      width="400"
                      height="300"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <div className="gallery-overlay">
                    <div>
                      <div className="gallery-cat">{g.category}</div>
                      <div className="gallery-title">{g.title}</div>
                    </div>
                    <ZoomIn size={18} color="#DFAF7E" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Master Plan, Floor Plans & EMI Calculator */}
      <section id="plans" className="section section-alt">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">Master Layout &amp; Unit Plans</span>
            <h2 className="section-heading">Masterplan &amp; 24 Architectural Floor Plans</h2>
            <p className="section-lead">
              Click the Masterplan or any unit plan below to inspect it in full-screen high
              resolution.
            </p>
          </Reveal>

          {ASSETS.masterplan && (
            <Reveal variant="scale" delay={80}>
              <div className="masterplan-card" style={{ marginTop: '2rem' }}>
                <picture>
                  <source type="image/webp" srcSet={toWebp(ASSETS.masterplan.src)} />
                  <img
                    src={ASSETS.masterplan.src}
                    alt={`Kolte Patil Little Earth, Kiwale, PCMC Masterplan Layout — ${ASSETS.masterplan.caption}`}
                    className="masterplan-img"
                    width="800"
                    height="533"
                    loading="lazy"
                    decoding="async"
                    onClick={() => openLightbox([ASSETS.masterplan], 0)}
                  />
                </picture>
                <div>
                  <span className="eyebrow">Township Master Layout</span>
                  <h3 className="font-serif" style={{ fontSize: '2rem', color: '#142820', margin: '0.5rem 0' }}>
                    Little Earth Masterplan
                  </h3>
                  <p style={{ color: '#4E5652', fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                    {ASSETS.masterplan.caption} Explore tower placements, central park, sports
                    courts, swimming pool deck, and the internal boulevard.
                  </p>
                  <button
                    className="btn-forest"
                    onClick={() => openLightbox([ASSETS.masterplan], 0)}
                  >
                    <ZoomIn size={16} /> View Full Masterplan
                  </button>
                </div>
              </div>
            </Reveal>
          )}

          <div className="tabs-bar">
            {['All', '2 BHK', '2.5 BHK', '3 BHK', 'Tower D1', 'Tower D2'].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${planFilter === tab ? 'active' : ''}`}
                onClick={() => setPlanFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="floorplans-grid">
            {filteredFloorPlans.map((fp, idx) => (
              <Reveal key={fp.id} variant="up" delay={(idx % 4) * 60}>
                <div
                  className="floorplan-card"
                  onClick={() => openLightbox(filteredFloorPlans, idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openLightbox(filteredFloorPlans, idx)}
                >
                  <picture>
                    <source type="image/webp" srcSet={toWebp(fp.src)} />
                    <img
                      src={fp.src}
                      alt={`Kolte Patil Little Earth, Kiwale ${fp.title} Floor Plan — ${fp.caption}`}
                      width="400"
                      height="300"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <div className="floorplan-card-body">
                    <span className="floorplan-title">{fp.title}</span>
                    <ZoomIn size={16} color="#C28E5C" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={100}>
            <div className="emi-box">
              <div className="emi-header">
                <div>
                  <span className="eyebrow">Home Loan &amp; EMI Estimator</span>
                  <div className="emi-amount">
                    ₹{estimatedEmi} <span style={{ fontSize: '1rem', fontWeight: 400 }}>/ month</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#4E5652' }}>
                    Indicative @ 8.5% p.a. • {activeConfig.name} ({activeConfig.carpetRange} •{' '}
                    {activeConfig.priceRange})
                  </p>
                </div>
                <div className="tabs-bar" style={{ margin: 0 }}>
                  {CONFIGURATIONS.map((cfg) => (
                    <button
                      key={cfg.id}
                      className={`tab-btn ${selectedConfigId === cfg.id ? 'active' : ''}`}
                      onClick={() => setSelectedConfigId(cfg.id)}
                    >
                      {cfg.name}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <label htmlFor="emi-down-payment">Down Payment</label>
                    <strong>{downPaymentPct}%</strong>
                  </div>
                  <input
                    id="emi-down-payment"
                    type="range"
                    min="10"
                    max="50"
                    step="5"
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="range-slider"
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <label htmlFor="emi-tenure">Loan Tenure</label>
                    <strong>{tenureYears} Years</strong>
                  </div>
                  <input
                    id="emi-tenure"
                    type="range"
                    min="10"
                    max="30"
                    step="5"
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="range-slider"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Project Location & Landmarks */}
      <section id="connectivity" className="section">
        <div className="container">
          <Reveal variant="up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div>
                <span className="eyebrow">Project Location</span>
                <h2 className="section-heading">Kiwale–Mamurdi Road, Pune</h2>
                <p className="section-lead">
                  Sr. No. 19, Kiwale–Mamurdi Road, Kiwale, near MCA International Cricket Stadium,
                  Pune, Maharashtra 412101.
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Kolte+Patil+Little+Earth+Kiwale+Pune+412101"
                target="_blank"
                rel="noreferrer"
                className="btn-forest"
              >
                <Compass size={16} /> View on Google Maps
              </a>
            </div>
          </Reveal>

          <div className="connectivity-grid">
            {CONNECTIVITY.map((c, idx) => (
              <Reveal key={c.place} variant="up" delay={idx * 70}>
                <div className="conn-card">
                  <div className="conn-time">{c.time}</div>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#C28E5C', fontWeight: 700 }}>
                      {c.type}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#142820', margin: '0.15rem 0 0.25rem' }}>
                      {c.place}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#4E5652' }}>{c.detail}</p>
                    <div className="conn-bar-track">
                      <div
                        className="conn-bar-fill"
                        style={{ width: getProximityWidth(c.time) }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={120}>
            <div
              style={{
                marginTop: '2.5rem',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid rgba(20,40,32,0.12)',
                boxShadow: '0 16px 40px rgba(20,40,32,0.08)',
              }}
            >
              <iframe
                title="Kolte Patil Little Earth, Kiwale, PCMC on Google Maps"
                src="https://www.google.com/maps?q=Kolte+Patil+Little+Earth+Kiwale+Pune+412101&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="360"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* West Pune & PCMC Real Estate Corridor Authority */}
      <section id="pune-market" className="section section-alt">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">West Pune &amp; PCMC Real Estate Advantage</span>
            <h2 className="section-heading">
              Why Kiwale–Mamurdi Leads Pune’s Western Growth Corridor
            </h2>
            <p className="section-lead">
              Positioned at the nexus of PCMC, the Mumbai–Pune Expressway, and Hinjewadi IT
              Park, Kolte Patil Little Earth connects you to Pune’s strongest residential,
              educational, and employment micro-markets.
            </p>
          </Reveal>

          <div className="connectivity-grid">
            {PUNE_CORRIDORS.map((item, idx) => (
              <Reveal key={item.corridor} variant="up" delay={idx * 70}>
                <div className="conn-card" style={{ flexDirection: 'column', gap: '0.55rem' }}>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: '#C28E5C',
                      fontWeight: 700,
                    }}
                  >
                    {item.highlight}
                  </span>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 600, color: '#142820' }}>
                    {item.corridor}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#4E5652' }}>{item.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="connectivity-grid" style={{ marginTop: '1.75rem' }}>
            {WEST_PUNE_MICRO_MARKETS.map((mm, idx) => (
              <Reveal key={mm.name} variant="up" delay={idx * 55}>
                <a
                  href={mm.path}
                  onClick={(e) =>
                    navigateTo(e, mm.path, 'pune-market', {
                      title: `Flats in ${mm.name} | Kolte Patil Little Earth, Kiwale, PCMC`,
                    })
                  }
                  className="conn-card"
                  style={{
                    flexDirection: 'column',
                    gap: '0.45rem',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <strong style={{ fontSize: '1.05rem', color: '#142820' }}>{mm.name}</strong>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: '#C28E5C',
                        background: '#F2EDE3',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '999px',
                      }}
                    >
                      {mm.driveTime}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#4E5652' }}>
                    <strong>Key Drivers:</strong> {mm.drivers}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: '#1F3A2E' }}>{mm.advantage}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research Artifacts & Editorial Guides Hub */}
      <section id="articles" className="section">
        <div className="container">
          <Reveal variant="up">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Layers size={20} color="#C28E5C" />
              <span className="eyebrow">Research Artifacts &amp; Editorial Guides</span>
            </div>
            <h2 className="section-heading">
              In-Depth Guides &amp; Verified Artifacts for Little Earth Kiwale
            </h2>
            <p className="section-lead">
              Explore structured township fact sheets, building-wise MahaRERA verification matrices,
              and comprehensive buyer guides for Kolte Patil Little Earth, Kiwale, PCMC.
            </p>
          </Reveal>

          {/* 3 Structured Knowledge Artifacts */}
          <div className="connectivity-grid" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
            {RESEARCH_ARTIFACTS.map((art, idx) => (
              <Reveal key={art.id} variant="up" delay={idx * 70}>
                <div
                  className="conn-card"
                  style={{ flexDirection: 'column', gap: '0.75rem', background: '#F9F7F2' }}
                >
                  <span
                    style={{
                      fontSize: '0.68rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: '#C28E5C',
                      fontWeight: 700,
                    }}
                  >
                    {art.tag}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#142820' }}>
                    {art.title}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: '#4E5652' }}>{art.summary}</p>
                  <div
                    style={{
                      width: '100%',
                      borderTop: '1px solid rgba(20,40,32,0.1)',
                      paddingTop: '0.75rem',
                      display: 'grid',
                      gap: '0.45rem',
                      fontSize: '0.78rem',
                    }}
                  >
                    {art.metrics.map((m) => (
                      <div
                        key={m.k}
                        style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}
                      >
                        <span style={{ color: '#4E5652' }}>{m.k}</span>
                        <strong style={{ color: '#142820', textAlign: 'right' }}>{m.v}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 6 Editorial Blog Articles */}
          <div className="connectivity-grid">
            {ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} variant="up" delay={(idx % 3) * 70}>
                <article
                  className="conn-card"
                  style={{ flexDirection: 'column', gap: '0.65rem', height: '100%' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#C28E5C',
                      fontWeight: 700,
                    }}
                  >
                    <span>{article.category}</span>
                    <span style={{ color: '#4E5652' }}>{article.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 600, color: '#142820', lineHeight: 1.35 }}>
                    {article.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#4E5652', flex: 1 }}>
                    {article.excerpt}
                  </p>
                  <a
                    href={`/articles/${article.slug}`}
                    onClick={(e) => openArticle(e, article)}
                    className="btn-forest"
                    style={{ padding: '0.6rem 1.15rem', fontSize: '0.78rem', alignSelf: 'flex-start' }}
                  >
                    <BookOpen size={14} /> Read Full Guide
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          {/* Programmatic Buyer Research & Content Cluster Map */}
          <div
            style={{
              marginTop: '3rem',
              background: '#F9F7F2',
              border: '1px solid rgba(20,40,32,0.1)',
              borderRadius: '20px',
              padding: '1.75rem',
            }}
          >
            <div style={{ marginBottom: '1.25rem' }}>
              <span className="eyebrow">Programmatic Topic Cluster</span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#142820', marginTop: '0.35rem' }}>
                Complete Buyer Research Directory — Kolte Patil Little Earth, Kiwale
              </h3>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '0.85rem',
              }}
            >
              {GOOGLE_CONTENT_PLAN.map((item) => (
                <a
                  key={item.cluster}
                  href={item.path}
                  onClick={(e) =>
                    navigateTo(e, item.path, item.sectionId, {
                      title: `${item.cluster} | Kolte Patil Little Earth, Kiwale`,
                    })
                  }
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid rgba(20,40,32,0.09)',
                    borderRadius: '12px',
                    padding: '0.9rem 1rem',
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'grid',
                    gap: '0.25rem',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#C28E5C', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {item.intent}
                  </span>
                  <strong style={{ fontSize: '0.92rem', color: '#142820' }}>{item.cluster}</strong>
                  <span style={{ fontSize: '0.78rem', color: '#4E5652' }}>{item.summary}</span>
                </a>
              ))}
            </div>
          </div>

          <div
            id="google-content-strategy"
            style={{
              marginTop: '1.75rem',
              background: '#142820',
              color: '#FAF7F2',
              borderRadius: '20px',
              padding: '1.75rem',
            }}
          >
            <div style={{ marginBottom: '1.25rem' }}>
              <span className="eyebrow" style={{ color: '#DFAF7E' }}>Topical Authority &amp; Funnel Architecture</span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#FFFFFF', marginTop: '0.35rem' }}>
                {GOOGLE_CONTENT_STRATEGY.strategyName}
              </h3>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '0.9rem',
              }}
            >
              {GOOGLE_CONTENT_STRATEGY.pillars.map((pillar) => {
                const hubPath = pillar.hubUrl.replace('https://littleearthbykoltepatil.com', '') || '/';
                return (
                  <a
                    key={pillar.pillar}
                    href={hubPath}
                    onClick={(e) => navigateTo(e, hubPath, 'articles')}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(223,175,126,0.28)',
                      borderRadius: '14px',
                      padding: '1rem',
                      textDecoration: 'none',
                      color: '#FAF7F2',
                      display: 'grid',
                      gap: '0.35rem',
                    }}
                  >
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#DFAF7E', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {pillar.funnelStage} • {pillar.spokes.length} Spokes
                    </span>
                    <strong style={{ fontSize: '0.96rem', color: '#FFFFFF' }}>{pillar.pillar}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(250,247,242,0.78)' }}>
                      {pillar.primaryKeywords.join(' · ')}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Video Walkthroughs & Vlogs Hub */}
      <section id="vlogs" className="section section-alt">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">Video Walkthroughs &amp; Vlogs</span>
            <h2 className="section-heading">
              Virtual Tours &amp; Vlogs — Little Earth, Kiwale, Pimpri-Chinchwad
            </h2>
            <p className="section-lead">
              Explore sample flat interiors, 25-acre township aerials, 21+ lifestyle amenities, and
              Mumbai–Pune Expressway connectivity walkthroughs.
            </p>
          </Reveal>

          <div className="gallery-grid" style={{ marginTop: '2rem' }}>
            {VLOGS.map((vlog, idx) => (
              <Reveal key={vlog.id} variant="up" delay={idx * 65}>
                <div
                  className="conn-card"
                  style={{ flexDirection: 'column', gap: '0.75rem', padding: 0, overflow: 'hidden' }}
                >
                  <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                    <img
                      src={vlog.thumbnail}
                      alt={`${vlog.title} — Kolte Patil Little Earth, Kiwale, PCMC`}
                      width="480"
                      height="270"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '0.65rem',
                        left: '0.65rem',
                        background: 'rgba(20,40,32,0.88)',
                        color: '#DFAF7E',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      <Play size={12} fill="#DFAF7E" /> {vlog.category}
                    </span>
                  </div>
                  <div style={{ padding: '0 1.25rem 1.25rem', display: 'grid', gap: '0.45rem' }}>
                    <h3 style={{ fontSize: '1.02rem', fontWeight: 600, color: '#142820', lineHeight: 1.35 }}>
                      {vlog.title}
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#4E5652' }}>{vlog.description}</p>
                    <div style={{ display: 'flex', gap: '0.65rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                      <button
                        className="btn-forest"
                        style={{ padding: '0.55rem 1rem', fontSize: '0.76rem' }}
                        onClick={() => openModal('visit')}
                      >
                        Request Live Video Tour
                      </button>
                      <a
                        href={vlog.targetPath}
                        onClick={(e) => navigateTo(e, vlog.targetPath, 'plans')}
                        className="tab-btn"
                        style={{ padding: '0.5rem 0.9rem', fontSize: '0.76rem', textDecoration: 'none' }}
                      >
                        Explore Details
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pune Real Estate Directory & Off-Page Syndication */}
      <section id="directory" className="section">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">Verified Directory &amp; Official Citations</span>
            <h2 className="section-heading">
              Pune Real Estate, MahaRERA &amp; Syndication Directory
            </h2>
            <p className="section-lead">
              Direct verified links to MahaRERA registrations, official Kolte-Patil disclosures,
              Google Maps, RSS 2.0 syndication feed, and our programmatic off-page optimization plan.
            </p>
          </Reveal>

          <div className="connectivity-grid" style={{ marginTop: '2rem' }}>
            {PUNE_DIRECTORY_ENTRIES.map((entry, idx) => (
              <Reveal key={entry.name} variant="up" delay={idx * 55}>
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="conn-card"
                  style={{ flexDirection: 'column', gap: '0.4rem', textDecoration: 'none', color: 'inherit' }}
                >
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#C28E5C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {entry.category}
                  </span>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 600, color: '#142820', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>{entry.name}</span>
                    <ExternalLink size={14} color="#C28E5C" style={{ flexShrink: 0 }} />
                  </h3>
                  <p style={{ fontSize: '0.83rem', color: '#4E5652' }}>{entry.note}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kolte-Patil Ecosystem & Portfolio Hub */}
      <section id="kolte-patil-ecosystem" className="section section-forest">
        <div className="container">
          <Reveal variant="up">
            <span className="eyebrow">Kolte-Patil Developers Ecosystem</span>
            <h2 className="section-heading">
              Creation, Not Construction — 30+ Years Across Pune, Mumbai &amp; Bengaluru
            </h2>
            <p className="section-lead">
              Little Earth in Kiwale is backed by Kolte-Patil Developers Ltd. (BSE &amp; NSE listed),
              a trusted name with over 26 million+ sq. ft. delivered across flagship townships,
              24K luxury residences, and commercial landmarks.
            </p>
          </Reveal>

          {/* Developer Metrics */}
          <div className="metrics-strip" style={{ marginTop: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            {DEVELOPER_METRICS.map((m) => (
              <div key={m.label} className="metric-cell" style={{ gridColumn: 'auto' }}>
                <div className="metric-value">{m.value}</div>
                <div className="metric-label">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Ecosystem Buyer & NRI Pillars */}
          <div className="connectivity-grid" style={{ marginTop: '2.25rem' }}>
            {ECOSYSTEM_PILLARS.map((pil, idx) => (
              <Reveal key={pil.title} variant="up" delay={idx * 65}>
                <div
                  className="conn-card"
                  style={{
                    flexDirection: 'column',
                    gap: '0.45rem',
                    background: 'rgba(255,255,255,0.06)',
                    borderColor: 'rgba(255,255,255,0.14)',
                    color: '#FFFFFF',
                  }}
                >
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#DFAF7E' }}>
                    {pil.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.78)' }}>
                    {pil.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Portfolio Filter */}
          <div className="tabs-bar" style={{ marginTop: '2.5rem' }}>
            {['All', 'Pune Residential', '24K Luxury', 'Mumbai & Navi Mumbai', 'Bengaluru', 'Commercial'].map((seg) => (
              <button
                key={seg}
                className={`tab-btn ${portfolioFilter === seg ? 'active' : ''}`}
                style={
                  portfolioFilter === seg
                    ? { background: '#C28E5C', borderColor: '#C28E5C', color: '#FFFFFF' }
                    : {
                        background: 'rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.88)',
                        borderColor: 'rgba(255,255,255,0.2)',
                      }
                }
                onClick={() => setPortfolioFilter(seg)}
              >
                {seg}
              </button>
            ))}
          </div>

          <div className="connectivity-grid">
            {filteredPortfolio.map((proj) => (
              <div
                key={proj.name}
                className="conn-card"
                style={{
                  flexDirection: 'column',
                  gap: '0.45rem',
                  background: proj.featured ? 'rgba(194,142,92,0.16)' : 'rgba(255,255,255,0.05)',
                  borderColor: proj.featured ? '#DFAF7E' : 'rgba(255,255,255,0.12)',
                }}
              >
                <span
                  style={{
                    fontSize: '0.68rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: '#DFAF7E',
                    fontWeight: 700,
                  }}
                >
                  {proj.segment} • {proj.location}
                </span>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 600, color: '#FFFFFF' }}>
                  {proj.name}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)', flex: 1 }}>
                  {proj.typology}
                </p>
                {proj.featured ? (
                  <button
                    className="btn-primary"
                    style={{ padding: '0.55rem 1rem', fontSize: '0.76rem', alignSelf: 'flex-start', marginTop: '0.35rem' }}
                    onClick={() => openModal('visit')}
                  >
                    Enquire for Little Earth <ArrowRight size={14} />
                  </button>
                ) : (
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: '#DFAF7E',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      marginTop: '0.35rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    Explore on Kolte-Patil <ArrowRight size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MahaRERA & FAQs */}
      <section id="faqs" className="section section-alt">
        <div className="container">
          <Reveal variant="up">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <ShieldCheck size={22} color="#C28E5C" />
              <span className="eyebrow">MahaRERA Registration &amp; FAQs</span>
            </div>
            <h2 className="section-heading">Verified RERA Records &amp; Common Questions</h2>
            <p className="section-lead">
              Registered on{' '}
              <a
                href="https://maharera.mahaonline.gov.in"
                target="_blank"
                rel="noreferrer"
                style={{ color: '#142820', fontWeight: 600 }}
              >
                maharera.mahaonline.gov.in
              </a>{' '}
              under Kolte-Patil Developers Ltd.
            </p>
          </Reveal>

          <div className="rera-grid">
            {RERA_RECORDS.map((r, idx) => (
              <Reveal key={r.rera} variant="up" delay={idx * 50}>
                <div className="rera-card">
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#4E5652', fontWeight: 600 }}>
                      {r.building}
                    </div>
                    <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#142820', marginTop: '0.15rem' }}>
                      {r.rera}
                    </div>
                  </div>
                  <button className="copy-btn" onClick={() => handleCopyRera(r.rera)}>
                    {copiedRera === r.rera ? <Check size={14} /> : <Copy size={14} />}
                    {copiedRera === r.rera ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="tabs-bar" style={{ marginTop: '2rem' }}>
            {[
              'All',
              'Configurations & Price',
              'MahaRERA & Legal',
              'Location & Connectivity',
              'Amenities & Lifestyle',
            ].map((cat) => (
              <button
                key={cat}
                className={`tab-btn ${faqCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setFaqCategory(cat);
                  setOpenFaq(0);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filteredFaqs.map((item, idx) => (
              <Reveal key={item.q} variant="up" delay={idx * 45}>
                <div className="faq-item">
                  <button
                    className="faq-trigger"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    aria-expanded={openFaq === idx}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: openFaq === idx ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {openFaq === idx && <div className="faq-body">{item.a}</div>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                <div className="logo-pill">
                  <picture>
                    <source type="image/webp" srcSet={toWebp(ASSETS.logos.koltePatil)} />
                    <img src={ASSETS.logos.koltePatil} alt="Kolte-Patil Developers Pune Logo — Little Earth, Kiwale, PCMC" width="30" height="30" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <picture>
                  <source type="image/webp" srcSet={toWebp(ASSETS.logos.littleEarth)} />
                  <img
                    src={ASSETS.logos.littleEarth}
                    alt="Little Earth by Kolte-Patil, Kiwale, PCMC Official Township Logo"
                    className="le-logo-img"
                    width="63"
                    height="36"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <p style={{ fontSize: '0.88rem', maxWidth: '380px' }}>
                Little Earth by Kolte-Patil — 2, 2.5 &amp; 3 BHK residences on Kiwale–Mamurdi
                Road, Pune. Over 800+ families already part of the community.
              </p>
            </div>

            <div>
              <h2 style={{ color: '#FFFFFF', fontSize: '0.88rem', marginBottom: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Site Address &amp; Contact
              </h2>
              <p style={{ fontSize: '0.86rem', display: 'flex', gap: '0.5rem' }}>
                <MapPin size={16} color="#DFAF7E" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>
                  Sr. No. 19, Kiwale–Mamurdi Road, Kiwale, near MCA International Cricket Stadium,
                  Pune, Maharashtra 412101.
                </span>
              </p>
            </div>

            <div>
              <h2 style={{ color: '#FFFFFF', fontSize: '0.88rem', marginBottom: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Virtual Presentation &amp; Visit
              </h2>
              <p style={{ fontSize: '0.86rem', marginBottom: '1rem' }}>
                Official hours: 9:30 to 20:00. Schedule a private tour or request the official
                brochure.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button className="btn-primary" onClick={() => openModal('visit')}>
                  Enquire Now <ArrowRight size={15} />
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon size={15} /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                fontSize: '0.74rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#DFAF7E',
                fontWeight: 600,
                marginBottom: '0.75rem',
              }}
            >
              Explore Kolte Patil Little Earth, Kiwale, PCMC
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem 1.25rem', fontSize: '0.8rem' }}>
              {TOPICAL_CLUSTER_LINKS.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) =>
                    navigateTo(e, link.path, link.sectionId, {
                      configId: link.configId,
                      planFilter: link.planFilter,
                      title: `${link.label} | Kolte Patil Little Earth, Kiwale, PCMC`,
                    })
                  }
                  style={{ color: 'rgba(255,255,255,0.74)', textDecoration: 'none' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: '1.25rem',
              marginBottom: '1.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              fontSize: '0.78rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#DFAF7E', fontWeight: 600, marginBottom: '0.55rem' }}>
                Internal Buildings &amp; Phases
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.9rem' }}>
                {[
                  ['Tower D1', '/kolte-patil-little-earth-tower-d1'],
                  ['Tower D2', '/kolte-patil-little-earth-tower-d2'],
                  ['Building C16', '/kolte-patil-little-earth-building-c16'],
                  ['Building B11', '/kolte-patil-little-earth-building-b11'],
                  ['C10 & C11', '/kolte-patil-little-earth-buildings-c10-c11'],
                  ['Building C12', '/kolte-patil-little-earth-building-c12'],
                  ['Building C13', '/kolte-patil-little-earth-building-c13'],
                  ['Building C14', '/kolte-patil-little-earth-building-c14'],
                  ['Masulkar City Phase 3', '/kolte-patil-little-earth-masulkar-city-phase-3'],
                  ['Occupied Phases', '/kolte-patil-little-earth-occupied-phases'],
                ].map(([label, href]) => (
                  <a key={href} href={href} style={{ color: 'rgba(255,255,255,0.72)', textDecoration: 'none' }}>
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#DFAF7E', fontWeight: 600, marginBottom: '0.55rem' }}>
                Blogs, Articles &amp; Artifacts
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.9rem' }}>
                {[
                  ['All 44 Guides & 26 Artifacts', '/articles'],
                  ['Google Content Strategy', '/google-content-strategy'],
                  ['Topic Cluster Plan', '/content-plan'],
                  ['Reviews (2026)', '/articles/kolte-patil-little-earth-kiwale-reviews-pros-cons-buyer-feedback'],
                  ['NRI UAE/US/UK Guide', '/articles/kolte-patil-little-earth-kiwale-nri-uae-us-uk-investment-guide'],
                  ['Pune Directory', '/pune-real-estate-directory'],
                  ['Video Vlogs', '/vlogs'],
                ].map(([label, href]) => (
                  <a key={href} href={href} style={{ color: 'rgba(255,255,255,0.72)', textDecoration: 'none' }}>
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#DFAF7E', fontWeight: 600, marginBottom: '0.55rem' }}>
                Feeds &amp; AI Discovery
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.9rem' }}>
                {[
                  ['LLMs Guide', '/llms.txt'],
                  ['Full AI Knowledge Base', '/llms-full.txt'],
                  ['Cloudflare AI Search', '/api/ai-search?q=little+earth+kiwale'],
                  ['RSS 2.0', '/rss.xml'],
                  ['Atom 1.0', '/atom.xml'],
                  ['JSON Feed 1.1', '/feed.json'],
                  ['Sitemap Index', '/sitemap-index.xml'],
                ].map(([label, href]) => (
                  <a key={href} href={href} style={{ color: 'rgba(255,255,255,0.72)', textDecoration: 'none' }}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: '1.5rem',
              fontSize: '0.76rem',
              color: 'rgba(255,255,255,0.58)',
              display: 'grid',
              gap: '0.85rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
              <span>
                Project MahaRERA: C16 (P52100047721), B11 (P52100047722), Masulkar City Phase 3 (P52100014875),
                C10 &amp; C11 (P52100048103), C12 (P52100054068), C13 (P52100054592), C14 (P52100054389).
              </span>
              <span>Authorized Marketing Partner of Kolte-Patil Developers Ltd. • MahaRERA: A031262401295</span>
            </div>
            <p style={{ fontSize: '0.72rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.48)', margin: 0 }}>
              <strong>Disclaimer:</strong> This website is operated by an Authorized Marketing
              Partner of Kolte-Patil Developers Ltd. (MahaRERA Reg. No. <strong>A031262401295</strong>)
              for informational and marketing purposes only and is not the official website of the
              developer. Project details, images, floor plans, carpet areas, indicative prices, and
              specifications are subject to change without prior notice and should be verified
              independently on the official MahaRERA portal (
              <a
                href="https://maharera.maharashtra.gov.in/"
                target="_blank"
                rel="noreferrer"
                style={{ color: '#DFAF7E', textDecoration: 'underline' }}
              >
                maharera.maharashtra.gov.in
              </a>
              ). Trademarks, logos, and project names belong to their respective owners. By
              submitting an enquiry, you consent to being contacted via phone, SMS, WhatsApp, or
              email regarding project details.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Concierge Quick-Dock */}
      <div className={`floating-dock ${scrolled ? '' : 'hidden'}`}>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp"
          style={{ padding: '0.6rem 1.05rem', fontSize: '0.78rem' }}
          aria-label="Enquire on WhatsApp 7744009295"
        >
          <WhatsAppIcon size={15} /> WhatsApp
        </a>
        <a
          href="tel:7744009295"
          className="btn-outline-light"
          aria-label="Call Now"
          style={{ padding: '0.6rem 1rem', fontSize: '0.78rem' }}
        >
          <Phone size={14} /> Call Now
        </a>
        <button
          className="btn-primary"
          style={{ padding: '0.6rem 1.15rem', fontSize: '0.78rem' }}
          onClick={() => openModal('visit')}
        >
          <Calendar size={14} /> Book Visit
        </button>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="modal-backdrop" onClick={closeArticle}>
          <article
            className="modal-card"
            style={{ maxWidth: '720px', maxHeight: '86vh', overflowY: 'auto' }}
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeArticle}
              aria-label="Close article"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: '#E6ECE8',
                border: 'none',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} color="#142820" />
            </button>

            <span className="eyebrow">
              {activeArticle.category} • {activeArticle.readTime}
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: '2rem', color: '#142820', lineHeight: 1.15, margin: '0.5rem 0 1rem' }}
            >
              {activeArticle.title}
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#4E5652', marginBottom: '1.25rem' }}>
              {activeArticle.excerpt}
            </p>

            <div
              style={{
                background: '#E6ECE8',
                borderRadius: '14px',
                padding: '1rem 1.25rem',
                marginBottom: '1.5rem',
              }}
            >
              <strong style={{ fontSize: '0.8rem', color: '#142820', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Key Takeaways
              </strong>
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.15rem', display: 'grid', gap: '0.35rem', fontSize: '0.86rem', color: '#142820' }}>
                {activeArticle.keyTakeaways.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '1.75rem' }}>
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#142820', marginBottom: '0.35rem' }}>
                    {sec.heading}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#4E5652', lineHeight: 1.65 }}>
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                className="btn-primary"
                onClick={() => {
                  closeArticle();
                  openModal('visit');
                }}
              >
                <Calendar size={15} /> Book Site Visit
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon size={15} /> WhatsApp Enquiry
              </a>
            </div>
          </article>
        </div>
      )}

      {/* Lightbox Viewer */}
      {lightbox && (
        <div className="modal-backdrop" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close viewer"
              style={{
                position: 'absolute',
                top: '-0.5rem',
                right: 0,
                background: '#FFFFFF',
                border: 'none',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} color="#142820" />
            </button>

            <img
              src={lightbox.items[lightbox.index].src}
              alt={`Kolte Patil Little Earth, Kiwale — ${lightbox.items[lightbox.index].title || ''} ${lightbox.items[lightbox.index].caption || ''}`.trim()}
              className="lightbox-img"
              width="1200"
              height="800"
              decoding="async"
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: '#FFFFFF' }}>
              {lightbox.items.length > 1 && (
                <button className="copy-btn" onClick={() => stepLightbox(-1)}>
                  <ChevronLeft size={18} /> Prev
                </button>
              )}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600, textTransform: 'capitalize' }}>
                  {lightbox.items[lightbox.index].title}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                  {lightbox.index + 1} / {lightbox.items.length}
                </div>
              </div>
              {lightbox.items.length > 1 && (
                <button className="copy-btn" onClick={() => stepLightbox(1)}>
                  Next <ChevronRight size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Enquiry / Brochure / Virtual Presentation Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label="Enquire or Download Brochure"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: '#E6ECE8',
                border: 'none',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} color="#142820" />
            </button>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <CheckCircle2 size={48} color="#1F3A2E" style={{ margin: '0 auto 1rem' }} />
                <h2 className="font-serif" style={{ fontSize: '2rem', color: '#142820' }}>
                  Enquiry Received
                </h2>
                <p style={{ color: '#4E5652', marginTop: '0.5rem', fontSize: '0.92rem' }}>
                  Thank you, <strong>{formData.name || 'Guest'}</strong>. Our Kolte-Patil
                  relationship team will contact you between 9:30 AM and 8:00 PM regarding{' '}
                  <strong>{formData.config}</strong> at Little Earth, Kiwale.
                </p>
                <button
                  className="btn-forest"
                  style={{ marginTop: '1.5rem' }}
                  onClick={() => setModalOpen(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <span className="eyebrow">
                  {modalMode === 'brochure' ? 'Download Brochure' : 'Enquire / Site Visit'}
                </span>
                <h2 className="font-serif" style={{ fontSize: '1.9rem', color: '#142820', margin: '0.35rem 0 1rem' }}>
                  {modalMode === 'brochure'
                    ? 'Download Official Brochure'
                    : 'Book Site Visit / Virtual Presentation'}
                </h2>

                <div className="form-group">
                  <label htmlFor="lead-name" className="form-label">Full Name</label>
                  <input
                    id="lead-name"
                    required
                    type="text"
                    className="form-input"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lead-phone" className="form-label">Mobile Number</label>
                  <input
                    id="lead-phone"
                    required
                    type="tel"
                    className="form-input"
                    placeholder="+91 98XXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lead-email" className="form-label">Email (Optional)</label>
                  <input
                    id="lead-email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lead-config" className="form-label">Configuration</label>
                  <select
                    id="lead-config"
                    className="form-input"
                    value={formData.config}
                    onChange={(e) => setFormData({ ...formData, config: e.target.value })}
                  >
                    {CONFIGURATIONS.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name} ({c.carpetRange})
                      </option>
                    ))}
                  </select>
                </div>

                {modalMode === 'visit' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div className="form-group">
                      <label htmlFor="lead-date" className="form-label">Preferred Date</label>
                      <input
                        id="lead-date"
                        type="date"
                        className="form-input"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lead-time" className="form-label">Time (9:30–20:00)</label>
                      <input
                        id="lead-time"
                        type="time"
                        className="form-input"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.75rem', color: '#4E5652', marginBottom: '1rem' }}>
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    required
                  />
                  <span>
                    I agree to be contacted by Kolte-Patil via email, SMS, WhatsApp &amp; calls.
                  </span>
                </label>

                {submitError && (
                  <p style={{ color: '#b91c1c', fontSize: '0.82rem', marginBottom: '0.75rem' }}>
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', opacity: submitting ? 0.7 : 1 }}
                  disabled={submitting}
                >
                  {submitting ? (
                    'Sending Enquiry...'
                  ) : modalMode === 'brochure' ? (
                    <>
                      <Download size={16} /> Submit &amp; Download Brochure
                    </>
                  ) : (
                    <>
                      <Calendar size={16} /> Submit Now
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
