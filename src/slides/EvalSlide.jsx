export default function EvalSlide() {
  return (
    <section className="slide" data-screen-label="04 Eval & Analytics">
      <div className="slide-head">
        <span className="lhs"><span className="num">03</span>Eval &amp; Analytics</span>
        <span className="rhs">Continuously measured</span>
      </div>

      <h1 className="title">Every POC, scored. <em>Every gap, surfaced.</em></h1>

      <div className="dash-grid">
        <div className="dash-card">
          <div className="dc-head">
            <span className="dc-tag">// analytics &middot; elevenlabs.io</span>
            <span className="dc-meta">last 7d</span>
          </div>

          <div className="dc-hero">
            <div className="dc-h-label">POCs built this week</div>
            <div className="dc-h-row">
              <span className="dc-h-value">12,847</span>
              <span className="dc-h-delta">↑ 34%</span>
            </div>
          </div>

          <div className="dc-section">
            <div className="dc-s-label">// top prompts</div>
            <div className="prompt-list">
              <div className="prompt-row">
                <span className="pr-text">Voice chatbot</span>
                <span className="pr-pct">42%</span>
                <span className="pr-bar"><i style={{width:'84%'}}></i></span>
              </div>
              <div className="prompt-row">
                <span className="pr-text">Streaming TTS</span>
                <span className="pr-pct">28%</span>
                <span className="pr-bar"><i style={{width:'56%'}}></i></span>
              </div>
              <div className="prompt-row">
                <span className="pr-text">Audiobook reader</span>
                <span className="pr-pct">16%</span>
                <span className="pr-bar"><i style={{width:'32%'}}></i></span>
              </div>
              <div className="prompt-row">
                <span className="pr-text">Voice clone widget</span>
                <span className="pr-pct">10%</span>
                <span className="pr-bar"><i style={{width:'20%'}}></i></span>
              </div>
              <div className="prompt-row">
                <span className="pr-text">Other</span>
                <span className="pr-pct">4%</span>
                <span className="pr-bar"><i style={{width:'8%'}}></i></span>
              </div>
            </div>
          </div>
        </div>

        <div className="dash-card eval-card">
          <div className="dc-head">
            <span className="dc-tag">// eval framework &middot; internal</span>
            <span className="dc-meta">live</span>
          </div>

          <div className="dc-hero">
            <div className="dc-h-label">Agent quality &middot; 30d</div>
            <div className="dc-h-row">
              <span className="dc-h-value">96.2%</span>
              <span className="dc-h-delta">+4.1 pts</span>
            </div>
          </div>

          <div className="chart-wrap">
            <svg className="chart" viewBox="0 0 400 120" preserveAspectRatio="none">
              <path d="M0,92 L40,86 L80,88 L120,74 L160,70 L200,58 L240,52 L280,40 L320,30 L360,22 L400,18 L400,120 L0,120 Z" fill="currentColor" opacity="0.09"></path>
              <path d="M0,92 L40,86 L80,88 L120,74 L160,70 L200,58 L240,52 L280,40 L320,30 L360,22 L400,18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <div className="chart-axis">
              <span>w-4</span><span>w-3</span><span>w-2</span><span>w-1</span><span>now</span>
            </div>
          </div>

          <div className="eval-grid">
            <div className="eg-cell">
              <div className="eg-v">2,431</div>
              <div className="eg-l">cases passed</div>
            </div>
            <div className="eg-cell">
              <div className="eg-v">91</div>
              <div className="eg-l">partial</div>
            </div>
            <div className="eg-cell flagged">
              <div className="eg-v">3</div>
              <div className="eg-l">regressions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
