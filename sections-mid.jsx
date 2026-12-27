/* ============ Privacy diagram, Story (sticky), Features ============ */

/* Shows where records live: on the device, with one optional path to iCloud */
function PrivacyDiagram() {
  return (
    <div className="flow">
      <div className="flow-device">
        <div className="flow-device-head">
          <span className="flow-icon">{Icons.lock}</span>
          <div>
            <h3>Your iPhone or iPad</h3>
            <p>Encrypted. Opens with Face ID or Touch ID.</p>
          </div>
        </div>
        <ul className="flow-records">
          <li>Medications</li>
          <li>Lab reports</li>
          <li>Allergies</li>
          <li>Appointments</li>
          <li>Documents</li>
        </ul>
      </div>
      <div className="flow-branches">
        <div className="flow-branch flow-branch-on">
          <p className="flow-note">Off by default. Encrypted with your passphrase.</p>
          <div className="flow-node">
            <h3>Your iCloud Drive</h3>
            <p>A backup only you can open.</p>
          </div>
        </div>
        <div className="flow-branch flow-branch-off">
          <p className="flow-note">No connection.</p>
          <div className="flow-node">
            <h3>Medicyn</h3>
            <p>We have no servers and receive nothing.</p>
          </div>
        </div>
      </div>
    </div>);

}

function Privacy() {
  return (
    <section className="section section-major manifesto" id="privacy">
      <div className="container">
        <div className="manifesto-layout">
          <Reveal>
            <h2 className="h-1">Your health is yours. We made sure it stays that way.</h2>
            <p className="lede">Most health apps treat your records as data to be moved, mined, and monetized. Medicyn keeps them on your device. Nothing leaves unless you share a record, export a backup, or turn on encrypted iCloud Backup.</p>
            <p className="manifesto-facts">No accounts, no ads, no third-party tracking. Works offline.</p>
          </Reveal>
          <Reveal>
            <PrivacyDiagram />
          </Reveal>
        </div>
      </div>
    </section>);

}

function Story() {
  const panels = [
  {
    title: "Your records, intelligently sorted.",
    body: "Medicyn understands what you've added. Track adherence. See illness frequency. Spot patterns. It's all analyzed on your device, to help you understand your own health.",
    phone: "assets/screen-analytics-1.png",
    alt: "Analytics screen with medication adherence and vaccination status"
  },
  {
    title: "Scan and digitize. In seconds.",
    body: "Point your camera at a prescription, a lab report, or a hospital discharge form. Medicyn auto-detects edges, corrects perspective, and extracts the text, so every word is searchable later.",
    phone: "assets/screen-feature-01.png",
    alt: "Add Document sheet with scan, files and photos options"
  },
  {
    title: "Emergency card, one tap away.",
    body: "Your card is auto-populated with active ailments, medications, allergies, and severity flags. It's the information first responders need, ready to share when seconds matter.",
    phone: "assets/screen-emergency-card.jpg",
    alt: "Emergency card with severe allergies and active conditions"
  },
  {
    title: "See how everything connects.",
    body: "Link medications and prescriptions to specific ailments. Log symptom or allergy episodes over time. Open a medication and you can see the condition it treats, instead of a pile of disconnected records.",
    phone: "assets/screen-linked-condition.jpg",
    alt: "Medication details for Metformin, linked to Type 2 Diabetes"
  }];


  const trackRef = React.useRef(null);
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.max(0, Math.min(1, -r.top / total));
      const idx = Math.min(panels.length - 1, Math.floor(progress * panels.length));
      setActive(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="story" id="how">
      <div className="story-track" ref={trackRef}>
        <div className="story-stage">
          <div className="story-text">
            {panels.map((p, i) =>
            <div className={`story-text-panel ${i === active ? "active" : ""}`} key={i}>
                <h2 className="h-2">{p.title}</h2>
                <p className="lede">{p.body}</p>
              </div>
            )}
          </div>
          <div className="story-phones">
            {panels.map((p, i) => {
              const cls = i === active ? "active" : i < active ? "exited" : "";
              return (
                <div className={`story-phone-wrap ${cls}`} key={i}>
                  <Phone src={p.phone} alt={p.alt} size="md" />
                </div>);

            })}
          </div>
        </div>
      </div>
      {/* Small screens: a plain list, each screenshot next to its own text */}
      <div className="story-mobile">
        {panels.map((p, i) =>
        <div className="story-mobile-item" key={i}>
            <h2 className="h-2">{p.title}</h2>
            <p className="lede">{p.body}</p>
            <Phone src={p.phone} alt={p.alt} size="md" />
          </div>
        )}
      </div>
    </section>);

}

