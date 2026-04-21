import Image from "next/image";

// ─── IMAGE MAP ────────────────────────────────────────────────────────────────
// All free Unsplash images. If any fail to load, swap the URL with another
// from unsplash.com — search the terms shown in the comment next to each.
const IMAGES = {
  // Hero background — dark dramatic surgical instruments on black surface
  hero: "src/Images/doctors-operation-room.jpg",
  // Problem section — craftsman/precision metalwork hands
  problem: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=900&q=80&fm=jpg",
  // Sialkot section — aerial/city manufacturing or workshop
  sialkot: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=900&q=80&fm=jpg",
  // Product images per category (dark, macro, professional)
  products: {
    general: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=80&fm=jpg",
    orthopedic: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80&fm=jpg",
    laparoscopic: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80&fm=jpg",
    cardiovascular: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80&fm=jpg",
    gynecology: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80&fm=jpg",
    custom: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&fm=jpg",
  },
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { num: "01", cat: "General Surgery", name: "General Surgery Instruments", desc: "Forceps, scissors, retractors, clamps, needle holders, scalpels — the foundational toolkit for every operating room worldwide.", tag: "Highest Volume", img: IMAGES.products.general },
  { num: "02", cat: "Orthopedic", name: "Orthopedic Instruments", desc: "Bone cutters, chisels, osteotomes, rongeurs, curettes, and retractors engineered for skeletal and joint procedures.", tag: "Fastest Growing", img: IMAGES.products.orthopedic },
  { num: "03", cat: "Laparoscopic", name: "Laparoscopic & MIS Tools", desc: "Trocars, graspers, dissectors, and clip applicators for minimally invasive surgical procedures. $16.78B market by 2030.", tag: "High Demand", img: IMAGES.products.laparoscopic },
  { num: "04", cat: "Cardiovascular", name: "Cardiovascular Instruments", desc: "Vascular clamps, bulldog clamps, DeBakey forceps, and aortic instruments for cardiac and vascular surgery.", tag: "Premium Tier", img: IMAGES.products.cardiovascular },
  { num: "05", cat: "Gynecology", name: "Gynecology & Obstetrics", desc: "Speculums, forceps, curettes, dilators, and delivery instruments serving OB/GYN departments globally.", tag: "Consistent Demand", img: IMAGES.products.gynecology },
  { num: "06", cat: "Custom / OEM", name: "Custom OEM Orders", desc: "Tell us what you need. Our Sialkot manufacturing network produces any surgical instrument to your exact specification and branding.", tag: "Our Differentiator", img: IMAGES.products.custom, featured: true },
];

const FACTS = [
  { num: "$1.8B", title: "Export Value (2024)", desc: "Sialkot's surgical industry reached US$1.8 billion in export value in 2024 — a rapidly accelerating global footprint." },
  { num: "#2", title: "World Quality Ranking", desc: "Sialkot-made instruments are internationally ranked second in quality only to Germany — the global benchmark in surgical precision." },
  { num: "150M+", title: "Instruments Per Year", desc: "Over 150 million surgical instruments are produced annually in Sialkot across 2,500+ companies and exported worldwide." },
  { num: "99%", title: "Pakistan's Production Hub", desc: "99% of Pakistan's entire surgical instrument production is centred in Sialkot — the world's most concentrated surgical manufacturing cluster." },
];

const SERVE = [
  {
    icon: "🏥", title: "Hospitals & Health Systems",
    desc: "Streamline your supply chain. Source directly from the manufacturer and eliminate intermediary markups without compromising on quality or compliance.",
    list: ["ISO & CE compliant instruments", "Bulk order pricing available", "Custom instrument sets", "Sterilization-ready packaging"],
  },
  {
    icon: "🔬", title: "Private Surgical Clinics",
    desc: "Access premium-grade instruments at competitive prices. Whether you need a complete setup or specific specialty instruments, we configure to your needs.",
    list: ["Specialty instrument sourcing", "Small-batch orders accepted", "Consistent quality guarantee", "Rapid turnaround"],
  },
  {
    icon: "🌐", title: "Medical Distributors",
    desc: "Build a supply relationship with direct Sialkot access. OEM manufacturing, custom branding, and flexible MOQs — designed for distributors who need a reliable partner.",
    list: ["OEM & private label manufacturing", "Custom branding & packaging", "Export documentation support", "Long-term supply agreements"],
  },
];

