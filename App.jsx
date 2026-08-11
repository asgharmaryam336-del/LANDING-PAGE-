import React, { useEffect, useState } from "react";
import {
  Droplet,
  Sparkles,
  Star,
  Instagram,
  MessageCircle,
  ShoppingBag,
  Clock,
  MapPin,
  Truck,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

/* ==========================================================
   COLORWAY TOKENS — each resin "pour" variant
   ========================================================== */
const COLORWAYS = {
  ocean: { a: "#1c6e69", b: "#0d3b3a", c: "#cda355", d: "#7fd4c9" },
  amber: { a: "#b9812f", b: "#5c3a17", c: "#f2c879", d: "#e8b25a" },
  rose: { a: "#c98a86", b: "#7a3f42", c: "#e8c98a", d: "#f0c9c2" },
  botanical: { a: "#3f6b4a", b: "#1c3a26", c: "#cda355", d: "#8fbf8a" },
};

/* ==========================================================
   RESIN SWIRL — procedural SVG blob with gold veining
   ========================================================== */
function ResinSwirl({ id, colorway = "ocean", size = 280, animated = false }) {
  const c = COLORWAYS[colorway];
  const filterId = `turb-${id}`;
  const gradId = `grad-${id}`;

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={animated ? "resin-swirl-animated" : ""}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor={c.d} />
          <stop offset="45%" stopColor={c.a} />
          <stop offset="100%" stopColor={c.b} />
        </radialGradient>
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.03"
            numOctaves="2"
            seed={id.length}
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" />
        </filter>
      </defs>

      <circle cx="100" cy="100" r="92" fill={`url(#${gradId})`} filter={`url(#${filterId})`} />

      <g fill="none" stroke={c.c} strokeWidth="2" strokeLinecap="round" opacity="0.85">
        <path className="vein" d="M30,70 C60,50 80,90 110,70 C140,50 150,90 175,80" />
        <path className="vein vein-delay" d="M25,120 C55,110 70,140 100,125 C130,110 150,140 180,125" />
      </g>
    </svg>
  );
}

/* ==========================================================
   SCROLL REVEAL HOOK
   ========================================================== */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ==========================================================
   DATA
   ========================================================== */
const COLLECTIONS = [
  { name: "Ocean Tide Coasters", tag: "Set of 4", price: "PKR 2,400", colorway: "ocean" },
  { name: "Golden Hour Earrings", tag: "Handpoured pair", price: "PKR 1,100", colorway: "amber" },
  { name: "Rose Quartz Keychains", tag: "Single piece", price: "PKR 650", colorway: "rose" },
  { name: "Botanical Bookmarks", tag: "Real pressed flowers", price: "PKR 850", colorway: "botanical" },
];

const PROCESS = [
  { title: "Measure & Mix", desc: "Resin and hardener weighed to the gram, mixed slow to keep air out." },
  { title: "Color & Pigment", desc: "Mica, alcohol ink or dried petals folded in by hand, batch by batch." },
  { title: "Pour & Swirl", desc: "Each piece poured in layers, swirled with a heat torch for depth." },
  { title: "Cure, 24–48 Hrs", desc: "Left untouched in a dust-free box while the resin sets hard and clear." },
  { title: "Polish & Pack", desc: "Sanded, buffed to a glass finish, and wrapped for its trip to you." },
];

const REVIEWS = [
  { name: "Hina R.", text: "The coasters look like they have real ocean water frozen inside. Genuinely didn't expect that from a small studio." },
  { name: "Ayesha K.", text: "Ordered custom earrings with my wedding flowers pressed inside — she matched the exact colors I sent her." },
  { name: "Fatima S.", text: "Fast shipping, careful packaging, and the gold veining is even prettier in person." },
];

/* ==========================================================
   MAIN COMPONENT
   ========================================================== */
