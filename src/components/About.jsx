export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="section-heading" data-reveal="true">
          <div><div className="eyebrow">The short version</div><h2>Engineer by<br/><em>systems.</em></h2></div>
          <div className="section-index"><strong>02</strong> / about me</div>
        </div>
        <div className="about-grid">
          <div data-reveal="true">
            <div className="about-copy">I work where AI meets production: the hard middle of data, models, APIs, and the edge cases that decide whether a product earns trust.<br/><br/><span className="muted">The goal is intelligence with structure, clarity, and a route to real users.</span></div>
            <div className="about-note"><strong>Currently building →</strong><br/>Reliable AI systems, reusable pipelines, and interfaces that make complex workflows feel simple.</div>
          </div>
          <div className="details-grid" data-reveal="true">
            <div className="detail-card highlight">
              <div className="detail-icon">◒</div>
              <h3>AI systems intern</h3>
              <p>Delivered computer vision and AI automation work at Anthem Biosciences and Siemens.</p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">⌘</div>
              <h3>VIT / CSE</h3>
              <p>B.Tech. in Computer Science and Engineering, Aug 2023 — Present.</p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">✦</div>
              <h3>Certified in GenAI</h3>
              <p>IBM Generative AI Engineering Professional and Google Cloud Generative AI.</p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">↗</div>
              <h3>Best technical</h3>
              <p>2nd place in Gravitas website-making competition and a “Best Technical Award” team contributor.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
