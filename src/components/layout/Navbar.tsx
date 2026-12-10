
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  HeartPulse,
  GraduationCap,
  Building2,
  ShoppingBag,
  UtensilsCrossed,
  Briefcase,
  Factory,
  Cpu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMobileClick = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  const industryExamples = [
    { name: 'Healthcare', href: '/industries/healthcare', icon: HeartPulse },
    { name: 'Education', href: '/industries/education', icon: GraduationCap },
    { name: 'Real Estate & Construction', href: '/contact', icon: Building2 },
    { name: 'Retail & E-commerce', href: '/contact', icon: ShoppingBag },
    { name: 'Hospitality', href: '/contact', icon: UtensilsCrossed },
    { name: 'Professional Services', href: '/industries/professional-services', icon: Briefcase },
    { name: 'Manufacturing', href: '/contact', icon: Factory },
    { name: 'Technology', href: '/contact', icon: Cpu },
  ];

  return (
    <header ref={navRef} className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="logo-container" aria-label="sBLOOM Home" onClick={handleMobileClick}>
          <img src="/sbloom-logo-gold-v2.png?v=3" alt="sBLOOM Logo" className="navbar-logo-img" />
        </Link>
        <nav className="nav-main" aria-label="Primary Navigation">
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li>
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} aria-current={location.pathname === '/' ? 'page' : undefined} onClick={handleMobileClick}>Home</Link>
            </li>
            
            <li 
              className="nav-dropdown-wrapper" 
              onMouseEnter={() => !mobileMenuOpen && setDropdownOpen(true)}
              onMouseLeave={() => !mobileMenuOpen && setDropdownOpen(false)}
            >
              <button 
                type="button"
                className={`nav-link nav-dropdown-btn ${location.pathname.includes('/industries') ? 'active' : ''}`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                Who We Help <ChevronDown size={15} className={`dropdown-chevron ${dropdownOpen ? 'rotated' : ''}`} />
              </button>
              
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="nav-dropdown nav-mega-menu"
                    role="region"
                    aria-label="Who We Help"
                  >
                    {/* Section A: Introduction */}
                    <div className="nav-mega-intro">
                      <span className="nav-mega-eyebrow">WHO WE HELP</span>
                      <h3 className="nav-mega-headline">Growth for Every Industry.</h3>
                      <p className="nav-mega-desc">
                        We help businesses of all sizes and across all sectors attract customers, strengthen their digital presence, and generate more revenue.
                      </p>
                    </div>

                    {/* Section B: Representative Industry Examples */}
                    <div className="nav-mega-industries">
                      <span className="nav-mega-grid-label">Example sectors we serve</span>
                      <div className="nav-mega-grid">
                        {industryExamples.map((ind) => {
                          const IconComp = ind.icon;
                          const isCurrent = ind.href.startsWith('/industries') && location.pathname === ind.href;
                          return (
                            <Link
                              key={ind.name}
                              to={ind.href}
                              className={`nav-mega-item ${isCurrent ? 'active' : ''}`}
                              aria-current={isCurrent ? 'page' : undefined}
                              onClick={handleMobileClick}
                            >
                              <IconComp size={15} strokeWidth={2} className="nav-mega-item-icon" aria-hidden="true" />
                              <span className="nav-mega-item-name">{ind.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* Section C: Closing Message */}
                    <div className="nav-mega-footer">
                      <div className="nav-mega-footer-text">
                        <div className="nav-mega-footer-title">
                          Your industry isn&apos;t listed? We can still help.
                        </div>
                        <div className="nav-mega-footer-sub">
                          Let&apos;s discuss your business growth.
                        </div>
                      </div>
                      <Link
                        to="/contact"
                        className="nav-mega-cta"
                        onClick={handleMobileClick}
                      >
                        <span>Talk to sBLOOM</span>
                        <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            
            <li>
              <Link to="/solutions" className={`nav-link ${location.pathname.includes('/solutions') ? 'active' : ''}`} aria-current={location.pathname === '/solutions' ? 'page' : undefined} onClick={handleMobileClick}>Solutions</Link>
            </li>
            
            <li>
              <Link to="/how-it-works" className={`nav-link ${location.pathname === '/how-it-works' ? 'active' : ''}`} aria-current={location.pathname === '/how-it-works' ? 'page' : undefined} onClick={handleMobileClick}>How It Works</Link>
            </li>
            
            <li>
              <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} aria-current={location.pathname === '/about' ? 'page' : undefined} onClick={handleMobileClick}>About</Link>
            </li>

            <li>
              <Link to="/proof-of-work" className={`nav-link ${location.pathname === '/proof-of-work' ? 'active' : ''}`} aria-current={location.pathname === '/proof-of-work' ? 'page' : undefined} onClick={handleMobileClick}>Proof of Work</Link>
            </li>
            <li className="nav-cta-item">
              <Link to="/contact" className="btn btn-primary btn-nav" onClick={handleMobileClick}>Talk to sBLOOM</Link>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
};
