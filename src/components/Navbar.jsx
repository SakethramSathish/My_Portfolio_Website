import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="container">
        <a className="brand" href="#top" aria-label="Sakethram Sathish home">
          <span className="brand-mark">SS</span>
          <span>SAKETHRAM / 26</span>
        </a>
        <div className={`nav-links ${isOpen ? 'open' : ''}`} id="navLinks">
          <a href="#work" onClick={() => setIsOpen(false)}>Work</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#approach" onClick={() => setIsOpen(false)}>Approach</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
        <div className="nav-availability"><i className="pulse"></i> Open to opportunities</div>
        <button 
          className="menu-toggle" 
          id="menuToggle" 
          aria-expanded={isOpen} 
          aria-controls="navLinks"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close ×' : 'Menu +'}
        </button>
      </nav>
    </header>
  );
}
