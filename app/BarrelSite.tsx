"use client";

import { useEffect, useRef, useState } from "react";
import { ParticleWorld } from "./ParticleWorld";
import { WHATSAPP_RATE_URL } from "./links";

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeVerb, setActiveVerb] = useState(0);
  const [motionStep, setMotionStep] = useState(0);
  const [activeFlowCard, setActiveFlowCard] = useState(0);
  const [heroCursorCard, setHeroCursorCard] = useState(0);
  const [heroCardBehind, setHeroCardBehind] = useState(false);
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveFlowCard((card) => (card + 1) % 5);
    }, 2600);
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
    const isButtonZone = event.target instanceof Element && Boolean(event.target.closest(".button-row"));
    setHeroCardBehind((current) => current === isButtonZone ? current : isButtonZone);
    if (heroCardRef.current) heroCardRef.current.style.opacity = "1";
    const bounds = event.currentTarget.getBoundingClientRect();
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.46;
    const x = Math.max(-bounds.width * 0.32, Math.min(bounds.width * 0.32, normalizedX * bounds.width * 0.9));
    const y = Math.max(-bounds.height * 0.23, Math.min(bounds.height * 0.22, normalizedY * bounds.height * 0.82));
    const isLeft = normalizedX < 0;
    const isTop = normalizedY < 0;
    const nextCard = isLeft ? (isTop ? 0 : 1) : (isTop ? 2 : 3);
    setHeroCursorCard((current) => current === nextCard ? current : nextCard);

    heroTargetRef.current = {
      x,
      y,
      rotate: isLeft ? (isTop ? -11 : -6) : (isTop ? 11 : 6),
      rotateX: isTop ? 7 : -7,
      rotateY: isLeft ? -9 : 9,
    };
  };

  const resetHeroCard = () => {
    setHeroCardBehind(false);
    heroTargetRef.current = { x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0 };
    if (heroCardRef.current) heroCardRef.current.style.opacity = "0";
  };

  return (
    <main>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <a className="brand" href="#" aria-label="Barrel home">
          barrel<span className="brand-dot">●</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <div className="nav-cluster">
            <a href="/what-we-pay">What we pay</a>
            <a href="#who-its-for">Who it&apos;s for</a>
            <a href="#how-it-works">How it works</a>
          </div>
        </nav>
        <div className="header-actions">
          <a className="button button-dark small" href={WHATSAPP_RATE_URL}>Get a Rate</a>
          <button className="menu-toggle" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav">
            <a href="/what-we-pay" onClick={() => setMobileOpen(false)}>What we pay <Arrow /></a>
            <a href="#who-its-for" onClick={() => setMobileOpen(false)}>Who it&apos;s for <Arrow /></a>
            <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How it works <Arrow /></a>
            <a href={WHATSAPP_RATE_URL} onClick={() => setMobileOpen(false)}>Get a Rate <Arrow /></a>
          </nav>
        )}
      </header>

      <section className="hero" onPointerMove={moveHeroCard} onPointerLeave={resetHeroCard}>
        <p className="eyebrow hero-layer">FX CONCIERGE OF RECORD</p>
        <h1 className="hero-layer">MAKE COMPLEX<br />PAYMENTS EASILY</h1>
        <div className={`hero-cursor-card cursor-card-${heroCursorCard} ${heroCardBehind ? "is-behind" : ""}`} ref={heroCardRef} aria-hidden="true">
          <div className={`hero-cursor-panel ${heroCursorCard === 0 ? "is-active" : ""}`}>
            <video muted autoPlay loop playsInline poster="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d563fd7edb352cdd3a26f_Card-01-poster-00001.jpg">
              <source src="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d563fd7edb352cdd3a26f_Card-01-transcode.mp4" type="video/mp4" />
            </video>
          </div>
          <div className={`hero-cursor-panel ${heroCursorCard === 1 ? "is-active" : ""}`}>
            <video className="alternate-human" muted autoPlay loop playsInline poster="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d563fd7edb352cdd3a26f_Card-01-poster-00001.jpg">
              <source src="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d563fd7edb352cdd3a26f_Card-01-transcode.mp4" type="video/mp4" />
            </video>
            <span className="cursor-human-label">Handled by people</span>
          </div>
          <div className={`hero-cursor-panel ${heroCursorCard === 2 ? "is-active" : ""}`}>
            <div className="cursor-currency">
              <small>FUND WITH</small>
              <strong key={`hero-currency-${motionStep}`} className="swap-value">{fundingCurrencies[motionStep % fundingCurrencies.length].symbol}</strong>
              <span>{fundingCurrencies[motionStep % fundingCurrencies.length].code.toUpperCase()}</span>
            </div>
          </div>
          <div className={`hero-cursor-panel ${heroCursorCard === 3 ? "is-active" : ""}`}>
            <div className="cursor-world">
              <ParticleWorld />
              <div className="cursor-world-copy">
                <small>PAID DIRECTLY</small>
                <strong>Worldwide</strong>
              </div>
            </div>
          </div>
        </div>
        <p className="hero-copy hero-layer">Send us that payment you can&apos;t make yourself. Fund it in naira or USDT; we pay the approved destination on your behalf and send proof.</p>
        <div className="button-row hero-layer">
          <a className="button button-dark" href={WHATSAPP_RATE_URL}>Get a rate</a>
          <a className="button button-light" href="/what-we-pay">See what we pay</a>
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
          <a href="/what-we-pay">See what we pay <Arrow /></a>
        </div>
        <div className="settlement-orbit" aria-label="Animated settlement options">
          <div className="settlement-photo">
            <img src="/barrel-how-it-works.jpg" alt="A Barrel customer preparing a payment on her laptop" />
          </div>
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
        <ParticleWorld />
        <div className="transfer-copy">
          <div className="funding-audience" aria-label="Available for">
            <span>For Businesses</span>
            <span>For Individuals</span>
          </div>
          <p className="eyebrow">CONVENIENT FUNDING</p>
          <h2>Skip the conversion tax.</h2>
          <p>Whichever you hold, USDT or Naira, it can be funded as-is. No P2P sale, no round-trip, no hidden spread. What we quote is what you fund.</p>
        </div>
      </section>

      <section className="payments" id="how-it-works">
        <div className="payment-collage" aria-hidden="true">
          <article className={`flow-card flow-fees ${activeFlowCard === 0 ? "is-active" : ""}`}>
            <strong>Goodbye<br />conversion tax</strong>
            <span>One rate. No hidden spread.</span>
          </article>
          <article className={`flow-card flow-invoice ${activeFlowCard === 1 ? "is-active" : ""}`}>
            <small>INVOICE RECEIVED</small>
            <div className="invoice-sheet">
              <i />
              <i />
              <i />
              <b>$4,650</b>
            </div>
          </article>
          <article className={`flow-card flow-options ${activeFlowCard === 2 ? "is-active" : ""}`}>
            <small>FUND PAYMENT</small>
            <div><b>₦</b><span>Naira<small>Bank transfer</small></span></div>
            <div><b>₮</b><span>USDT<small>Send as-is</small></span></div>
            <div><b>◎</b><span>No wallet<small>No balance needed</small></span></div>
          </article>
          <article className={`flow-card flow-currencies ${activeFlowCard === 3 ? "is-active" : ""}`}>
            <strong>Naira<br />USDT<br />Dollar<br />Pound<br />Euro</strong>
            <span>Fund what you hold.</span>
          </article>
          <article className={`flow-card flow-success ${activeFlowCard === 4 ? "is-active" : ""}`}>
            <i>✓</i>
            <strong>Payment<br />successful</strong>
            <div className="proof-ticket">
              <span>PAID DIRECTLY</span>
              <b>Fortis Healthcare</b>
              <small>Proof delivered</small>
            </div>
          </article>
          <div className="how-video-frame">
            <img src="/barrel-howitworks-portrait.jpg" alt="A smiling customer speaking on his phone" />
          </div>
        </div>
        <div className="section-copy">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Three steps,<br />no setup needed.</h2>
          <p className="steps-intro">Send it, fund it, done. No wallet to fund, every payment on record.</p>
          <ol className="payment-steps">
            <li>
              <strong><span>01</span> Share the bill</strong>
              <p>The invoice or fee, over WhatsApp. We quote one all-in rate.</p>
            </li>
            <li>
              <strong><span>02</span> Fund the payment</strong>
              <p>Naira or USDT, whichever you hold. No wallet, no balance.</p>
            </li>
            <li>
              <strong><span>03</span> We pay and send proof</strong>
              <p>Straight to the school, supplier, or hospital. Proof when it lands.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="developer" id="who-its-for">
        <span className="section-anchor" id="what-we-pay" aria-hidden="true" />
        <div className="developer-copy">
          <p className="eyebrow">BUILT FOR BUSINESSES AND INDIVIDUALS</p>
          <h2>The payments a transfer app can&apos;t make.</h2>
          <p>When the money has to reach a business or institution directly, in one hop, against its own reference. Not a person who then has to pay it over.</p>
          <a className="button button-green" href={WHATSAPP_RATE_URL}>Get a rate</a>
          <small className="cta-note">Don&apos;t see yours? Ask us, we&apos;ll tell you quickly, either way.</small>
        </div>
        <div className="use-case-cards">
          <article className="use-card use-card-orange" tabIndex={0}>
            <div className="use-card-inner">
              <div className="use-card-face use-card-front"><span>01</span><strong>Supplier and import payments</strong></div>
              <div className="use-card-face use-card-back"><p>Pay your manufacturer directly, in their currency, against the invoice.</p></div>
            </div>
          </article>
          <article className="use-card use-card-lime" tabIndex={0}>
            <div className="use-card-inner">
              <div className="use-card-face use-card-front"><span>02</span><strong>Overseas contractor and vendor invoices</strong></div>
              <div className="use-card-face use-card-back"><p>Pay the foreign vendor your business works with, straight to their account.</p></div>
            </div>
          </article>
          <article className="use-card use-card-blue" tabIndex={0}>
            <div className="use-card-inner">
              <div className="use-card-face use-card-front"><span>03</span><strong>School fees abroad</strong></div>
              <div className="use-card-face use-card-back"><p>Pay the university directly, in your child&apos;s name, in one payment.</p></div>
            </div>
          </article>
          <article className="use-card use-card-lilac" tabIndex={0}>
            <div className="use-card-inner">
              <div className="use-card-face use-card-front"><span>04</span><strong>Medical treatment abroad</strong></div>
              <div className="use-card-face use-card-back"><p>Settle the hospital deposit directly, against its reference.</p></div>
            </div>
          </article>
        </div>
        <div className="trust-grid">
          <div><b>Registered &amp; regulated</b><p>Built to meet international compliance standards.</p></div>
          <div><b>KYB & AML protection</b><p>Verification and screening at every layer.</p></div>
          <div><b>Privacy by design</b><p>Secure infrastructure and resilient controls.</p></div>
        </div>
      </section>

      <section className="security">
        <div className="lock" aria-hidden="true"><span /></div>
        <h2>SECURITY<br />IS EVERYTHING</h2>
        <p>Barrel holds no wallet and no balance. Every payment is screened both ways and settled through a registered entity. The safest balance is the one that was never held.</p>
        <div className="security-panel">
          <video
            className="security-video"
            muted
            autoPlay
            loop
            playsInline
            poster="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d5c4327b7927acd9366bc_Security-video-poster-00001.jpg"
          >
            <source
              src="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d5c4327b7927acd9366bc_Security-video-transcode.mp4"
              type="video/mp4"
            />
          </video>
          <video className="fingerprint" muted autoPlay loop playsInline aria-hidden="true">
            <source src="https://due-js-webflow.vercel.app/videos/finger-print.webm" type="video/webm" />
          </video>
          <div className="security-cards">
            <article><b>Nothing held</b><p>No wallet, no balance, nothing to breach.</p></article>
            <article><b>Screened both ways</b><p>Payer and destination verified before money moves.</p></article>
            <article><b>Registered and traceable</b><p>Through a FINTRAC-registered MSB, on record end to end.</p></article>
          </div>
        </div>
      </section>

      <section className="final-cta" id="start">
        <h2>WHAT&apos;S STUCK?<br />SEND IT.</h2>
        <div className="button-row">
          <a className="button button-dark" href={WHATSAPP_RATE_URL}>Get a Rate</a>
          <a className="button button-light" href="/what-we-pay">See what we pay</a>
        </div>
      </section>

      <footer id="resources">
        <div className="footer-brand">barrel<span>●</span></div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="/what-we-pay">What we pay</a>
          <a href="#who-its-for">Who it&apos;s for</a>
          <a href="#how-it-works">How it works</a>
          <a href={WHATSAPP_RATE_URL}>Get a Rate</a>
        </nav>
        <p className="footer-legal">Barrel Technologies operates through a Canadian money services business registered with FINTRAC using MSB registration C10001493. Figures cited reflect industry data on cross-border payments and are provided for context. Barrel is a service for moving foreign currency; it is not a bank.</p>
        <div className="footer-bottom"><span>© 2026 Barrel Technology Ltd</span><span>Make complex payments easily</span></div>
      </footer>
    </main>
  );
}
