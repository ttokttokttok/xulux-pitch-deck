export default function SolutionSlide() {
  return (
    <section className="slide solution" data-screen-label="03 Solution">
      <div className="slide-head">
        <span className="lhs"><span className="num">02</span>Solution</span>
        <span className="rhs">Live on elevenlabs.io</span>
      </div>

      <h1 className="title">An <em>embeddable AI playground</em> for any dev tool.</h1>

      <div className="solution-row solo">
        <div className="bb-browser">
          <div className="bb-chrome">
            <div className="dots"><span></span><span></span><span></span></div>
            <div className="url"><span className="pad">https://</span>elevenlabs.io<span className="pad">/build</span></div>
            <div className="x-tag"><span className="d"></span>powered by xulux</div>
          </div>

          <div className="bb-body">
            <div className="bb-chat">
              <div className="bb-section">
                <span className="bb-label">// you</span>
                <div className="bb-prompt">
                  <span className="bb-typing"></span><span className="bb-caret"></span>
                </div>
              </div>

              <div className="bb-section">
                <span className="bb-label">// xulux agent</span>
                <div className="bb-thinking">Generating app&hellip;</div>
                <div className="bb-steps">
                  <div className="bb-step step-1"><span className="ck">✓</span><span className="t">Built UI</span><span className="m">React + Tailwind</span></div>
                  <div className="bb-step step-2"><span className="ck">✓</span><span className="t">Wired ElevenLabs</span><span className="m">Aria voice</span></div>
                  <div className="bb-step step-3"><span className="ck">✓</span><span className="t">Streaming audio configured</span><span className="m">webrtc</span></div>
                  <div className="bb-step step-4 final"><span className="ck">✓</span><span className="t">App ready</span><span className="m">4.2s</span></div>
                </div>
              </div>
            </div>

            <div className="bb-preview">
              <div className="bb-tabs">
                <span className="active">Preview</span>
                <span>Schema</span>
                <span>API</span>
              </div>
              <div className="bb-canvas app-mode">
                <div className="app-shell voice-mode">
                  <div className="app-head">
                    <div className="app-greet">Voice agent</div>
                    <div className="app-date">Aria &middot; ElevenLabs</div>
                  </div>

                  <div className="voice-stage">
                    <div className="orb-wrap">
                      <span className="orb-ring r1"></span>
                      <span className="orb-ring r2"></span>
                      <span className="orb-ring r3"></span>
                      <span className="orb"></span>
                    </div>

                    <div className="orb-state">
                      <span className="vs vs-1">Listening</span>
                      <span className="vs vs-2">Thinking</span>
                      <span className="vs vs-3">Speaking</span>
                      <span className="vs vs-4">Ready</span>
                    </div>

                    <div className="orb-wave">
                      <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                    </div>
                  </div>

                  <div className="app-mic">
                    <span className="mic-dot"></span>
                    <span className="mic-label">Live &middot; WebRTC &middot; 38 ms latency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
