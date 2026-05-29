export default function MarketSlide() {
  return (
    <section className="slide" data-screen-label="06 Market">
      <div className="slide-head">
        <span className="lhs"><span className="num">05</span>Market</span>
        <span className="rhs">Why now</span>
      </div>

      <h1 className="title">An $8B+ market &mdash; and the <em>natural evolution</em> of the docs agent.</h1>

      <div className="market-row">
        <div className="tam-block">
          <div>
            <div className="lbl">// TAM &middot; developer experience</div>
            <div className="val">$8B<span className="unit">+</span></div>
          </div>
          <div className="desc">Every devtool company already pays for docs, DevRel, templates, and onboarding. Xulux replaces fragments of all four with one engine.</div>
        </div>

        <div className="why-now">
          <div className="wn-label">// why now</div>

          <div className="why-item">
            <span className="n">01</span>
            <div className="t">Coding agents are now <span>the default entry point for new SDKs.</span></div>
          </div>
          <div className="why-item">
            <span className="n">02</span>
            <div className="t">Docs agents (Mintlify et al.) proved the wedge &mdash; <span>POCs are the next layer.</span></div>
          </div>
          <div className="why-item">
            <span className="n">03</span>
            <div className="t">Eval frameworks finally make agent quality <span>measurable, sellable, and compoundable.</span></div>
          </div>
          <div className="why-item">
            <span className="n">04</span>
            <div className="t">We have been training agents <span>since before this category existed.</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
