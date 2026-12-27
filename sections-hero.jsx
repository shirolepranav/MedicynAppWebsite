/* ============ Sections: Nav, Hero ============ */

const APP_STORE_URL = "https://apps.apple.com/app/medicyn/id6760617881";

function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#top" className="nav-brand">
        <img src="assets/logo.png" alt="" style={{ width: "40px" }} />
        <span>Medicyn</span>
      </a>
      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#privacy">Privacy</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener" className="btn btn-primary">
          Download <span style={{ display: "inline-flex", width: 14, height: 14 }}>{Icons.arrow}</span>
        </a>
      </div>
    </nav>);

}

function Hero({ layout = "stacked" }) {
  const headline =
  <h1 className="serif h-display hero-headline" aria-label="Your health, on your phone. Only your phone.">
      <span className="hero-line stagger-line"><span className="line-inner">Your health,</span></span>
      <span className="hero-line stagger-line"><span className="line-inner">on your phone.</span></span>
      <span className="hero-line stagger-line"><span className="line-inner" style={{ fontStyle: "italic", color: "var(--teal)" }}>Only your phone.</span></span>
    </h1>;


  const copy =
  <div className="hero-copy">
      {headline}
      <p className="lede">A private vault for your family's medical history on iPhone and iPad. No accounts, no tracking. Nothing leaves your device unless you choose to share it or back it up.</p>
      <div className="hero-actions">
        <AppStoreBadge url={APP_STORE_URL} />
        <a href="#how" className="btn btn-ghost btn-large">
          See how it works
          <span style={{ display: "inline-flex", width: 14, height: 14 }}>{Icons.arrow}</span>
        </a>
      </div>
      <p className="hero-price">14-day free trial, then $9.99 once.</p>
    </div>;


  const phones = layout === "trio" ?
  <div className="hero-phones">
      <div style={{ transform: "translateY(40px)" }}>
        <Phone src="assets/screen-records-grid-dark.png" size="sm" />
      </div>
      <div>
        <Phone src="assets/screen-home.png" alt="Medicyn Home screen with active medications, ailments and recent records" loading="eager" size="md" />
      </div>
      <div style={{ transform: "translateY(40px)" }}>
        <Phone src="assets/screen-medication.png" size="sm" />
      </div>
    </div> :
  layout === "split" ?
  <div className="hero-phones" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
      <div className="phone-stack">
        <Phone src="assets/screen-records-dark.png" size="sm" className="phone-back" />
        <Phone src="assets/screen-home.png" alt="Medicyn Home screen with active medications, ailments and recent records" loading="eager" size="md" className="phone-front" />
      </div>
    </div> :

  <div className="hero-phones">
      <div className="phone-stack" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
        <Phone src="assets/screen-records-dark.png" size="sm" className="phone-back" />
        <Phone src="assets/screen-home.png" alt="Medicyn Home screen with active medications, ailments and recent records" loading="eager" size="md" className="phone-front" />
        <Phone src="assets/screen-medication.png" size="sm" className="phone-back-r" />
      </div>
    </div>;


  return (
    <section className={`hero hero-layout-${layout}`} id="top">
      <div className="hero-grain"></div>
      <div className="container hero-inner">
        {copy}
        {phones}
      </div>
    </section>);

}

window.Nav = Nav;
window.Hero = Hero;
window.APP_STORE_URL = APP_STORE_URL;