const MOQ_TIERS = [
  {
    tier: "Tier 01", badge: "Trial Order", badgeClass: "starter",
    qty: "50", unit: "pcs", label: "Minimum per SKU",
    features: ["Ideal for quality evaluation", "Single instrument category", "Standard finishes available", "Air freight recommended", "Full QC documentation included"],
    lead: "2–3 Weeks",
  },
  {
    tier: "Tier 02", badge: "Most Popular", badgeClass: "popular", featured: true,
    qty: "500", unit: "pcs", label: "Minimum per Category",
    features: ["Best price-per-unit ratio", "Multi-SKU mixing allowed", "Custom etching & laser marking", "Sea or air freight options", "Private label packaging available", "Dedicated account manager"],
    lead: "3–5 Weeks",
  },
  {
    tier: "Tier 03", badge: "OEM / Custom", badgeClass: "oem",
    qty: "1,000", unit: "pcs", label: "Minimum for Custom Spec",
    features: ["Custom geometry & specifications", "Your brand, your packaging", "Prototype samples first", "Compliance documentation set", "Volume pricing for repeat orders", "Long-term supply agreement"],
    lead: "5–8 Weeks",
  },
];

const LOGISTICS_STEPS = [
  { num: "01", title: "Order Confirmed & Production Initiated", desc: "Upon deposit receipt, your order enters production. You receive a formal confirmation with SKUs, specifications, and your estimated completion date." },
  { num: "02", title: "In-Process & Final QC Inspection", desc: "Every batch undergoes in-process inspection and final quality control. Dimensional checks, surface finish, sharpness, and material verification — all documented." },
  { num: "03", title: "Export Documentation Prepared", desc: "We prepare your full export package: Commercial Invoice, Packing List, Certificate of Origin, Material Certificates, and compliance declarations for your destination country." },
  { num: "04", title: "Dispatch via Air or Sea Freight", desc: "Orders are shipped via DHL Express, FedEx, or consolidated sea freight through Karachi port. Tracking details provided immediately upon dispatch." },
  { num: "05", title: "Delivered & After-Sales Support", desc: "We follow up post-delivery. Any quality concerns are resolved with replacements or credit on your next order — no lengthy dispute processes." },
];

const MARKETS = [
  { flag: "🇺🇸", name: "United States", detail: "27% of Pakistan's surgical exports · Air & Sea" },
  { flag: "🇬🇧", name: "United Kingdom", detail: "NHS-grade instruments · Full CE docs" },
  { flag: "🇩🇪", name: "Germany / EU", detail: "CE & MDR compliant · Frankfurt hub" },
  { flag: "🇦🇪", name: "UAE / GCC", detail: "48–72hr air freight · Dubai re-export" },
  { flag: "🇦🇺", name: "Australia", detail: "TGA-compatible documentation" },
];

const TESTIMONIALS = [
  { initials: "DM", name: "Dr. Michael D.", role: "Surgical Director, Private Clinic · Netherlands", text: "We've been sourcing the same forceps from a German brand for 12 years. When we compared the Sialkot direct source side-by-side, it was identical quality at a fraction of the price. Our procurement team was genuinely shocked." },
  { initials: "RK", name: "R. Kohler", role: "Operations Director, Med-Supply Distribution · Germany", text: "As a distributor, finding a reliable direct source in Sialkot was the single best margin decision we made. The documentation support for EU import compliance was thorough — better than some of our established European suppliers." },
  { initials: "JA", name: "James A.", role: "Founder, MedTrade Procurement · United States", text: "The OEM program is exactly what we needed. Custom packaging, our logo, and instruments that meet our spec sheet — all from one source. Lead times were reasonable and communication was always prompt on WhatsApp." },
];

const TRUST_ITEMS = [
  { title: "ISO 13485", desc: "Instruments manufactured under quality management systems compliant with international medical device standards.", icon: "shield" },
  { title: "CE Certified", desc: "European conformity certification for instruments supplied to EU markets, hospitals, and healthcare systems.", icon: "circle-check" },
  { title: "German-Grade Steel", desc: "All instruments manufactured using 410 and 420 grade stainless steel — the same specification used by European manufacturers.", icon: "star" },
  { title: "Full Documentation", desc: "Complete export documentation, material certificates, quality control reports, and compliance records with every order.", icon: "doc" },
];

