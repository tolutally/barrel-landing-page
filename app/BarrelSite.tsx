"use client";

import { useEffect, useRef, useState } from "react";

const productLinks = ["Global accounts", "Payments", "Send money abroad"];
const useCaseLinks = ["Fintech", "Payroll", "Crypto / Web3", "Remittance", "Banks & PSPs"];
const paymentVerbs = ["PAY", "SETTLE", "FUND", "SEND"];
const settlementAmounts = [2180, 4260, 6840, 8240];
const fundingCurrencies = [
  { symbol: "₦", code: "ngn" },
  { symbol: "£", code: "gbp" },
  { symbol: "$", code: "usd" },
  { symbol: "C$", code: "cad" },
];
const settlementAssets = [
  { symbol: "$", code: "usdc", label: "USDC" },
  { symbol: "₮", code: "usdt", label: "USDT" },
  { symbol: "₿", code: "btc", label: "BITCOIN" },
];
const transferRoutes = [
  { funding: "Naira", source: "₦2,400,000", payout: "$1,850" },
  { funding: "USDT", source: "USDT 6,200", payout: "¥12,000" },
  { funding: "CAD", source: "C$5,000", payout: "£2,850" },
  { funding: "GBP", source: "£4,000", payout: "€4,650" },
  { funding: "USDC", source: "USDC 5,200", payout: "$5,200" },
  { funding: "BITCOIN", source: "₿0.08", payout: "$5,200" },
  { funding: "USD", source: "$3,000", payout: "€2,760" },
  { funding: "EUR", source: "€4,000", payout: "£3,420" },
];
const transferDestinations = [
  "University of Manchester",
  "Shenzhen Garment Factory",
  "University of Toronto",
  "Apollo Hospital",
  "Fortis Healthcare",
  "Guangzhou electronics supplier",
  "Your consultant in the US",
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function BarrelSite() {
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [codeTab, setCodeTab] = useState("Accounts");
  const [scrolled, setScrolled] = useState(false);
  const [activeVerb, setActiveVerb] = useState(0);
  const [motionStep, setMotionStep] = useState(0);
  const [animatedAmount, setAnimatedAmount] = useState(settlementAmounts[0]);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const verbSectionRef = useRef<HTMLElement>(null);
  const currentAmountRef = useRef(settlementAmounts[0]);
  const heroTargetRef = useRef({ x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setMotionStep((step) => (step + 1) % 12);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const target = settlementAmounts[motionStep % settlementAmounts.length];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentAmountRef.current = target;
      setAnimatedAmount(target);
      return;
    }
    const start = currentAmountRef.current;
    const startedAt = performance.now();
    let frame = 0;
    const count = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 850);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (target - start) * eased);
      currentAmountRef.current = value;
      setAnimatedAmount(value);
      if (progress < 1) frame = requestAnimationFrame(count);
    };
    frame = requestAnimationFrame(count);
    return () => cancelAnimationFrame(frame);
  }, [motionStep]);

  useEffect(() => {
    let frame = 0;
    const updateVerb = () => {
      const section = verbSectionRef.current;
      if (!section) return;
      const bounds = section.getBoundingClientRect();
      const scrollableDistance = Math.max(1, bounds.height - window.innerHeight);
      const progress = Math.max(0, Math.min(0.999, -bounds.top / scrollableDistance));
      const nextVerb = Math.min(paymentVerbs.length - 1, Math.floor(progress * paymentVerbs.length));
      setActiveVerb((current) => current === nextVerb ? current : nextVerb);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateVerb);
    };
    updateVerb();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const card = heroCardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = { x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0 };
    let frame = 0;

    const animate = () => {
      const target = heroTargetRef.current;
      current.x += (target.x - current.x) * 0.105;
      current.y += (target.y - current.y) * 0.105;
      current.rotate += (target.rotate - current.rotate) * 0.09;
      current.rotateX += (target.rotateX - current.rotateX) * 0.09;
      current.rotateY += (target.rotateY - current.rotateY) * 0.09;
      card.style.transform =
        `translate(-50%, -50%) translate3d(${current.x}px, ${current.y}px, 0) ` +
        `perspective(700px) rotateX(${current.rotateX}deg) rotateY(${current.rotateY}deg) rotateZ(${current.rotate}deg)`;
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const moveHeroCard = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    if (heroCardRef.current) heroCardRef.current.style.opacity = "1";
    const bounds = event.currentTarget.getBoundingClientRect();
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.46;
    const x = Math.max(-bounds.width * 0.32, Math.min(bounds.width * 0.32, normalizedX * bounds.width * 0.9));
    const y = Math.max(-bounds.height * 0.23, Math.min(bounds.height * 0.22, normalizedY * bounds.height * 0.82));
    const isLeft = normalizedX < 0;
    const isTop = normalizedY < 0;

    heroTargetRef.current = {
      x,
      y,
      rotate: isLeft ? (isTop ? -11 : -6) : (isTop ? 11 : 6),
      rotateX: isTop ? 7 : -7,
      rotateY: isLeft ? -9 : 9,
    };
  };

  const resetHeroCard = () => {
    heroTargetRef.current = { x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0 };
    if (heroCardRef.current) heroCardRef.current.style.opacity = "0";
  };

  const code: Record<string, string[]> = {
    Accounts: [
      "curl -X POST 'https://api.barrel.money/v1/accounts' \\",
      "  -H 'Authorization: Bearer YOUR_API_KEY' \\",
      "  -H 'Content-Type: application/json' \\",
      "  -d '{",
      '    \"currency\": \"USD\",',
      '    \"country\": \"CA\",',
      '    \"reference\": \"acme_global\"',
      "  }'",
    ],
    KYB: [
      "const business = await barrel.businesses.create({",
      '  legalName: \"Acme Inc.\",',
      '  country: \"CA\",',
      '  registrationNumber: \"BC-249188\"',
      "});",
      "",
      "await business.verify();",
    ],
    Payments: [
      "const payment = await barrel.payments.create({",
      "  amount: 24000,",
      '  currency: \"EUR\",',
      '  destination: \"de_merchant_01\",',
      '  rail: \"instant\"',
      "});",
    ],
  };

  return (
    <main>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <a className="brand" href="#" aria-label="Barrel home">
          barrel<span className="brand-dot">●</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <div className="nav-cluster">
            <button onClick={() => setMenu(menu === "products" ? null : "products")} aria-expanded={menu === "products"}>
              Products <span>⌄</span>
            </button>
            <button onClick={() => setMenu(menu === "use" ? null : "use")} aria-expanded={menu === "use"}>
              Use cases <span>⌄</span>
            </button>
            <a href="#api">API</a>
            <a href="#resources">Resources</a>
          </div>
        </nav>
        <div className="header-actions">
          <button className="language" aria-label="Change language">EN⌄</button>
          <a className="button button-dark small" href="#start">Sign up</a>
          <a className="button button-light small hide-small" href="#start">Sign in</a>
          <button className="menu-toggle" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
        {menu && (
          <div className="mega-menu">
            <p>{menu === "products" ? "Products" : "Built for your business"}</p>
            <div>
              {(menu === "products" ? productLinks : useCaseLinks).map((item) => (
                <a href="#platform" key={item} onClick={() => setMenu(null)}>{item}<Arrow /></a>
              ))}
            </div>
          </div>
        )}
        {mobileOpen && (
          <nav className="mobile-nav">
            {[...productLinks, ...useCaseLinks, "API", "Resources"].map((item) => (
              <a href="#platform" key={item} onClick={() => setMobileOpen(false)}>{item}<Arrow /></a>
            ))}
          </nav>
        )}
      </header>

      <section className="hero" onPointerMove={moveHeroCard} onPointerLeave={resetHeroCard}>
        <p className="eyebrow hero-layer">GLOBAL MONEY INFRASTRUCTURE</p>
        <h1 className="hero-layer">MAKE COMPLEX<br />PAYMENTS EASILY</h1>
        <div className="hero-video-card" ref={heroCardRef} aria-hidden="true">
          <video
            muted
            autoPlay
            loop
            playsInline
            poster="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d563fd7edb352cdd3a26f_Card-01-poster-00001.jpg"
          >
            <source
              src="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d563fd7edb352cdd3a26f_Card-01-transcode.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <p className="hero-copy hero-layer">Send that payment you can’t make directly to us. Fund it in naira or USDT; we pay the approved destination on your behalf and send proof.</p>
        <div className="button-row hero-layer">
          <a className="button button-dark" href="#start">Get a rate</a>
          <a className="button button-light" href="#start">Book a demo</a>
        </div>
        <div className="trust-row hero-layer" aria-label="Trusted by">
          <div className="msb-badge">
            <span className="msb-flag" aria-hidden="true">🇨🇦</span>
            <span className="msb-copy">
              <small>REGULATED &amp; REGISTERED</small>
              <strong>CANADIAN MSB</strong>
            </span>
            <span className="msb-check" aria-hidden="true">✓</span>
          </div>
        </div>
      </section>

      <section className="statement verb-scroll" id="platform" ref={verbSectionRef}>
        <div className="verb-sticky">
          <p className="eyebrow">THE BARREL NETWORK</p>
          <h2>A NEW WAY TO</h2>
          <div className="verb-stage" aria-live="polite">
            {paymentVerbs.map((verb, index) => (
              <span className={activeVerb === index ? "is-active" : ""} key={verb} aria-hidden={activeVerb !== index}>
                {verb}
              </span>
            ))}
          </div>
          <div className="verb-progress" aria-hidden="true">
            {paymentVerbs.map((verb, index) => <i className={activeVerb === index ? "is-active" : ""} key={verb} />)}
          </div>
          <div className="floating-token token-euro">€</div>
          <div className="floating-token token-pound">£</div>
          <div className="floating-token token-usd">$</div>
        </div>
      </section>

      <section className="directly-state" aria-label="Directly">
        <span>DIRECTLY</span>
      </section>

      <section className="account-story">
        <div className="feature-grid story-feature-grid">
          <article className="feature-card dark">
            <span>01 — Direct</span>
            <h3>Straight to the destination, not a middleman.</h3>
            <p>Pay the school, supplier, or hospital in one hop, with proof it landed.</p>
          </article>
          <article className="feature-card green">
            <span>02 — Accessible</span>
            <h3>Built for the payments banks skip.</h3>
            <p>The invoices and fees too small, too foreign, or too awkward for a trade desk, handled by a real person.</p>
          </article>
          <article className="feature-card cream">
            <span>03 — Flexible</span>
            <h3>Fund it however you hold value.</h3>
            <p>Naira or USDT, settled to the destination behind the scenes. No wallet, nothing held.</p>
          </article>
        </div>
        <div className="settlement-divider" aria-hidden="true">
          <span />
        </div>
        <div className="account-copy">
          <p className="eyebrow">DIRECT SETTLEMENT</p>
          <h2>Straight to<br />the recipient.</h2>
          <p>No account, no middleman, no waiting on someone in between. We pay the school, supplier, or hospital directly and send you proof it landed.</p>
          <a href="#start">See what we pay <Arrow /></a>
        </div>
        <div className="settlement-orbit" aria-label="Animated settlement options">
          <div className="orbit-line" aria-hidden="true" />
          <div className={`settlement-mini currency-mini currency-${fundingCurrencies[motionStep % fundingCurrencies.length].code}`}>
            <small>FUND WITH</small>
            <strong key={`currency-${motionStep}`} className="swap-value">
              {fundingCurrencies[motionStep % fundingCurrencies.length].symbol}
            </strong>
          </div>
          <div className="settlement-mini action-mini">
            <small>ONE FLOW</small>
            <strong key={`action-${motionStep}`} className="swap-value">{paymentVerbs[motionStep % paymentVerbs.length]}</strong>
          </div>
          <div className={`settlement-mini amount-mini asset-${settlementAssets[motionStep % settlementAssets.length].code}`}>
            <div key={`asset-${motionStep}`} className="swap-value">
              <i aria-hidden="true">{settlementAssets[motionStep % settlementAssets.length].symbol}</i>
              <b>{settlementAssets[motionStep % settlementAssets.length].label}</b>
            </div>
            <strong>${animatedAmount.toLocaleString("en-US")}</strong>
          </div>
        </div>
      </section>

      <section className="transfer-field">
        <div className="transfer-title">
          <span key={`transfer-currency-${motionStep}`} className="swap-value transfer-currency-label">
            <b aria-hidden="true">→</b>
            {transferRoutes[motionStep % transferRoutes.length].funding}
          </span>
          <div className="transfer-pill">
            <span key={`transfer-source-${motionStep}`} className="swap-value">
              {transferRoutes[motionStep % transferRoutes.length].source}
            </span>
            <b>→</b>
            <span key={`transfer-payout-${motionStep}`} className="swap-value">
              {transferRoutes[motionStep % transferRoutes.length].payout}
            </span>
          </div>
          <span key={`transfer-destination-${motionStep}`} className="swap-value transfer-destination">
            {transferDestinations[motionStep % transferDestinations.length]}
          </span>
        </div>
        <div className="globe">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="orbit orbit-c" />
        </div>
        <div className="transfer-copy">
          <p className="eyebrow">CONVENIENT FUNDING</p>
          <h2>Skip the conversion tax.</h2>
          <p>Whichever you hold, USDT or Naira, it can be funded as-is. No P2P sale, no round-trip, no hidden spread. What we quote is what you fund.</p>
        </div>
      </section>

      <section className="payments">
        <div className="payment-collage" aria-hidden="true">
          <div className="mini-card card-one">ACME Inc.<strong>$251,580</strong></div>
          <div className="mini-card card-two">Paid instantly<span>✓</span></div>
          <div className="mini-card card-three">Revenue<strong>+28.4%</strong></div>
        </div>
        <div className="section-copy">
          <p className="eyebrow">FOR BUSINESSES</p>
          <h2>Accept payments everywhere.</h2>
          <p>Get paid through bank transfers, mobile money, digital wallets, and stablecoins in 80+ markets.</p>
          <a href="#start">Learn about payments <Arrow /></a>
        </div>
      </section>

      <section className="developer" id="api">
        <div className="developer-copy">
          <p className="eyebrow">FOR DEVELOPERS</p>
          <h2>Built for developers.<br />Designed for global scale.</h2>
          <p>One elegant API for accounts, conversion, onboarding, and payments. Go live in days, not quarters.</p>
          <a className="button button-green" href="#start">Explore API</a>
        </div>
        <div className="terminal">
          <div className="terminal-tabs" role="tablist" aria-label="Code examples">
            {Object.keys(code).map((tabName) => (
              <button key={tabName} role="tab" aria-selected={codeTab === tabName} onClick={() => setCodeTab(tabName)}>
                {tabName}
              </button>
            ))}
          </div>
          <pre><code>{code[codeTab].map((line, i) => <span key={i}>{line}{"\n"}</span>)}</code></pre>
        </div>
        <div className="trust-grid">
          <div><b>Licensed & regulated</b><p>Built to meet international compliance standards.</p></div>
          <div><b>KYB & AML protection</b><p>Verification and screening at every layer.</p></div>
          <div><b>Privacy by design</b><p>Secure infrastructure and resilient controls.</p></div>
        </div>
      </section>

      <section className="security">
        <div className="lock" aria-hidden="true"><span /></div>
        <h2>SECURITY<br />IS EVERYTHING</h2>
        <p>Your money deserves more than a promise. Barrel pairs advanced identity, recovery, and encryption controls with full account ownership.</p>
        <div className="security-panel">
          <div className="fingerprint">◎</div>
          <div className="security-cards">
            <article><b>Fully non-custodial</b><p>You remain in control of your funds.</p></article>
            <article><b>Modern authentication</b><p>Passkeys and trusted devices protect access.</p></article>
            <article><b>Secure recovery</b><p>Get back in without weakening security.</p></article>
          </div>
        </div>
      </section>

      <section className="final-cta" id="start">
        <p className="eyebrow">MONEY, REBUILT</p>
        <h2>FUTURE OF<br />MONEY</h2>
        <div className="button-row">
          <a className="button button-dark" href="mailto:hello@barrel.money">Create account</a>
          <a className="button button-light" href="mailto:hello@barrel.money">Book a demo</a>
        </div>
      </section>

      <footer id="resources">
        <div className="footer-brand">barrel<span>●</span></div>
        <div className="footer-columns">
          <div><b>Products</b>{productLinks.map(x => <a href="#platform" key={x}>{x}</a>)}</div>
          <div><b>Use cases</b>{useCaseLinks.slice(0,4).map(x => <a href="#platform" key={x}>{x}</a>)}</div>
          <div><b>Resources</b><a href="#api">API docs</a><a href="#resources">Blog</a><a href="#resources">Glossary</a><a href="#resources">Help centre</a></div>
          <div><b>Company</b><a href="#resources">About</a><a href="mailto:hello@barrel.money">Contact</a><a href="#resources">Legal</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Barrel Network</span><span>Money without borders.</span></div>
      </footer>
    </main>
  );
}
