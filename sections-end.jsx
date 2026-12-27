/* ============ Gallery, Pricing, FAQ, Final CTA, Footer ============ */

function Gallery() {
  const cards = [
  { src: "assets/app-store/iphone-home.jpg", alt: "Medicyn Home screen on iPhone" },
  { src: "assets/app-store/ipad-home.jpg", w: 1050, alt: "Medicyn Home screen on iPad, with sidebar" },
  { src: "assets/app-store/iphone-records.jpg", alt: "Records screen with eight record types" },
  { src: "assets/app-store/iphone-medication.jpg", alt: "Medication details in dark mode" },
  { src: "assets/app-store/iphone-appointments.jpg", alt: "Appointments with a reminder set" },
  { src: "assets/app-store/iphone-emergency.jpg", alt: "Emergency card with severe allergies and conditions" },
  { src: "assets/app-store/iphone-analytics.jpg", alt: "Health analytics with doctor visits and adherence" }];


  const trackRef = React.useRef(null);

  // Arrow buttons move the row by roughly one screen; touch users just swipe
  const move = (direction) => {
    const track = trackRef.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * track.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section className="section gallery">
      <div className="container gallery-head">
        <h2 className="h-2">Crafted for everyday use.</h2>
        <div className="gallery-nav">
          <button onClick={() => move(-1)} aria-label="Previous screenshots" className="flip">{Icons.arrow}</button>
          <button onClick={() => move(1)} aria-label="Next screenshots">{Icons.arrow}</button>
        </div>
      </div>
      {/* tabIndex lets keyboard users scroll the row with the arrow keys */}
      <div className="gallery-track" ref={trackRef} tabIndex="0" role="region" aria-label="App screenshots">
        {cards.map((c) =>
        /* width/height reserve the right space before each image loads */
        <img className="gallery-shot" key={c.src} src={c.src} alt={c.alt} width={c.w || 644} height="1400" loading="lazy" />
        )}
      </div>
    </section>);

}

function Pricing() {
  return (
    <section className="section section-major pricing" id="pricing">
      <div className="container">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 className="h-1">
              Pay once. <em>Use forever.</em>
            </h2>
            <p className="lede" style={{ margin: "24px auto 0" }}>No subscriptions. No tiers. No upsells. A one-time fee for unlimited access to every current and future feature.


            </p>
          </div>
        </Reveal>
        <Reveal>
          <div className="pricing-card">
            <div className="pricing-tag">
              Lifetime access
            </div>
            <div className="pricing-price">
              $9.99
            </div>
            <div className="pricing-trial">14-day free trial. Then a one-time payment via Apple ID.</div>
            <ul className="pricing-includes">
              <li><span className="check">{Icons.check}</span> All record types & smart features</li>
              <li><span className="check">{Icons.check}</span> Up to 6 family profiles</li>
              <li><span className="check">{Icons.check}</span> Family Sharing supported</li>
              <li><span className="check">{Icons.check}</span> Scan & OCR, plus Scan to Fill</li>
              <li><span className="check">{Icons.check}</span> In-built analytics & smart search</li>
              <li><span className="check">{Icons.check}</span> Auto-populated Emergency card</li>
              <li><span className="check">{Icons.check}</span> All future updates included</li>
            </ul>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
              <AppStoreBadge url={APP_STORE_URL} />
            </div>
            <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 24 }}>
              Switching devices? Use "Restore Purchases" to reactivate Lifetime Access.
            </div>
          </div>
        </Reveal>
      </div>
    </section>);

}

function FAQ() {
  const items = [
  {
    q: "Does Medicyn really keep all data on-device?",
    a: "Yes. Your records are stored on your iPhone or iPad. Nothing is sent to a server, no account is ever created, and there's no analytics or telemetry. The one exception is iCloud Backup, which is off by default. If you turn it on, backups are encrypted with a passphrase you choose and stored in your own iCloud Drive. You can check the rest yourself: the app works the same in Airplane Mode."
  },
  {
    q: "What happens if I lose or replace my phone?",
    a: "Export a backup before you switch, optionally protected with a passphrase, or turn on encrypted iCloud Backup. When you install Medicyn on your new device, import the backup to restore everything. Your purchase is tied to your Apple ID, so 'Restore Purchases' brings back Lifetime Access automatically."
  },
  {
    q: "How does the scan & OCR feature work?",
    a: "Open the camera in Medicyn, point it at a prescription, lab report, or any document. The app automatically detects edges, corrects perspective, and extracts text — all using on-device machine learning. The extracted text is fully searchable across all your records."
  },
  {
    q: "What is Scan to Fill?",
    a: "Scan a prescription or report and Medicyn pre-fills the form using Apple's on-device model. It only fills fields you haven't typed yet. It requires Apple Intelligence, and on devices that don't support it, the option stays hidden."
  },
  {
    q: "Does Medicyn work on iPad?",
    a: "Yes. On iPad, Medicyn shows a sidebar, with records beside their details and two-column dashboards. Each device keeps its own records, so use a backup to move them between devices."
  },
  {
    q: "Can I share my records with my doctor?",
    a: "Yes. You can share individual records or use the Emergency Card to share critical information instantly. Sharing happens through standard iOS share sheets — you choose where it goes and what's included."
  },
  {
    q: "How many family members can I add?",
    a: "Up to six. Each family profile is fully separate — separate records, separate timelines, separate emergency cards. One purchase covers your whole household."
  },
  {
    q: "Is there a subscription?",
    a: "No. After a 14-day free trial, you pay a small one-time fee through your Apple ID and you're done. No subscriptions, no ads, no surprise charges. All future features are included."
  }];


  const [open, setOpen] = React.useState(0);

  return (
    <section className="section" id="faq" style={{ background: "var(--bg)" }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 className="h-2">
              Questions, answered.
            </h2>
          </div>
        </Reveal>
        <Reveal>
          <div className="faq-list">
            {items.map((item, i) =>
            <div className={`faq-item ${open === i ? "open" : ""}`} key={i}>
                <h3>
                  {/* aria-expanded tells screen readers whether the answer is showing */}
                  <button className="faq-question" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span>{item.q}</span>
                    <span className="faq-toggle">{Icons.plus}</span>
                  </button>
                </h3>
                <div className="faq-answer" id={`faq-${i}`}>
                  <div className="faq-answer-inner">{item.a}</div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>);

}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <Reveal>
          <h2 className="h-1">
            Take your health back.
          </h2>
          <p className="lede">
            Try everything free for 14 days. If you keep it, pay $9.99 once.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <AppStoreBadge url={APP_STORE_URL} light />
          </div>
        </Reveal>
      </div>
    </section>);

}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo-row">
              <img src="assets/logo.png" alt="" />
              <span>Medicyn</span>
            </div>
            <p>A private, on-device health records vault for iPhone and iPad. No accounts. No tracking.</p>
          </div>
          <div className="footer-col">
            <h5>Product</h5>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Legal</h5>
            <ul>
              <li><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Terms of Use</a></li>
              <li><a href="https://sable-banana-3d7.notion.site/Medicyn-Privacy-Policy-32a3f8dd0255805fbc15c660ed7789d8" target="_blank" rel="noopener">Privacy policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Medicyn. All rights reserved.</span>
          <span>Made with care for your health. Built in 🇨🇦</span>
        </div>
      </div>
    </footer>);

}

window.Gallery = Gallery;
window.Pricing = Pricing;
window.FAQ = FAQ;
window.FinalCTA = FinalCTA;
window.Footer = Footer;