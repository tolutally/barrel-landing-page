import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_RATE_URL } from "../links";
import SettleHeader from "./SettleHeader";

export const metadata: Metadata = {
  title: "Barrel - We settle payments others can't.",
  description: "Barrel is the ultimate foreign payments concierge, making it easy to pay suppliers, manufacturers, schools, and hospital bills abroad. Fund in whatever you hold, we pay directly.",
};

type SettlementReason = {
  group?: "PAY" | "RECEIVE";
  eyebrow: string;
  title: string;
  copy: string;
  src?: string;
  webm?: string;
  poster?: string;
  image?: string;
  imageAlt?: string;
};

const settlementReasons: SettlementReason[] = [
  {
    group: "PAY",
    eyebrow: "SUPPLIERS & IMPORTS",
    title: "Pay the factory, against the bill.",
    copy: "Send the proforma or invoice. We settle your manufacturer directly, in the currency they asked for, with a reference they can match to their books.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f76dd283b2493293372cf_03%20-%20Pay%20Out%20Globally%201080x1080-transcode.mp4",
  },
  {
    group: "RECEIVE",
    eyebrow: "A CLIENT ABROAD WHO OWES YOU",
    title: "Get paid, without chasing.",
    copy: "Send your client a Barrel bill. We collect it and settle the money to you, with proof it came through.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f791854fd0c83a828c1e4_06%20-%20Payout%20Links%201080x1080-transcode.mp4",
  },
  {
    group: "PAY",
    eyebrow: "VENDORS & CONTRACTORS",
    title: "Settle the account in one go.",
    copy: "Pay the overseas agency, contractor, or vendor straight to the account on their invoice - without routing money through another person.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f8f0bb0c3cccf69db7ae9_04%20-%20Virtual%20accounts%201080x1080-transcode.mp4",
    webm: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f8f0bb0c3cccf69db7ae9_04%20-%20Virtual%20accounts%201080x1080-transcode.webm",
    poster: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f8f0bb0c3cccf69db7ae9_04%20-%20Virtual%20accounts%201080x1080-poster-00001.jpg",
  },
  {
    group: "RECEIVE",
    eyebrow: "A PAYMENT THAT WOULDN'T COMPLETE",
    title: "Finish the one that failed.",
    copy: "A customer tried to pay and couldn't. Send it to us and we complete it, then settle to you.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F68355ebed510e5a3ac74f70b_05%20-%20Bulk%20Payouts%201080x1080_V2-transcode.mp4",
  },
];

const useCases = [
  ["Not a wallet", "We don't hold your money or run a balance for you. Each payment you send is funded for that payment only - it moves through and straight out to the destination. There's nothing sitting with us to freeze, lose, or breach."],
  ["Not a bank", "We don't take deposits, offer accounts, or lend. Barrel settles a specific payment you ask us to make, sends proof, and that's the end of it. For anything a bank does, you still use your bank - we just handle the payment it won't."],
  ["Not a middleman", "Your money never goes to a person who then passes it on. It goes to the account on the invoice - the supplier, the vendor, the business itself - so there's no extra hop where a payment can stall, go missing, or land somewhere it shouldn't."],
  ["Not everywhere - yet", "Some routes we don't serve, and some we're still building. Rather than take a payment we can't finish, we'll tell you straight before you fund a thing. Send yours and we'll say yes or no, fast."],
];

const platformComparison = [
  ["Open an account", "Send us the payment"],
  ["Fund and hold money in a wallet", "Fund the payment, your money not tied down"],
  ["Pick the rails yourself", "We find the route"],
  ["Watch a status screen", "We keep you posted"],
  ["Chase it when it fails", "We finish it"],
  ["Reconcile it yourself", "Proof, sent to you"],
];

const heatPoints = [
  ["15%", "34%"], ["19%", "41%"], ["22%", "54%"], ["25%", "65%"],
  ["29%", "75%"], ["39%", "30%"], ["43%", "25%"], ["47%", "34%"],
  ["45%", "47%"], ["48%", "58%"], ["51%", "69%"], ["55%", "35%"],
  ["58%", "46%"], ["61%", "57%"], ["64%", "39%"], ["67%", "51%"],
  ["70%", "31%"], ["73%", "43%"], ["76%", "52%"], ["79%", "38%"],
  ["82%", "59%"], ["86%", "70%"], ["88%", "77%"], ["34%", "60%"],
  ["41%", "71%"], ["57%", "76%"], ["68%", "70%"], ["91%", "51%"],
];

const mapLocations = [
  ["TORONTO", "18%", "28%"], ["NEW YORK", "24%", "39%"],
  ["SÃO PAULO", "31%", "71%"], ["LAGOS", "46%", "58%"],
  ["LONDON", "46%", "27%"], ["DUBAI", "58%", "45%"],
  ["GUANGZHOU", "75%", "40%"], ["ISTANBUL", "54%", "32%"],
  ["NAIROBI", "53%", "62%"], ["SINGAPORE", "79%", "61%"],
];

