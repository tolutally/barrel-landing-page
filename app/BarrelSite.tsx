"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ParticleWorld } from "./ParticleWorld";
import { WHATSAPP_RATE_URL } from "./links";

const paymentVerbs = ["PAY", "SETTLE", "COLLECT"];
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
const paymentCorridors = [
  { from: "Canada", to: "Nigeria", code: "C$ → ₦" },
  { from: "United Kingdom", to: "Nigeria", code: "£ → ₦" },
  { from: "United States", to: "Ghana", code: "$ → GH₵" },
  { from: "Canada", to: "China", code: "C$ → ¥" },
  { from: "Nigeria", to: "United Kingdom", code: "₦ → £" },
  { from: "Europe", to: "Nigeria", code: "€ → ₦" },
  { from: "United States", to: "Canada", code: "$ → C$" },
  { from: "Canada", to: "Kenya", code: "C$ → KSh" },
];

const businessPaymentCases = {
  pay: [
    {
      title: "Supplier and import payments",
      description: "Pay your manufacturer directly, in their currency, against the bill with no delay.",
      illustration: "/business-pay-import.jpg",
      illustrationAlt: "A business owner paying an overseas manufacturer",
      proofLabel: "MANUFACTURER PAID · PROOF READY",
    },
    {
      title: "Local supplier and vendor payments",
      description: "Settle a supplier or vendor at home or abroad, straight to their account, with no extra costs and on record.",
      illustration: "/business-pay-vendor.jpg",
      illustrationAlt: "A business owner settling a vendor invoice directly",
      proofLabel: "VENDOR SETTLED · ON RECORD",
    },
    {
      title: "Contractor and vendor invoices",
      description: "Pay the vendor your business works with in whatever currency they want or you hold, with no conversion hassle.",
      illustration: "/business-pay-contractor.jpg",
      illustrationAlt: "A client paying a contractor working on a laptop",
      proofLabel: "CONTRACTOR PAID · PROOF READY",
    },
  ],
  receive: [
    {
      title: "A client abroad who owes you",
      description: "Send them a Barrel bill; we collect it in any currency and settle to you in any currency, with proof.",
      illustration: "/business-receive-abroad.jpg",
      illustrationAlt: "An overseas client paying a business across borders",
      proofLabel: "CLIENT PAYMENT · COLLECTED",
    },
    {
      title: "A payment that wouldn't complete",
      description: "A customer tried to pay from overseas and couldn't because they don't have your local currency. Send it to us; we finish it.",
      illustration: "/business-receive-stuck.jpg",
      illustrationAlt: "A payment concierge untangling a stuck overseas payment",
      proofLabel: "STUCK PAYMENT · COMPLETED",
    },
    {
      title: "A local customer who couldn't pay",
      description: "The payment failed at their end or they don't have the channel your bank specifies. We complete it and settle to you.",
      illustration: "/business-receive-local.jpg",
      illustrationAlt: "A payment concierge helping a local customer complete a payment",
      proofLabel: "LOCAL PAYMENT · COMPLETED",
    },
  ],
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function BarrelSite() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeVerb, setActiveVerb] = useState(0);
  const [mobileVerbStep, setMobileVerbStep] = useState(0);
  const [isMobileVerb, setIsMobileVerb] = useState(false);
  const [motionStep, setMotionStep] = useState(0);
  const [activeFlowCard, setActiveFlowCard] = useState(0);
  const [heroCursorCard, setHeroCursorCard] = useState(0);
  const [heroCardBehind, setHeroCardBehind] = useState(false);
  const [animatedAmount, setAnimatedAmount] = useState(settlementAmounts[0]);
  const [activePayCase, setActivePayCase] = useState(0);
  const [activeReceiveCase, setActiveReceiveCase] = useState(0);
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
      const mobile = window.matchMedia("(max-width: 820px)").matches;
      const nextVerb = Math.min(paymentVerbs.length - 1, Math.floor(progress * paymentVerbs.length));
      const nextMobileStep = Math.min(3, Math.floor(progress * 4));
      setIsMobileVerb((current) => current === mobile ? current : mobile);
      setActiveVerb((current) => current === nextVerb ? current : nextVerb);
      setMobileVerbStep((current) => current === nextMobileStep ? current : nextMobileStep);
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
            <Link href="/what-we-settle">What we pay</Link>
            <a href="#who-its-for">Who it&apos;s for</a>
            <a href="#how-it-works">How it works</a>
          </div>
        </nav>
        <div className="header-actions">
          <a className="button button-dark small" href={WHATSAPP_RATE_URL}>Get Started</a>
          <button className="menu-toggle" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav">
            <Link href="/what-we-settle" onClick={() => setMobileOpen(false)}>What we pay <Arrow /></Link>
            <a href="#who-its-for" onClick={() => setMobileOpen(false)}>Who it&apos;s for <Arrow /></a>
            <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How it works <Arrow /></a>
            <a href={WHATSAPP_RATE_URL} onClick={() => setMobileOpen(false)}>Get Started <Arrow /></a>
          </nav>
        )}
      </header>

      <section className="hero" onPointerMove={moveHeroCard} onPointerLeave={resetHeroCard}>
        <p className="eyebrow hero-layer hero-spin-eyebrow">BUSINESS PAYMENTS, DONE FOR YOU</p>
        <h1 className="hero-layer hero-spin-heading" aria-label="Stuck payments settled easily">
          <span className="hero-spin-word">STUCK</span>{" "}
          <span className="hero-spin-word">PAYMENTS</span><br />
          <span className="hero-spin-word">SETTLED</span>{" "}
          <span className="hero-spin-word">EASILY</span>
        </h1>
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
        <p className="hero-copy hero-layer hero-spin-copy">The one your bank won&apos;t make and your app can&apos;t finish - local or cross-border, sent or collected. Settled straight to the destination, with proof it landed.</p>
        <div className="button-row hero-layer">
          <a className="button button-dark" href={WHATSAPP_RATE_URL}>GET STARTED</a>
          <Link className="button button-light" href="/what-we-settle">See what we SETTLE</Link>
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
          <p className="eyebrow">THE BARREL WAY</p>
          <h2>A NEW WAY TO</h2>
          <div className="verb-stage" aria-live="polite">
            {paymentVerbs.map((verb, index) => (
              <span
                className={`${activeVerb === index ? "is-active" : ""} ${mobileVerbStep >= index ? "is-stacked" : ""}`}
                key={verb}
                aria-hidden={isMobileVerb ? mobileVerbStep < index : activeVerb !== index}
              >
                {verb}
              </span>
            ))}
            <span
              className={`mobile-directly-word ${mobileVerbStep >= 3 ? "is-stacked" : ""}`}
              aria-hidden={!isMobileVerb || mobileVerbStep < 3}
            >
              DIRECTLY
            </span>
          </div>
          <div className="verb-progress" aria-hidden="true">
            {paymentVerbs.map((verb, index) => (
              <i className={`${activeVerb === index ? "is-active" : ""} ${mobileVerbStep === index ? "is-mobile-active" : ""}`} key={verb} />
            ))}
            <i className={`mobile-directly-progress ${mobileVerbStep === 3 ? "is-mobile-active" : ""}`} />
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
            <span>01-DIRECT</span>
            <h3>Goes straight to who you&apos;re paying.</h3>
            <p>No middleman or app in between. It reaches the supplier, the vendor, the business you&apos;re actually paying - and you get proof they got it, without converting twice or moving money around.</p>
          </article>
          <article className="feature-card green">
            <span>02-UNSTUCK</span>
            <h3>For the payments that won&apos;t go through.</h3>
            <p>Too small, too far, too slow for a bank to bother with. The ones that bounce, or sit for days. We get them there - properly, and on record.</p>
          </article>
          <article className="feature-card cream">
            <span>03-FLEXIBLE</span>
            <h3>Pay with what you&apos;ve got.</h3>
            <p>Whatever you&apos;re holding, we take it as-is and settle the rest behind the scenes. No wallet, nothing sitting with us - just delivery to the destination, with proof.</p>
          </article>
        </div>
        <div className="settlement-divider" aria-hidden="true">
          <span />
        </div>
        <div className="account-copy">
          <p className="eyebrow">PROOF, NOT A STATUS BAR</p>
          <h2>You&apos;ll see it<br />land directly</h2>
          <p>Every payment comes back with proof the destination received it - a real record you can keep, or forward to the supplier you paid. Not a &quot;sent&quot; screen.</p>
          <a href={WHATSAPP_RATE_URL}>Get started <Arrow /></a>
        </div>
        <div className="settlement-orbit" aria-label="Animated settlement options">
          <div className="settlement-evidence-stack" role="img" aria-label="Three overlapping paper records showing a completed supplier payment">
            <article className="evidence-paper evidence-instruction" aria-hidden="true">
              <div className="evidence-paper-head"><b>barrel.</b><span>PAYMENT INSTRUCTION</span></div>
              <small>REFERENCE</small><strong>BRL-206-00142</strong>
              <div className="evidence-lines"><i /><i /><i /></div>
              <p>Supplier invoice<br /><b>INV-0000</b></p>
              <footer><span>FUNDED</span><b>13 AUG 2026</b></footer>
            </article>
            <article className="evidence-paper evidence-receipt" aria-hidden="true">
              <div className="evidence-paper-head"><b>DESTINATION</b><span>RECEIPT</span></div>
              <small>RECEIVED BY</small><strong>EXAMPLE TRADING CO.</strong>
              <div className="evidence-amount"><span>$4,650.00</span><small>USD</small></div>
              <div className="evidence-stamp">RECEIVED</div>
              <footer><span>ACCOUNT</span><b>•••• 0000</b></footer>
            </article>
            <article className="evidence-paper evidence-proof" aria-hidden="true">
              <div className="evidence-paper-head"><b>barrel.</b><span>PROOF OF SETTLEMENT</span></div>
              <div className="evidence-status"><i>✓</i><span>PAYMENT SETTLED</span></div>
              <small>AMOUNT RECEIVED</small>
              <div className="evidence-amount"><span>$4,650.00</span><small>USD</small></div>
              <dl><div><dt>PAID TO</dt><dd>Example Trading Co.</dd></div><div><dt>DATE</dt><dd>14 Aug 2026</dd></div></dl>
              <footer><span>DIRECT TO DESTINATION</span><b>PROOF READY</b></footer>
            </article>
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
            <span>For Freelancers</span>
          </div>
          <p className="eyebrow">FUND IT YOUR WAY</p>
          <h2>Skip the conversion costs.</h2>
          <p>Whatever you&apos;re holding, fund it as-is. No selling it off first, no round-trip, no hidden spread stacked on top. What we quote is what you fund - one number, agreed before anything moves.</p>
        </div>
      </section>

      <div className="corridor-strip" aria-label="Payment corridors we cover">
        <div className="corridor-label"><span /> CORRIDORS WE COVER</div>
        <div className="corridor-window">
          <div className="corridor-track">
            {[0, 1].map((copy) => (
              <div className="corridor-set" aria-hidden={copy === 1} key={copy}>
                {paymentCorridors.map((corridor) => (
                  <div className="corridor-item" key={`${copy}-${corridor.from}-${corridor.to}`}>
                    <span>{corridor.from}</span>
                    <b>{corridor.code}</b>
                    <span>{corridor.to}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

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
          <p className="steps-intro">Send it, fund it, done. No account, no wallet, every payment on record.</p>
          <ol className="payment-steps">
            <li>
              <strong><span>01</span> Send it over</strong>
              <p>The invoice or fee, over WhatsApp. We quote one all-in rate.</p>
            </li>
            <li>
              <strong><span>02</span> Fund it</strong>
              <p>Whatever you&apos;re holding, fund it as-is. No wallet, no balance.</p>
            </li>
            <li>
              <strong><span>03</span> We pay and send proof</strong>
              <p>Straight to the supplier or vendor. Proof the moment it lands.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="business-cases" id="who-its-for" aria-labelledby="business-cases-title">
        <span className="section-anchor" id="what-we-settle" aria-hidden="true" />
        <div className="business-cases-heading">
          <p className="eyebrow">BUILT FOR GLOBAL BUSINESSES</p>
          <h2 id="business-cases-title">The payments that<br />have to get through.</h2>
          <p>Whether you&apos;re paying or getting paid, the money reaches the right place - directly, with proof.</p>
        </div>

        <div className="business-case-grid">
          {([
            { key: "pay" as const, label: "PAY", active: activePayCase, setActive: setActivePayCase },
            { key: "receive" as const, label: "RECEIVE", active: activeReceiveCase, setActive: setActiveReceiveCase },
          ]).map((group) => {
            const cases = businessPaymentCases[group.key];
            const selected = cases[group.active];
            return (
              <article className={`business-case-card business-case-${group.key}`} key={group.key}>
                <div className="business-card-topline">
                  <span>{group.label}</span>
                  <small><span className="mobile-tap-hint">TAP A PAYMENT TYPE · </span>0{group.active + 1} / 03</small>
                </div>
                <div className="business-tabs" role="tablist" aria-label={`${group.label} payment cases`}>
                  {cases.map((item, index) => (
                    <button
                      className={index === group.active ? "is-active" : ""}
                      type="button"
                      role="tab"
                      aria-selected={index === group.active}
                      aria-controls={`${group.key}-case-panel`}
                      onClick={() => group.setActive(index)}
                      key={item.title}
                    >
                      <span>0{index + 1}</span>{item.title}
                    </button>
                  ))}
                </div>
                <div className="business-case-panel" id={`${group.key}-case-panel`} role="tabpanel">
                <div className="business-illustration" key={`${group.key}-${group.active}`}>
                  <img src={selected.illustration} alt={selected.illustrationAlt} />
                  <div className="proof-pill"><span>✓</span> {selected.proofLabel}</div>
                </div>
                <p className="business-case-description" aria-live="polite">{selected.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="business-cases-cta">
          <a className="button button-green" href={WHATSAPP_RATE_URL}>Get started</a>
          <p>Don&apos;t see yours? Send it anyway - we&apos;ll tell you fast, either way.</p>
        </div>
      </section>

      <section className="security">
        <div className="lock" aria-hidden="true"><span /></div>
        <h2>WE NEVER HOLD <br />YOUR MONEY</h2>
        <p>Barrel holds no wallet and no balance. Your money moves through and out - there&apos;s nothing sitting with us to freeze, lose, or breach.</p>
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
            <article><b>Privacy by design</b><p>Secure infrastructure and resilient controls.</p></article>
            <article><b>KYB & AML protection</b><p>Verification and screening at every layer.</p></article>
            <article><b>Registered and traceable</b><p>Through a FINTRAC-registered MSB, on record end to end.</p></article>
          </div>
        </div>
      </section>

      <section className="final-cta" id="start">
        <h2>WHAT&apos;S STUCK?<br />SEND IT.</h2>
        <div className="button-row">
          <a className="button button-dark" href={WHATSAPP_RATE_URL}>Get Started</a>
          <Link className="button button-light" href="/what-we-settle">See what we settle</Link>
        </div>
      </section>

      <footer className="wwp-footer" id="resources">
        <div className="wwp-footer-top">
          <Link className="footer-brand wwp-footer-brand" href="/">barrel<span>●</span></Link>
          <nav aria-label="Footer navigation">
            <Link href="/what-we-settle">What we pay</Link>
            <a href="#who-its-for">Who it&apos;s for</a>
            <a href="#how-it-works">How it works</a>
            <a href={WHATSAPP_RATE_URL}>Get Started</a>
          </nav>
        </div>
        <p>We settle payments others can&apos;t.</p>
        <small>Barrel Technologies operates through a Canadian money services business registered with FINTRAC using MSB registration C10001493. Figures cited reflect industry data on cross-border payments and are provided for context. Barrel is a service for moving foreign currency; it is not a bank.</small>
        <div><span>© 2026 Barrel Technology Ltd</span><a href="#">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
