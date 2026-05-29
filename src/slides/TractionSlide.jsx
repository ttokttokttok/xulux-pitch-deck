export default function TractionSlide() {
  return (
    <section className="slide" data-screen-label="05 Traction">
      <div className="slide-head">
        <span className="lhs"><span className="num">04</span>Traction</span>
        <span className="rhs">Building since May 2025</span>
      </div>

      <h1 className="title">First revenue, two <em>YC customers</em>, real usage in production.</h1>

      <div className="traction-row">
        <div className="metric">
          <div className="m-label">// MRR</div>
          <div className="m-value">$2.5K<span className="unit">/mo</span></div>
          <div className="m-note">Paid, recurring &mdash; $30K ARR run-rate, growing inside our first months of shipping.</div>
        </div>
        <div className="metric accent">
          <div className="m-label">// customers</div>
          <div className="m-value">2<span className="unit">yc co.</span></div>
          <div className="m-note">Assistant UI &amp; Blaxel &mdash; both shipped Xulux into their developer onboarding flow.</div>
        </div>
        <div className="metric">
          <div className="m-label">// runway of work</div>
          <div className="m-value">12<span className="unit">mo</span></div>
          <div className="m-note">Templates, evals, and the agent engine &mdash; built and shipped since May 2025.</div>
        </div>
      </div>

      <div className="customer-grid">
        <div className="customer-row">
          <span className="badge">CUSTOMER &middot; 01</span>
          <div className="quote"><b>Assistant UI</b> &nbsp;&middot;&nbsp; YC-backed &middot; embedded Xulux on their docs to ship working POCs to every developer who lands.</div>
          <div className="meta">Live<br />since 2026</div>
        </div>
        <div className="customer-row">
          <span className="badge">CUSTOMER &middot; 02</span>
          <div className="quote"><b>Blaxel</b> &nbsp;&middot;&nbsp; YC-backed &middot; uses Xulux to onboard developers onto their agent infrastructure platform.</div>
          <div className="meta">Live<br />since 2026</div>
        </div>
      </div>
    </section>
  );
}