/* ---- Small illustrations for the feature tiles (decorative, so hidden from screen readers) ---- */

function ScanVisual() {
  return (
    <div className="v-scan" aria-hidden="true">
      <div className="v-paper">
        <strong>Rx</strong>
        <i style={{ width: "80%" }}></i>
        <i style={{ width: "62%" }}></i>
        <i style={{ width: "72%" }}></i>
        <i style={{ width: "40%" }}></i>
      </div>
      <span className="v-arrow">{Icons.arrow}</span>
      <div className="v-form">
        <div className="filled"><small>Medication</small>Metformin 500mg</div>
        <div className="filled"><small>Frequency</small>Twice daily</div>
        <div><small>Notes, typed by you</small>Take with dinner</div>
      </div>
    </div>);

}

function VisitVisual() {
  const rows = ["Allergies", "Medications", "Conditions", "Recent reports"];
  return (
    <div className="v-visit" aria-hidden="true">
      {rows.map((r, i) =>
      <div className="v-visit-row" key={r}><span>{r}</span><i style={{ width: `${[34, 52, 44, 38][i]}%` }}></i></div>
      )}
      <div className="v-visit-questions"><span>Questions for the doctor</span><i></i><i></i></div>
    </div>);

}

function FamilyVisual() {
  return (
    <div className="v-family" aria-hidden="true">
      {["You", "Mum", "Dad", "Ana", "Leo", "Gran"].map((n) => <span key={n}>{n}</span>)}
    </div>);

}

function Features() {
  const recordTypes = [
  ["ailment", "Ailments"], ["pill", "Medications"], ["symptom", "Symptoms & reactions"],
  ["calendar", "Appointments"], ["prescription", "Prescriptions"], ["lab", "Lab reports"],
  ["surgery", "Surgeries"], ["allergy", "Allergies"], ["vaccine", "Vaccinations"], ["document", "Documents"]];

  const extras = [
  { title: "Reminders", body: "Medication and appointment alerts, all running locally." },
  { title: "Global search", body: "Find any record, including text inside scanned files." },
  { title: "Widgets & Siri", body: "Next Dose, Next Appointment and Today widgets, plus Siri and Shortcuts." },
  { title: "iPad layout", body: "A sidebar, with records beside their details and two-column dashboards." },
  { title: "Backup & restore", body: "Export a backup, with a passphrase if you like, or turn on encrypted iCloud Backup." },
  { title: "Scan & digitize", body: "Edge detection, perspective correction and text extraction." }];

  return (
    <section className="section" id="features">
      <div className="container">
        <Reveal>
          <h2 className="h-2 section-title">Less paperwork before, during and after the doctor.</h2>
        </Reveal>

        {/* Four headline features */}
        <div className="tiles">
          <Reveal className="tile tile-wide">
            <div className="tile-copy">
              <h3 className="h-3">Scan to Fill</h3>
              <p>Scan a prescription or report and the form fills itself in, using Apple's on-device model. Your own entries are never overwritten. Requires Apple Intelligence.</p>
            </div>
            <ScanVisual />
          </Reveal>
          <Reveal className="tile tile-dark">
            <div className="tile-copy">
              <h3 className="h-3">Emergency card</h3>
              <p>Severe allergies, conditions and medications on one card.</p>
            </div>
            <img className="tile-shot" src="assets/crop-emergency.jpg" alt="Emergency card listing a severe penicillin allergy and active conditions" loading="lazy" />
          </Reveal>
          <Reveal className="tile">
            <div className="tile-copy">
              <h3 className="h-3">Family profiles</h3>
              <p>Up to six people, each with fully separate records.</p>
            </div>
            <FamilyVisual />
          </Reveal>
          <Reveal className="tile tile-wide">
            <div className="tile-copy">
              <h3 className="h-3">Visit Prep</h3>
              <p>A one-page PDF for your next appointment, built from your own records, with room for questions.</p>
            </div>
            <VisitVisual />
          </Reveal>
        </div>

        {/* Everything else, kept compact */}
        <Reveal className="more">
          <div>
            <h3 className="h-3">What you can record</h3>
            <ul className="record-types">
              {recordTypes.map(([icon, name]) =>
              <li key={name}><span>{Icons[icon]}</span>{name}</li>
              )}
            </ul>
          </div>
          <div>
            <h3 className="h-3">Also included</h3>
            <dl className="extras">
              {extras.map((e) =>
              <div key={e.title}><dt>{e.title}</dt><dd>{e.body}</dd></div>
              )}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>);

}

window.Privacy = Privacy;
window.Story = Story;
window.Features = Features;