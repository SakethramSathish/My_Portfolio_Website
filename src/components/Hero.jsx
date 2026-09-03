export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-copy">
          <div className="hero-kicker"><b>●</b> AI systems engineer / Bangalore, IN</div>
          <h1>Build<br/><span className="outline">for</span><br/><span className="accent">impact.</span></h1>
          <p className="hero-sub">I’m <strong>Sakethram Sathish</strong>, a computer science engineer who turns complex AI workflows into reliable systems, useful products, and experiences people can trust.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">Explore my work <span className="arrow">↘</span></a>
            <a className="btn btn-ghost" href="mailto:ssakethram@gmail.com">Start a conversation <span className="arrow">↗</span></a>
            <a className="btn btn-ghost" href="Sakethram-Sathish-Resume.pdf" download>Download résumé <span className="arrow">↓</span></a>
          </div>
        </div>
        <div className="hero-instrument" aria-label="Profile snapshot">
          <div className="orbit one"></div><div className="orbit two"></div><div className="orbit three"></div>
          <i className="orbit-dot dot-a"></i><i className="orbit-dot dot-b"></i>
          <div className="instrument-card">
            <div className="card-topline"><span>SAKETHRAM.S / PROFILE</span><span>LIVE</span></div>
            <div className="terminal">
              <div><span className="orange">$ whoami</span></div>
              <div>ai_systems.engineer</div>
              <div><span className="orange">$ focus</span></div>
              <div><span className="lime">make intelligence reliable</span></div>
              <div className="dim">// AI × full-stack pipelines</div>
            </div>
            <div className="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div className="card-bottom">
              <div><span className="big-number">35</span><span className="tiny-label">GITHUB REPOS</span></div>
              <div style={{ textAlign: 'right' }}><span className="big-number" style={{ color: 'var(--orange)' }}>’27</span><span className="tiny-label">VIT / CSE</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-note">Scroll to inspect <span>↓</span></div>
    </section>
  );
}