// ─── SVG ICONS ────────────────────────────────────────────────────────────────
function Icon({ name }) {
  const icons = {
    shield: <><path d="M9 12l2 2 4-4" /><path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7l-9-5z" /></>,
    "circle-check": <><circle cx="12" cy="12" r="10" /><path d="M9 12l2 2 4-4" /></>,
    star: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
    doc: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="trust-icon-svg">
      {icons[name]}
    </svg>
  );
}

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
function SectionLabel({ children, center }) {
  return <div className={`section-label${center ? " center" : ""}`}>{children}</div>;
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav>
      <div className="nav-logo">
        <div className="nav-logo-mark">M</div>
        <span className="nav-logo-text">MAB Surgicals</span>
      </div>
      <div className="nav-links">
        <a href="#products">Products</a>
        <a href="#sialkot">Our Heritage</a>
        <a href="#serve">Who We Serve</a>
        <a href="#moq">Order Info</a>
        <a href="#quote" className="nav-cta">Request a Quote</a>
      </div>
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background image with dark overlay */}
      <div className="hero-bg-image">
        {/* <Image
          src="C:\Users\UNITECH\OneDrive\Desktop\mab-surgicals\public\Images\doctors-operation-room.jpg"
          alt="Precision surgical instruments"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
          quality={85}
        /> */}
        <Image
          src="/images/doctors-operation-room.jpg"
          alt="Operation Room"
          width={1600}
          height={1000}
        />
        <div className="hero-bg-overlay" />
      </div>

      <div className="hero-grid" />
      <div className="hero-glow" />

      <div className="hero-badge">
        <div className="hero-badge-dot" />
        <span className="hero-badge-text">Direct Source · Sialkot, Pakistan · OEM Manufacturer</span>
      </div>

      <h1 className="hero-title">
        The Source Behind the<br />
        <em>World&apos;s Surgical</em><br />
        Instruments.
      </h1>
      <p className="hero-tagline">Direct. Verified. Uncompromised.</p>
      <p className="hero-desc">
        The instruments used in hospitals across the US, Germany, and the UK are made here — in Sialkot, Pakistan.
        MAB Surgicals gives you direct access to that source. No middlemen. No markups. Just precision.
      </p>
      <div className="hero-actions">
        <a href="#quote" className="btn-primary">Request a Quote</a>
        <a href="#products" className="btn-ghost">View Instruments</a>
      </div>

      <div className="hero-scroll"><span className="scroll-line" /> Scroll to explore</div>
      <div className="hero-stats">
        <div className="stat"><div className="stat-num">$1.8<span>B</span></div><div className="stat-label">Sialkot Export Value 2024</div></div>
        <div className="stat"><div className="stat-num">150<span>M+</span></div><div className="stat-label">Instruments / Year</div></div>
        <div className="stat"><div className="stat-num">27<span>%</span></div><div className="stat-label">US Market Share of Pak Exports</div></div>
      </div>
    </section>
  );
}

// ─── STRIP ───────────────────────────────────────────────────────────────────
function Strip() {
  const items = ["ISO 13485 Compliant", "CE Certified Instruments", "German-Grade Stainless Steel", "Custom OEM Manufacturing", "Global Shipping", "100+ Year Craft Heritage", "FDA Class I & II Instruments"];
  return (
    <div className="strip">
      {items.map((item) => (
        <div className="strip-item" key={item}>
          <span className="strip-dot" />
          {item}
        </div>
      ))}
    </div>
  );
}

