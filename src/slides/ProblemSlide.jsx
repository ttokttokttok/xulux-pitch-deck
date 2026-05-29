export default function ProblemSlide() {
  return (
    <section className="slide" data-screen-label="02 Problem">
      <div className="slide-head">
        <span className="lhs"><span className="num">01</span>Problem</span>
        <span className="rhs">Developer onboarding</span>
      </div>

      <h1 className="title">Devtool onboarding is scattered across <em>eight surfaces</em> &mdash; none of them stay in sync.</h1>

      <div className="body-flow">
        <div className="surface-grid">
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">Docs site</div>
            <div className="audience"><span className="h">humans</span><span className="sep">/</span><span className="a">agents ✗</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">CLIs &amp; SDKs</div>
            <div className="audience"><span className="h">humans</span><span className="sep">/</span><span className="a">agents ✗</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">MCP servers</div>
            <div className="audience"><span className="a">humans ✗</span><span className="sep">/</span><span className="h">agents</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">Code templates</div>
            <div className="audience"><span className="h">humans</span><span className="sep">/</span><span className="a">agents △</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">Playgrounds</div>
            <div className="audience"><span className="h">humans</span><span className="sep">/</span><span className="a">agents ✗</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">Discord / Slack</div>
            <div className="audience"><span className="h">humans</span><span className="sep">/</span><span className="a">agents ✗</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">Skills &amp; rules</div>
            <div className="audience"><span className="a">humans ✗</span><span className="sep">/</span><span className="h">agents</span></div>
          </div>
          <div className="surface">
            <div className="label">// surface</div>
            <div className="name">Example repos</div>
            <div className="audience"><span className="h">humans</span><span className="sep">/</span><span className="a">agents △</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