export default function WhatWePayPage() {
  return (
    <main className="wwp-page">
      <SettleHeader />

      <section className="wwp-hero">
        <video muted autoPlay loop playsInline aria-hidden="true">
          <source src="https://develop--due-js-webflow.vercel.app/videos/locations-globe.mp4" type="video/mp4" />
        </video>
        <div className="wwp-hero-grid" aria-hidden="true" />
        <p className="wwp-kicker">WHAT WE PAY</p>
        <h1>Too slow, too small, too far.</h1>
        <p className="wwp-lede">The payments that stall or bounce - the ones your bank won&apos;t take, sending or receiving. Send yours over; we settle it, straight to the destination, with proof.</p>
        <div className="wwp-actions">
          <a href={WHATSAPP_RATE_URL}>Get Started <span>↗</span></a>
          <a href="#payments">Explore payments <span>↓</span></a>
        </div>
      </section>

      <section className="wwp-intro">
        <p className="wwp-kicker">DIRECT TO DESTINATION</p>
        <h2>Obligations first.<br />Transfers second.</h2>
        <p>A transfer app is finished when money reaches a person. Barrel is finished when the supplier, the vendor, the business you&apos;re paying has actually got it - or when the money you&apos;re owed has reached you.</p>
        <div className="wwp-intro-currencies" aria-label="Currencies supported by the Barrel network">
          <div className="wwp-currency-card card-usdt"><small>TETHER</small><strong>₮</strong><span>USDT</span></div>
          <div className="wwp-currency-card card-gbp"><small>POUND</small><strong>£</strong><span>GBP</span></div>
          <div className="wwp-currency-card card-usd"><small>DOLLAR</small><strong>$</strong><span>USD</span></div>
          <div className="wwp-currency-card card-ngn"><small>NAIRA</small><strong>₦</strong><span>NGN</span></div>
        </div>
      </section>

      <section className="wwp-products" id="payments">
        <div className="wwp-products-heading">
          <p className="wwp-kicker">THE PAYMENTS WE HANDLE</p>
          <h2>Four reasons<br />to call Barrel.</h2>
        </div>
        {settlementReasons.map((item, index) => (
          <article className={`wwp-product reason-${index + 1} ${index % 2 ? "is-reverse" : ""}`} key={item.title}>
            <div className="wwp-product-media">
              {item.image ? (
                <img src={item.image} alt={item.imageAlt ?? ""} />
              ) : (
                <video muted autoPlay loop playsInline poster={item.poster}>
                  {item.webm && <source src={item.webm} type="video/webm" />}
                  {item.src && <source src={item.src} type="video/mp4" />}
                </video>
              )}
              <span>0{index + 1}</span>
            </div>
            <div className="wwp-product-copy">
              {item.group && <p className="wwp-product-group">— {item.group} —</p>}
              <p className="wwp-kicker">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <a href={WHATSAPP_RATE_URL}>Send yours <span>↗</span></a>
            </div>
          </article>
        ))}
      </section>

      <section className="wwp-cases" id="who">
        <div className="wwp-cases-heading">
          <p className="wwp-kicker">WHAT BARREL ISN&apos;T</p>
          <h2>We do one thing.<br />Here&apos;s what we don&apos;t.</h2>
        </div>
        <div className="wwp-case-list">
          {useCases.map(([title, copy], index) => (
            <details open={index === 0} key={title}>
              <summary><span>0{index + 1}</span>{title}<b>+</b></summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wwp-comparison" id="process">
        <div className="wwp-comparison-heading">
          <p className="wwp-kicker">WHY BARREL, NOT A PLATFORM</p>
          <h2>One instruction in.<br />One settled payment out.</h2>
          <p>Every other option gives you the tools. Barrel does the work and hands you proof it&apos;s done.</p>
        </div>
        <div className="wwp-comparison-table">
          <div className="wwp-comparison-row wwp-comparison-header">
            <span>OTHER PLATFORMS</span>
            <span>THE BARREL WAY</span>
          </div>
          {platformComparison.map(([platform, barrel], index) => (
            <div className="wwp-comparison-row" key={platform}>
              <div><small>0{index + 1}</small><span>{platform}</span></div>
              <div><i>✓</i><strong>{barrel}</strong></div>
            </div>
          ))}
        </div>
      </section>

      <section className="wwp-coverage">
        <div>
          <p className="wwp-kicker">CURRENCIES & CORRIDORS</p>
          <h2>We go where the obligation goes.</h2>
          <p>USD, EUR, GBP, CAD, CNY, AED, TRY and more—plus corridors ordinary consumer apps often stop short of serving.</p>
        </div>
        <div className="wwp-map">
          <img src="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/6980b5777b151f64caf682c4_due-coverage-map.svg" alt="" />
          <div
            className="wwp-heat"
            aria-hidden="true"
            style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}
          >
            {heatPoints.map(([left, top], index) => (
              <i
                key={`${left}-${top}`}
                style={{
                  position: "absolute",
                  display: "block",
                  left,
                  top,
                  width: index % 3 === 2 ? 5 : 8,
                  height: index % 3 === 2 ? 5 : 8,
                  borderRadius: "50%",
                  background: "#d8ee62",
                  boxShadow: "0 0 0 7px rgba(216,238,98,.16), 0 0 24px 9px rgba(216,238,98,.42)",
                  animation: `map-pulse 2.8s ease-in-out ${-(index % 5) * 0.45}s infinite`,
                }}
              />
            ))}
          </div>
          {mapLocations.map(([label, left, top]) => (
            <span
              className="map-point"
              key={label}
              style={{
                position: "absolute",
                zIndex: 3,
                left,
                top,
                padding: "7px 10px",
                borderRadius: 999,
                color: "#111311",
                background: "#d8ee62",
                fontSize: 8,
                fontWeight: 800,
                letterSpacing: ".08em",
                boxShadow: "0 0 0 8px rgba(216,238,98,.14)",
              }}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="wwp-currency-row">
          {["NGN", "USDT", "USD", "GBP", "EUR", "CAD", "CNY", "AED"].map(item => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="wwp-security">
        <p className="wwp-kicker">SECURITY</p>
        <h2>Nothing held.<br />Everything traceable.</h2>
        <div className="wwp-security-media">
          <video muted autoPlay loop playsInline poster="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d5c4327b7927acd9366bc_Security-video-poster-00001.jpg">
            <source src="https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c/651d5c4327b7927acd9366bc_Security-video-transcode.mp4" type="video/mp4" />
          </video>
          <video className="wwp-fingerprint" muted autoPlay loop playsInline aria-hidden="true">
            <source src="https://due-js-webflow.vercel.app/videos/finger-print.webm" type="video/webm" />
          </video>
          <div>
            <article><b>Nothing held</b><p>No wallet, no stored balance, nothing sitting with Barrel.</p></article>
            <article><b>Screened both ways</b><p>Payer and destination checked before the payment moves.</p></article>
            <article><b>Registered & traceable</b><p>Settled through a FINTRAC-registered Canadian MSB.</p></article>
          </div>
        </div>
      </section>

      <section className="wwp-faq">
        <p className="wwp-kicker">FAQ</p>
        <h2>Before you start.</h2>
        {[
          ["What can Barrel settle?", "Supplier and import invoices, overseas and local vendors and contractors, and money owed to you by clients or customers. We also handle school fees, medical costs, and other one-off payments that have to reach a business or institution directly."],
          ["How do I start?", "Send the bill or invoice over WhatsApp or email. We check the destination and the details, then quote one all-in number before anything moves."],
          ["Can I fund with USDT?", "Yes. USDT is one way to fund a specific payment - it comes in, it goes straight out to the destination. Barrel doesn't give you a wallet or hold a balance."],
          ["What happens after payment?", "Once the destination receives the funds, we send you proof - a record of the completed settlement you can keep, or forward to whoever you paid."],
          ["Can you help me get paid, not just pay?", "Yes. If a client or customer owes you and the payment won't come through, send us the details and we'll collect it and settle the money to you, with proof."],
          ["Do you serve my corridor?", "Some routes we serve, some we don't yet. Send yours and we'll tell you straight - yes or no - before you fund anything."],
          ["Are you a bank?", "No. We don't take deposits, hold balances, or offer accounts. Barrel settles specific payments you ask us to make. Your money moves through and out - nothing sits with us."],
        ].map(([q, a], index) => (
          <details key={q} open={index === 0}>
            <summary>{q}<span>+</span></summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="wwp-closing">
        <p>WHAT&apos;S STUCK?</p>
        <h2>Send it.</h2>
        <a href={WHATSAPP_RATE_URL}>Get Started <span>↗</span></a>
      </section>

      <footer className="wwp-footer">
        <div className="wwp-footer-top">
          <Link className="footer-brand wwp-footer-brand" href="/">barrel<span>●</span></Link>
          <nav><a href="#payments">What we pay</a><a href="#who">Who it&apos;s for</a><a href="#process">How it works</a></nav>
        </div>
        <p>We settle payments others can&apos;t.</p>
        <small>Barrel Technologies operates through a Canadian money services business registered with FINTRAC using MSB registration C10001493. Barrel is not a bank.</small>
        <div><span>© 2026 Barrel Technology Ltd</span><Link href="/">Back home ↑</Link></div>
      </footer>
    </main>
  );
}
