import { useState } from 'react';

export default function Work() {
  const [filter, setFilter] = useState('all');

  const checkHidden = (categories) => {
    if (filter === 'all') return '';
    return categories.includes(filter) ? '' : 'hidden';
  };

  return (
    <section id="work" className="section-pad">
      <div className="container">
        <div className="section-heading" data-reveal="true">
          <div>
            <div className="eyebrow">Selected work / 2025—26</div>
            <h2>Proof over<br/><em>promises.</em></h2>
          </div>
          <div className="section-index"><strong>01</strong> / projects</div>
        </div>
        
        <div className="filters" data-reveal="true">
          <button className={`filter ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All work</button>
          <button className={`filter ${filter === 'ai' ? 'active' : ''}`} onClick={() => setFilter('ai')}>AI / ML</button>
          <button className={`filter ${filter === 'full-stack' ? 'active' : ''}`} onClick={() => setFilter('full-stack')}>Full-stack</button>
          <button className={`filter ${filter === 'cloud' ? 'active' : ''}`} onClick={() => setFilter('cloud')}>Cloud / infra</button>
        </div>
        
        <div className="work-grid">
          <article className={`project featured ${checkHidden('ai full-stack')}`} data-category="ai full-stack" data-reveal="true">
            <div className="project-head"><span className="project-number">01 / SELECTED BUILD</span><span className="project-type">Agentic SDLC</span></div>
            <div className="visual visual-agentic">
              <div className="agentic-head"><span>AGENT ORCHESTRATOR</span><b>● RUNNING</b></div>
              <div className="agentic-network">
                <i className="agent-node node-main">AI</i><i className="agent-node node-one">PM</i><i className="agent-node node-two">DEV</i><i className="agent-node node-three">QA</i><i className="agent-node node-four">CEO</i>
              </div>
              <div className="agentic-flow"><i>PLAN</i><b>→</b><i>BUILD</i><b>→</b><i>REVIEW</i><b>→</b><i>SHIP</i></div>
            </div>
            <div className="project-body">
              <h3>Agentic AI Software Development Company</h3>
              <p>A multi-agent system that simulates an entire software firm—routing role-based agents through a stateful, sequential software development lifecycle.</p>
              <div className="project-tags"><span>LangGraph</span><span>Gemini</span><span>Streamlit</span></div>
              <a className="project-link" href="https://github.com/SakethramSathish/Agentic_AI_Software_Development_Company" target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a>
            </div>
          </article>

          <article className={`project tall ${checkHidden('ai cloud')}`} data-category="ai cloud" data-reveal="true">
            <div className="project-head"><span className="project-number">02 / SELECTED BUILD</span><span className="project-type">RAG engine</span></div>
            <div className="visual visual-validator">
              <div className="validator-top"><span>EVIDENCE GRAPH / 04</span><b>VALID</b></div>
              <div className="validator-core">
                <div className="validator-score"><strong>78</strong><span>signal score</span></div>
                <div className="validator-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              </div>
              <div className="validator-bottom"><span>FAISS INDEX</span><span>TEMPORAL WEIGHTING</span></div>
            </div>
            <div className="project-body">
              <h3>LLM Startup Validator</h3>
              <p>A RAG evaluation engine that combines FAISS embeddings, temporal evidence weighting, and multimodal retrieval to produce analytical startup reports.</p>
              <div className="project-tags"><span>RAG</span><span>FAISS</span><span>Gemini</span></div>
              <a className="project-link" href="https://github.com/SakethramSathish/LLM-Generated-Startup-Validator" target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a>
            </div>
          </article>

          <article className={`project half ${checkHidden('full-stack cloud')}`} data-category="full-stack cloud" data-reveal="true">
            <div className="project-head"><span className="project-number">03 / PRODUCTION</span><span className="project-type">B2B commerce</span></div>
            <div className="visual visual-anthem">
              <div className="commerce-head"><span>ANTHEM / ENTEROKINASE</span><b>● B2B</b></div>
              <div className="commerce-body">
                <div className="product-vials"><i></i><i></i><i></i></div>
                <div className="checkout-panel"><div></div><div></div><strong>₹ 12,480</strong><em>PAYMENT READY</em></div>
              </div>
              <div className="commerce-foot"><span>FIREBASE RBAC</span><span>RAZORPAY</span></div>
            </div>
            <div className="project-body">
              <h3>Anthem Enterokinase</h3>
              <p>A production website with decoupled microservices, Razorpay B2B payments, and Firebase role-based access control.</p>
              <div className="project-tags"><span>React</span><span>Node.js</span><span>Firebase</span></div>
              <a className="project-link" href="https://enterokinase.in" target="_blank" rel="noreferrer">View Website <span>↗</span></a>
            </div>
          </article>

          <article className={`project wide ${checkHidden('full-stack')}`} data-category="full-stack" data-reveal="true">
            <div className="project-head"><span className="project-number">04 / COMPUTER VISION</span><span className="project-type">ML monitoring</span></div>
            <div className="visual visual-crack">
              <div className="crack-top"><span>VISUAL INSPECTION</span><b>SCAN / 04</b></div>
              <div className="crack-frame">
                <i className="crack-line crack-a"></i><i className="crack-line crack-b"></i><i className="crack-line crack-c"></i>
                <i className="scan-box"></i><span className="scan-tag">ANOMALY 0.94</span>
              </div>
              <div className="crack-foot"><span>EDGE MAP</span><span>SVM CLASSIFIER</span></div>
            </div>
            <div className="project-body">
              <h3>Smart CrackSense</h3>
              <p>An AI-powered structural health monitoring system using OpenCV feature extraction and an SVM model to classify visual anomalies.</p>
              <div className="project-tags"><span>Python</span><span>OpenCV</span><span>SVM</span></div>
              <a className="project-link" href="https://github.com/SakethramSathish/Smart_CrackSense" target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a>
            </div>
          </article>

          <article className={`project small gaia-project ${checkHidden('ai cloud')}`} data-category="ai cloud" data-reveal="true">
            <div className="project-head"><span className="project-number">05 / SIEMENS INTERNSHIP</span><span className="project-type">Document AI</span></div>
            <div className="visual visual-gaia">
              <div className="gaia-top"><span>DOC SUMMARIZER / 05</span><b>GEMINI AI</b></div>
              <div className="gaia-canvas">
                <div className="gaia-doc-stack">
                  <i className="gaia-doc gaia-doc-pdf"><b>PDF</b><span></span><span></span></i>
                  <i className="gaia-doc gaia-doc-word"><b>DOCX</b><span></span><span></span></i>
                  <i className="gaia-doc gaia-doc-img"><b>IMG</b><span></span><span></span></i>
                </div>
                <div className="gaia-arrow">→</div>
                <div className="gaia-panel">
                  <div className="gaia-panel-title"><b>AI</b><span>SUMMARY</span></div>
                  <div className="gaia-lines"><i></i><i></i><i></i></div>
                  <div className="gaia-compare"><span>COMPARE</span><i></i><i></i></div>
                  <div className="gaia-question"><span>ASK A QUESTION</span><b>↗</b></div>
                </div>
              </div>
              <div className="gaia-bottom"><span>OCR</span><span>RAG / Q&amp;A</span></div>
            </div>
            <div className="project-body">
              <h3>Multi-Document<br/>Summarizer + Q&amp;A</h3>
              <p>A Streamlit web app for summarizing, comparing, and querying PDFs, DOCX, TXT files, and images with Gemini AI, OCR, and context-aware answers.</p>
              <div className="project-tags"><span>Streamlit</span><span>Gemini AI</span><span>Tesseract OCR</span></div>
              <a className="project-link" href="https://github.com/SakethramSathish/Document_Summarizer" target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
