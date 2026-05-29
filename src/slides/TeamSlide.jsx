export default function TeamSlide() {
  return (
    <section className="slide" data-screen-label="07 Team">
      <div className="slide-head">
        <span className="lhs"><span className="num">06</span>Team</span>
        <span className="rhs">Two founders</span>
      </div>

      <h1 className="title">A team that has been shipping <em>quality agents</em> for a year.</h1>

      <div className="team-row">
        <div className="founder">
          <div className="role">// co-founder &middot; ceo</div>
          <div className="name">Vivek Shukla</div>
          <div className="edu">CS &middot; XLRI Jamshedpur MBA</div>
        </div>
        <div className="founder">
          <div className="role">// co-founder &middot; cto</div>
          <div className="name">Joshua Chung</div>
          <div className="edu">UC Berkeley &middot; Mathematics</div>
        </div>
      </div>
    </section>
  );
}
