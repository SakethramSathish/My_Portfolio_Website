import { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ssakethram@gmail.com');
      setCopied(true);
    } catch (e) {
      window.location.href = 'mailto:ssakethram@gmail.com';
    }
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-inner" data-reveal="true">
          <div className="contact-label"><span>05 / next move</span><span>Let’s build something useful</span></div>
          <h2>Have a hard<br/>problem? <em>Good.</em></h2>
          <div className="contact-actions">
            <a className="btn btn-primary" href="mailto:ssakethram@gmail.com">Email me <span className="arrow">↗</span></a>
            <button className="btn btn-ghost" onClick={handleCopyEmail}>
              {copied ? (
                <>Email copied <span className="arrow">✓</span></>
              ) : (
                <>Copy email <span className="arrow">⧉</span></>
              )}
            </button>
          </div>
          <div className="contact-meta">
            <a href="mailto:ssakethram@gmail.com">ssakethram@gmail.com</a>
            <a href="tel:+918660061226">+91 86600 61226</a>
            <span>Bangalore, Karnataka / India</span>
          </div>
        </div>
        <footer>
          <span>Sakethram Sathish © 2026</span>
          <span>Built with intent / no templates</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
