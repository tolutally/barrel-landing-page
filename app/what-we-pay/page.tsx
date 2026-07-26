import type { Metadata } from "next";
import { WHATSAPP_RATE_URL } from "../links";

export const metadata: Metadata = {
  title: "Barrel - Make complex payments easily",
  description: "Barrel is the ultimate foreign payments concierge, making it easy to pay suppliers, manufacturers, schools, and hospital bills abroad. Fund in whatever you hold, we pay directly.",
};

const productVideos = [
  {
    eyebrow: "SUPPLIERS & IMPORTS",
    title: "Pay the factory, against the invoice.",
    copy: "Send the proforma or invoice. We settle your manufacturer directly, in the currency they requested, with a reference they can reconcile.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f76dd283b2493293372cf_03%20-%20Pay%20Out%20Globally%201080x1080-transcode.mp4",
  },
  {
    eyebrow: "VENDORS & CONTRACTORS",
    title: "Settle the business account in one hop.",
    copy: "Pay the overseas agency, contractor, or vendor straight to the account on their invoice—without routing money through another person.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f8f0bb0c3cccf69db7ae9_04%20-%20Virtual%20accounts%201080x1080-transcode.mp4",
    webm: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f8f0bb0c3cccf69db7ae9_04%20-%20Virtual%20accounts%201080x1080-transcode.webm",
    poster: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f8f0bb0c3cccf69db7ae9_04%20-%20Virtual%20accounts%201080x1080-poster-00001.jpg",
  },
  {
    eyebrow: "SCHOOL FEES",
    title: "Put the student reference on the payment.",
    copy: "We pay the university directly, in your child’s name, through the destination and currency the school accepts.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F682f791854fd0c83a828c1e4_06%20-%20Payout%20Links%201080x1080-transcode.mp4",
  },
  {
    eyebrow: "MEDICAL PAYMENTS",
    title: "Settle the hospital before the appointment.",
    copy: "Send the treatment invoice or deposit request. We pay the institution against its reference and send proof when it lands.",
    src: "https://cdn.prod.website-files.com/65035c417fe69396bd8c0d5c%2F68355ebed510e5a3ac74f70b_05%20-%20Bulk%20Payouts%201080x1080_V2-transcode.mp4",
  },
];

const useCases = [
  ["Importers", "Factories, wholesalers, and suppliers paid in the currency and account shown on the invoice."],
  ["Growing businesses", "Overseas vendors, software partners, agencies, and contractors settled with a documented trail."],
  ["Parents & students", "Tuition and school fees paid to the institution with the correct student reference."],
  ["Patients & families", "Hospital deposits and treatment invoices paid directly when time and accuracy matter."],
  ["The unusual payment", "Workspace fees, registrations, subscriptions, and foreign obligations ordinary transfer apps cannot finish."],
];

const benefits = [
  ["01", "One all-in rate", "Know the complete funding amount before money moves."],
  ["02", "Fiat or Crypto", "Fund the specific payment with whichever you already hold — Naira, USD, Bitcoin, or USDT."],
  ["03", "No middleman", "The approved business or institution receives the payment directly."],
  ["04", "A human operator", "A real person stays with the instruction from quote to settlement."],
  ["05", "Proof when it lands", "Every completed payment ends with a confirmation you can keep."],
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
      <header className="wwp-header">
        <a className="wwp-brand" href="/">barrel<span>.</span></a>
        <nav>
          <a href="#payments">What we pay</a>
          <a href="#who">Who it&apos;s for</a>
          <a href="#process">How it works</a>
        </nav>
        <a className="wwp-rate" href={WHATSAPP_RATE_URL}>Get a Rate</a>
      </header>

      <section className="wwp-hero">
        <video muted autoPlay loop playsInline aria-hidden="true">
          <source src="https://develop--due-js-webflow.vercel.app/videos/locations-globe.mp4" type="video/mp4" />
        </video>
        <div className="wwp-hero-grid" aria-hidden="true" />
        <p className="wwp-kicker">WHAT WE PAY</p>
        <h1>The payment<br />your app can&apos;t make.</h1>
        <p className="wwp-lede">Send us the invoice, fee, or deposit. Fund it in naira or USDT. Barrel pays the approved destination directly and sends proof.</p>
        <div className="wwp-actions">
          <a href={WHATSAPP_RATE_URL}>Get a Rate <span>↗</span></a>
          <a href="#payments">Explore payments <span>↓</span></a>
        </div>
      </section>

      <section className="wwp-intro">
        <p className="wwp-kicker">DIRECT TO DESTINATION</p>
        <h2>Obligations first.<br />Transfers second.</h2>
        <p>A transfer app is finished when money reaches a person. Barrel is finished when the named school, hospital, supplier, or vendor has been paid against its own reference.</p>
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
          <h2>Four common reasons<br />to call Barrel.</h2>
        </div>
        {productVideos.map((item, index) => (
          <article className={`wwp-product ${index % 2 ? "is-reverse" : ""}`} key={item.title}>
            <div className="wwp-product-media">
              <video muted autoPlay loop playsInline poster={item.poster}>
                {item.webm && <source src={item.webm} type="video/webm" />}
                <source src={item.src} type="video/mp4" />
              </video>
              <span>0{index + 1}</span>
            </div>
            <div className="wwp-product-copy">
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
          <p className="wwp-kicker">BUILT FOR BUSINESSES AND INDIVIDUALS</p>
          <h2>Different obligations.<br />One direct route.</h2>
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

      <section className="wwp-benefits" id="process">
        <p className="wwp-kicker">WHY BARREL</p>
        <h2>Complex payment.<br />Simple instruction.</h2>
        <div className="wwp-benefit-grid">
          {benefits.map(([number, title, copy], index) => (
            <article className={`benefit-${index + 1}`} key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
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
        <h2>Before you send it.</h2>
        {[
          ["What can Barrel pay?", "Supplier and import invoices, overseas vendors and contractors, school fees, medical treatment costs, and other approved payments that must reach a business or institution directly."],
          ["How do I start?", "Send the bill or invoice over WhatsApp or email. We check the destination and details, then quote one all-in funding amount."],
          ["Can I fund with USDT?", "Yes. USDT is an inbound way to fund one specific payment. Barrel does not provide a wallet or hold a persistent balance."],
          ["What happens after payment?", "We send confirmation once the approved destination receives the funds, giving you a record of the completed settlement."],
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
        <a href={WHATSAPP_RATE_URL}>Get a Rate <span>↗</span></a>
      </section>

      <footer className="wwp-footer">
        <a className="footer-brand wwp-footer-brand" href="/">barrel<span>●</span></a>
        <p>Make complex payments easily.</p>
        <nav><a href="#payments">What we pay</a><a href="#who">Who it&apos;s for</a><a href="#process">How it works</a></nav>
        <small>Barrel Technologies operates through a Canadian money services business registered with FINTRAC using MSB registration C10001493. Barrel is not a bank.</small>
        <div><span>© 2026 Barrel Technology Ltd</span><a href="/">Back home ↑</a></div>
      </footer>
    </main>
  );
}
