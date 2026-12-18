import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, BUSINESS } from '../lib/constants';
import Logo from './Logo';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [active, setActive] = useState('home');
  const adminRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onClick(e) {
      if (adminRef.current && !adminRef.current.contains(e.target)) setAdminOpen(false);
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        setAdminOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <p className="topbar-message">
            {BUSINESS.topbarMessage}
          </p>
          <div className="topbar-right">
            <span className="status-dot"></span>
            <span>{BUSINESS.topbarRight}</span>
          </div>
        </div>
      </div>

      <header className="header">
        <nav className="container navbar" aria-label="Main navigation">
          <Logo />

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={active === link.href.slice(1) ? 'active' : ''}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn btn-primary nav-contact">
            Let's Talk <span className="btn-arrow">↗</span>
          </a>

          <div className="admin-menu" ref={adminRef}>
            <button
              className="admin-menu-toggle"
              id="adminMenuToggle"
              type="button"
              aria-label="Open admin menu"
              aria-expanded={adminOpen}
              onClick={() => setAdminOpen((v) => !v)}
            >
              ⋮
            </button>
            {adminOpen && (
              <div className="admin-menu-dropdown" id="adminMenuDropdown">
                <Link to="/admin/login">Admin Login</Link>
                <Link to="/admin/login?role=worker">Worker Login</Link>
              </div>
            )}
          </div>

          <button
            className="menu-toggle"
            id="menuToggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </nav>
      </header>
    </>
  );
}
