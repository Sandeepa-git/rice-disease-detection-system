import React, { useState, useEffect } from 'react';
import { Sprout, Menu, X, Sun, Moon } from 'lucide-react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import { Link, useLocation } from 'react-router-dom';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.4s var(--ease-smooth);
  padding: 1.5rem 0;
  background: transparent;

  &.scrolled {
    background: var(--color-surface-glass);
    backdrop-filter: blur(var(--backdrop-blur));
    -webkit-backdrop-filter: blur(var(--backdrop-blur));
    padding: 1rem 0;
    box-shadow: var(--shadow-sm);
    border-bottom: 1px solid var(--color-border);
  }
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 0 1.5rem;
  }
`;

const NavLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  color: var(--color-primary);
  z-index: 1002;
  transition: transform 0.2s var(--ease-elastic);

  &:hover {
    transform: scale(1.02);
  }

  .logo-text {
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: var(--color-text-main);
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  button, a {
    background: none;
    border: none;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--color-text-muted);
    cursor: pointer;
    transition: all 0.2s ease;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    text-decoration: none;

    &:hover {
      color: var(--color-primary);
      background: rgba(16, 185, 129, 0.05);
    }
  }
`;

const ThemeToggle = styled.button`
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 8px;
  border-radius: 10px;
  color: var(--color-text-main);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: var(--color-bg);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
  }
`;

const MobileMenuBtn = styled.div`
  display: none;
  cursor: pointer;
  color: var(--color-text-main);
  z-index: 1002;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
`;

const MobileNavOverlay = styled.div`
  position: fixed;
  top: 0;
  right: -100%;
  width: 100%;
  height: 100vh;
  background: var(--color-bg);
  flex-direction: column;
  padding-top: 8rem;
  padding-left: 2rem;
  padding-right: 2rem;
  gap: 2rem;
  transition: right 0.4s var(--ease-elastic);
  z-index: 1001;
  display: flex;
  justify-content: flex-start;

  &.active {
    right: 0;
  }

  button, a {
    font-size: 1.5rem;
    text-align: center;
    width: 100%;
    padding: 1.5rem 0;
    border-bottom: 1px solid var(--color-border);
    background: none;
    border: none;
    color: var(--color-text-main);
    font-weight: 600;
    text-decoration: none;
    display: block;
    
    &:last-child {
      border-bottom: none;
    }
  }
`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);

    // If not on home page, navigate to home first
    if (!isHomePage) {
      window.location.href = `/#${id}`;
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLogoClick = () => {
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.href = '/';
    }
  };

  return (
    <Nav className={scrolled ? 'scrolled' : ''}>
      <NavContainer>
        <NavLogo onClick={handleLogoClick}>
          <Sprout size={28} />
          <span className="logo-text">PDDS</span>
        </NavLogo>

        {/* Desktop Nav */}
        <NavActions>
          <NavLinks>
            {isHomePage ? (
              <>
                <button onClick={() => scrollToSection('home')}>Home</button>
                <button onClick={() => scrollToSection('analyze')}>Analyze</button>
                <button onClick={() => scrollToSection('about')}>About</button>
                <button onClick={() => scrollToSection('team')}>Team</button>
                <button onClick={() => scrollToSection('contact')}>Contact</button>
              </>
            ) : (
              <>
                <Link to="/">Home</Link>
                <Link to="/#analyze">Analyze</Link>
                <Link to="/#about">About</Link>
                <Link to="/#team">Team</Link>
                <Link to="/#contact">Contact</Link>
              </>
            )}
            <Link to="/about">About Us</Link>
            <Link to="/help">Help</Link>
          </NavLinks>

          <ThemeToggle onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </ThemeToggle>
        </NavActions>

        {/* Mobile Nav */}
        <MobileMenuBtn>
          <ThemeToggle onClick={toggleTheme} style={{ marginRight: '10px' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </ThemeToggle>
          <div onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </MobileMenuBtn>

        <MobileNavOverlay className={isMenuOpen ? 'active' : ''}>
          {isHomePage ? (
            <>
              <button onClick={() => scrollToSection('home')}>Home</button>
              <button onClick={() => scrollToSection('analyze')}>Analyze</button>
              <button onClick={() => scrollToSection('about')}>About</button>
              <button onClick={() => scrollToSection('team')}>Team</button>
              <button onClick={() => scrollToSection('contact')}>Contact</button>
            </>
          ) : (
            <>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/#analyze" onClick={() => setIsMenuOpen(false)}>Analyze</Link>
              <Link to="/#about" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/#team" onClick={() => setIsMenuOpen(false)}>Team</Link>
              <Link to="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </>
          )}
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link to="/help" onClick={() => setIsMenuOpen(false)}>Help</Link>
        </MobileNavOverlay>

      </NavContainer>
    </Nav>
  );
};

export default Navbar;