export default function App() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page">

      {/* ============ NAV ============ */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <Droplet size={22} color="#cda355" fill="#cda355" />
            <span className="brand-name">
              MARYAM <span className="brand-name-italic">Resin Creation</span>
            </span>
          </div>

          <nav className="nav-links">
            <a href="#collections">Collections</a>
            <a href="#process">The Process</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Custom Orders</a>
          </nav>

          <a href="#contact" className="nav-cta btn-coral">
            Shop Collection <ArrowRight size={15} />
          </a>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>The Process</a>
            <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Custom Orders</a>
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="eyebrow">MARYAM RESIN CREATION — RIYADH</div>
            <h1 className="hero-title">
              Poured in swirls,<br />
              <span className="hero-title-italic">cured to last</span> a lifetime.
            </h1>
            <p className="hero-desc">
              Coasters, jewelry and keepsakes hand-poured one batch at a time by Maryam —
              each piece its own one-of-a-kind pattern, never repeated twice.
            </p>

            <div className="hero-actions">
              <a href="#collections" className="btn-coral btn-lg">
                <ShoppingBag size={16} /> Shop the Collection
              </a>
              <a href="#contact" className="btn-outline">
                Commission a Piece
              </a>
            </div>

            <div className="trust-row">
              <span><MapPin size={13} /> Handmade in Riyadh</span>
              <span><Clock size={13} /> Cured 24–48 hrs</span>
              <span><Truck size={13} /> Ships Nationwide</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="float-blob">
              <ResinSwirl id="hero" colorway="ocean" size={340} animated />
            </div>
          </div>
        </div>
      </section>

      {/* ============ COLLECTIONS ============ */}
      <section id="collections" className="section">
        <div data-reveal className="section-header">
          <div className="section-eyebrow">SHOP BY POUR</div>
          <h2 className="section-title">Our Collections</h2>
          <p className="section-desc">
            Every colorway starts as its own small batch — no two swirls come out exactly the same.
          </p>
        </div>

        <div className="collections-grid">
          {COLLECTIONS.map((item, i) => (
            <div
              key={item.name}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className="swirl-card"
            >
              <ResinSwirl id={`col-${i}`} colorway={item.colorway} size={140} />
              <h3 className="swirl-card-title">{item.name}</h3>
              <p className="swirl-card-tag">{item.tag}</p>
              <p className="swirl-card-price">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section id="process" className="section section-process">
        <div data-reveal className="section-header">
          <div className="section-eyebrow">FROM LIQUID TO KEEPSAKE</div>
          <h2 className="section-title">How Each Piece Is Poured</h2>
        </div>

        <div className="process-grid">
          <div className="process-line" />
          {PROCESS.map((step, i) => (
            <div key={step.title} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className="process-step">
              <div className="process-number">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section id="reviews" className="section">
        <div data-reveal className="section-header">
          <div className="section-eyebrow">FROM OUR CUSTOMERS</div>
          <h2 className="section-title">Kind Words</h2>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <div key={r.name} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className="review-card">
              <div className="review-stars">
                {Array.from({ length: 5 }).map((_, s) => <Star key={s} size={14} fill="#cda355" />)}
              </div>
              <p className="review-text">"{r.text}"</p>
              <p className="review-name">— {r.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CONTACT / CTA ============ */}
      <section id="contact" className="section-contact">
        <div className="contact-inner">
          <div data-reveal>
            <Sparkles size={26} color="#e8c98a" className="contact-icon" />
            <h2 className="contact-title">Want Something Custom?</h2>
            <p className="contact-desc">
              Send your colors, pressed flowers, or an idea — most custom pieces are ready within a week.
            </p>
          </div>

          {sent ? (
            <div data-reveal className="contact-sent">
              Message received — Maryam will reply within a day. ✦
            </div>
          ) : (
            <form data-reveal onSubmit={handleSubmit} className="contact-form">
              <input required placeholder="Your name" className="form-input" />
              <input required type="email" placeholder="Email" className="form-input" />
              <textarea required placeholder="Tell us what you'd like poured..." rows={4} className="form-textarea" />
              <button type="submit" className="form-submit btn-coral">
                Send Request
              </button>
            </form>
          )}

          <div className="social-row">
            <span><Instagram size={16} /> @maryam.resincreation</span>
            <span><MessageCircle size={16} /> WhatsApp Orders</span>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        © {new Date().getFullYear()} Maryam Resin Creation — handmade, small-batch, one swirl at a time.
      </footer>
    </div>
  );
}
