import { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const handleMenuToggle = () => setMenuOpen((open) => !open);
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <Router>
      <div className="portfolio-heading">My Portfolio</div>
      <nav className="navbar">
        <div className="logo">myportfolio</div>
        <div className={`hamburger${menuOpen ? ' open' : ''}`} onClick={handleMenuToggle}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        {/* Overlay for dropdown menu on mobile */}
        {menuOpen && <div className="dropdown-overlay"></div>}
        <ul ref={menuRef} className={`nav-links${menuOpen ? ' show' : ''}`}>
          <li><NavLink to="/" end onClick={handleLinkClick}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={handleLinkClick}>About</NavLink></li>
          <li><NavLink to="/skills" onClick={handleLinkClick}>Skills</NavLink></li>
          <li><NavLink to="/experience" onClick={handleLinkClick}>Experience</NavLink></li>
          <li><NavLink to="/contact" onClick={handleLinkClick}>Contact</NavLink></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