// ─── PROBLEM ─────────────────────────────────────────────────────────────────
function Problem() {
  return (
    <section className="problem" id="about">
      <div className="problem-layout">
        <div>
          <SectionLabel>The Industry&apos;s Best Kept Secret</SectionLabel>
          <h2 className="section-title">Your German Instruments<br /><em>Were Made Here.</em></h2>
          <p className="section-sub">
            For decades, the world&apos;s most respected surgical brands have sourced from Sialkot, rebranded in Europe or the US,
            and sold at a premium. MAB Surgicals is the direct channel. Same craftsmanship. Same steel. Same precision — without the markup.
          </p>
          <div className="problem-points">
            {[
              { n: "01", t: "The Middleman Model", p: "German and American distributors source from Sialkot, apply their label, and resell at 50–80x the manufacturing cost. The same scissors made for $1 sell for $80 in a hospital." },
              { n: "02", t: "The Awareness Gap", p: "Procurement teams trust the brand, not the source. But the source has always been Sialkot — supplying the majority of the world's surgical instruments for over a century." },
              { n: "03", t: "MAB Surgicals' Answer", p: "We are the source. Direct relationships, transparent quality, competitive pricing — and the flexibility to manufacture anything your facility requires." },
            ].map(({ n, t, p }) => (
              <div className="problem-point" key={n}>
                <div className="point-num">{n}</div>
                <div className="point-content"><h4>{t}</h4><p>{p}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="problem-visual">
          {/* Image above the cards */}
          <div className="problem-image-wrap">
            <Image
              src={IMAGES.problem}
              alt="Precision manufacturing — Sialkot craftsman"
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              quality={80}
            />
            <div className="problem-image-overlay" />
            <div className="problem-image-caption">Sialkot, Pakistan — Where the world&apos;s surgical instruments are born.</div>
          </div>
          <div className="problem-cards">
            {[
              { label: "Manufacturing Cost — Sialkot", val: "$1.00", desc: "Precision-crafted surgical scissors, German-grade stainless steel, ISO compliant.", featured: false },
              { label: "Export Price — via European Distributor", val: "$1.25", desc: "Exported to Germany. Rebranded. Quality checked and relabelled for Western markets.", featured: false },
              { label: "Hospital Purchase Price — Same Instrument", val: "$80.00", desc: "Identical instrument. Different label. This is the arbitrage MAB Surgicals eliminates.", featured: true },
            ].map(({ label, val, desc, featured }) => (
              <div className={`problem-card${featured ? " problem-card--featured" : ""}`} key={label}>
                <div className="problem-card-label" style={featured ? { color: "var(--blue)" } : {}}>{label}</div>
                <div className="problem-card-value" style={featured ? { color: "var(--blue)" } : {}}>{val}</div>
                <div className="problem-card-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCTS ────────────────────────────────────────────────────────────────
function Products() {
  return (
    <section className="products" id="products">
      <SectionLabel>Product Categories</SectionLabel>
      <h2 className="section-title">Six Categories.<br /><em>Infinite Configurations.</em></h2>
      <p className="section-sub">Our catalog covers the world&apos;s highest-demand surgical instrument segments — all sourceable in custom specifications, quantities, and finishes from Sialkot&apos;s master craftsmen.</p>
      <div className="products-grid">
        {PRODUCTS.map((p) => (
          <div className={`product-card${p.featured ? " product-card--featured" : ""}`} key={p.num}>
            <div className="product-img-wrap">
              <Image src={p.img} alt={p.name} fill style={{ objectFit: "cover" }} quality={75} />
              <div className="product-img-overlay" />
            </div>
            <div className="product-content">
              <div className="product-num">{p.num} — {p.cat}</div>
              <div className="product-name">{p.name}</div>
              <div className="product-desc">{p.desc}</div>
              <div className={`product-tag${p.featured ? " product-tag--blue" : ""}`}>{p.tag}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── SIALKOT ─────────────────────────────────────────────────────────────────
function Sialkot() {
  return (
    <section className="sialkot" id="sialkot">
      <div className="sialkot-bg" />
      <div className="sialkot-layout">
        <div>
          <SectionLabel>The Sialkot Heritage</SectionLabel>
          <h2 className="section-title">The Surgical<br /><em>Capital of the World.</em></h2>
          <p className="section-sub">
            A city in Pakistan&apos;s Punjab province supplies the majority of the world&apos;s surgical instruments.
            For over 100 years, Sialkot&apos;s craftsmen have perfected the art of precision instrument manufacturing —
            supplying the NHS, US hospitals, and the world&apos;s leading medical brands.
          </p>
          {/* Sialkot image */}
          <div className="sialkot-image-wrap">
            <Image
              src={IMAGES.sialkot}
              alt="Sialkot surgical instrument manufacturing"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              quality={80}
            />
            <div className="sialkot-image-overlay" />
          </div>
          <blockquote className="sialkot-quote">
            &ldquo;The instruments used in your last surgery were almost certainly made in Sialkot — regardless of whose name was on the packaging.&rdquo;
          </blockquote>
        </div>
        <div className="sialkot-facts">
          {FACTS.map((f) => (
            <div className="sialkot-fact" key={f.num}>
              <div className="fact-num">{f.num}</div>
              <div className="fact-text">
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WHO WE SERVE ────────────────────────────────────────────────────────────
function Serve() {
  return (
    <section className="serve" id="serve">
      <SectionLabel>Who We Serve</SectionLabel>
      <h2 className="section-title">Built for the<br /><em>International Market.</em></h2>
      <p className="section-sub">MAB Surgicals is designed for sophisticated procurement teams, distributors, and healthcare institutions across the US, Europe, the UAE, and beyond.</p>
      <div className="serve-grid">
        {SERVE.map((s) => (
          <div className="serve-card" key={s.title}>
            <div className="serve-icon">{s.icon}</div>
            <div className="serve-title">{s.title}</div>
            <div className="serve-desc">{s.desc}</div>
            <div className="serve-list">
              {s.list.map((item) => (
                <div className="serve-list-item" key={item}>{item}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── MOQ ─────────────────────────────────────────────────────────────────────
function MOQ() {
  return (
    <section className="moq" id="moq">
      <div className="moq-intro">
        <SectionLabel>Order Structure</SectionLabel>
        <h2 className="section-title">Minimum Orders &amp;<br /><em>Pricing Tiers.</em></h2>
        <p className="section-sub">Transparent from the start. Whether you&apos;re a clinic placing your first order or a distributor building a long-term supply channel — here&apos;s how it works.</p>
      </div>
      <div className="moq-grid">
        {MOQ_TIERS.map((t) => (
          <div className={`moq-card${t.featured ? " moq-card--featured" : ""}`} key={t.tier}>
            <div className="moq-card-top">
              <span className="moq-tier">{t.tier}</span>
              <span className={`moq-badge ${t.badgeClass}`}>{t.badge}</span>
            </div>
            <div className="moq-qty">{t.qty} <span>{t.unit}</span></div>
            <div className="moq-label">{t.label}</div>
            <div className="moq-divider" />
            <div className="moq-features">
              {t.features.map((f) => (
                <div className="moq-feature" key={f}>
                  <div className={`moq-feature-dot${t.featured ? " blue" : ""}`} />
                  {f}
                </div>
              ))}
            </div>
            <div className="moq-lead">Lead Time: <span className="moq-lead-val">&nbsp;{t.lead}</span></div>
          </div>
        ))}
      </div>
      <div className="moq-note">
        <p><strong>All tiers include:</strong> Material certificates (410/420 stainless steel), in-process QC inspection report, and export documentation. Payment terms: 30% deposit, 70% before shipment. Sample orders (1–5 pcs) available for evaluation — contact us to arrange.</p>
      </div>
    </section>
  );
}

// ─── LOGISTICS ───────────────────────────────────────────────────────────────
function Logistics() {
  return (
    <section className="logistics" id="logistics">
      <SectionLabel>Global Logistics</SectionLabel>
      <h2 className="section-title">From Sialkot to<br /><em>Your Door.</em></h2>
      <p className="section-sub">We handle the full export chain — from QC-cleared production floor to final delivery.</p>
      <div className="logistics-layout">
        <div className="logistics-steps">
          {LOGISTICS_STEPS.map((s) => (
            <div className="logistics-step" key={s.num}>
              <div className="step-num-wrap"><div className="step-num">{s.num}</div></div>
              <div className="step-content">
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="logistics-right">
          <div className="logistics-info-card">
            <div className="lic-label">Primary Export Markets</div>
            <div className="logistics-markets">
              {MARKETS.map((m) => (
                <div className="market-row" key={m.name}>
                  <span className="market-name">{m.flag} {m.name}</span>
                  <span className="market-detail">{m.detail}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="logistics-info-card">
            <div className="lic-label">Typical Transit Times</div>
            <div className="lic-value">5–7 Days</div>
            <div className="lic-desc">Air freight (DHL/FedEx Express) to US, UK, EU, UAE. Sea freight: 18–28 days depending on port. All shipments include full cargo insurance.</div>
          </div>
          <div className="logistics-info-card">
            <div className="lic-label">Incoterms We Support</div>
            <div className="incoterms">
              {["EXW", "FOB Karachi", "CIF", "DDP"].map((t) => (
                <span className="incoterm-tag" key={t}>{t}</span>
              ))}
            </div>
            <div className="lic-desc" style={{ marginTop: "1rem" }}>Most international buyers prefer FOB Karachi or CIF. We advise on the best incoterm for your destination and import regulations.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TRUST ───────────────────────────────────────────────────────────────────
function Trust() {
  return (
    <section className="trust">
      <SectionLabel>Quality Assurance</SectionLabel>
      <h2 className="section-title">Credentials That<br /><em>Speak for Themselves.</em></h2>
      <div className="trust-grid">
        {TRUST_ITEMS.map((item) => (
          <div className="trust-item" key={item.title}>
            <div className="trust-icon-wrap"><Icon name={item.icon} /></div>
            <div className="trust-name">{item.title}</div>
            <div className="trust-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-bg" />
      <SectionLabel>What Buyers Are Saying</SectionLabel>
      <h2 className="section-title" style={{ position: "relative" }}>Trusted by Procurement<br /><em>Teams Worldwide.</em></h2>
      <p className="section-sub" style={{ position: "relative" }}>From independent surgical clinics to regional distributors — here&apos;s what direct sourcing from Sialkot means in practice.</p>
      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <div className="testimonial-card" key={t.name}>
            <div className="testimonial-stars">{"★★★★★".split("").map((s, i) => <span className="star" key={i}>{s}</span>)}</div>
            <div className="testimonial-text">&ldquo;{t.text}&rdquo;</div>
            <div className="testimonial-author">
              <div className="author-avatar">{t.initials}</div>
              <div className="author-info">
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
              </div>
            </div>
            <div className="testimonial-source"><span className="source-dot" /> Verified Buyer</div>
          </div>
        ))}
      </div>
      <div className="testimonials-note" style={{ position: "relative" }}>
        Representative buyer experiences. As we grow our client base, verified reviews with full credentials will be published here.
      </div>
    </section>
  );
}

// ─── QUOTE FORM ──────────────────────────────────────────────────────────────
function Quote() {
  return (
    <section className="cta" id="quote">
      <div className="cta-glow" />
      <SectionLabel center>Get in Touch</SectionLabel>
      <h2 className="cta-title">Ready to Source<br /><em>from the Origin?</em></h2>
      <p className="cta-sub">Tell us what you need. Our team will review your requirements and respond with a detailed quote within 48 hours.</p>
      <form className="cta-form" action="https://formspree.io/f/allama.rumi3@gmail.com" method="POST">
        <div className="form-row">
          <input className="form-input" type="text" name="name" placeholder="Full Name" required />
          <input className="form-input" type="text" name="organization" placeholder="Organization / Hospital" required />
        </div>
        <div className="form-row">
          <input className="form-input" type="email" name="email" placeholder="Email Address" required />
          <input className="form-input" type="text" name="country" placeholder="Country" required />
        </div>
        <select className="form-input" name="category" defaultValue="">
          <option value="" disabled>Product Category of Interest</option>
          <option>General Surgery Instruments</option>
          <option>Orthopedic Instruments</option>
          <option>Laparoscopic / MIS Tools</option>
          <option>Cardiovascular Instruments</option>
          <option>Gynecology &amp; Obstetrics</option>
          <option>Custom / OEM Manufacturing</option>
          <option>Multiple Categories</option>
        </select>
        <input className="form-input" type="text" name="quantity" placeholder="Estimated Quantity / Order Size (optional)" />
        <textarea className="form-input" name="message" rows={4} placeholder="Describe your requirements, specifications, or any questions..." style={{ resize: "vertical" }} />
        <button type="submit" className="form-submit">Submit Quote Request</button>
        <p className="form-note">We respond within 48 hours. All inquiries are treated with strict confidentiality.</p>
      </form>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div className="footer-left">© 2025 MAB Surgicals — Sialkot, Pakistan</div>
      <div className="footer-links">
        <a href="#products">Products</a>
        <a href="#sialkot">Heritage</a>
        <a href="#serve">Who We Serve</a>
        <a href="#moq">Order Info</a>
        <a href="#quote">Contact</a>
      </div>
      <div className="footer-right">allama.rumi3@gmail.com</div>
    </footer>
  );
}

// ─── WHATSAPP BUTTON ─────────────────────────────────────────────────────────
function WhatsApp() {
  return (
    <div className="wa-sticky">
      <div className="wa-label-strip">
        <span>WhatsApp</span> · Typically replies in &lt; 2hrs
      </div>
      <a
        href="https://wa.me/923XXXXXXXXX?text=Hello%2C%20I%27m%20interested%20in%20sourcing%20surgical%20instruments%20from%20MAB%20Surgicals."
        target="_blank"
        rel="noopener noreferrer"
        className="wa-btn"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <div className="wa-pulse" />
      </a>
    </div>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Strip />
      <Problem />
      <Products />
      <Sialkot />
      <Serve />
      <MOQ />
      <Logistics />
      <Trust />
      <Testimonials />
      <Quote />
      <Footer />
      <WhatsApp />
    </>
  );
}