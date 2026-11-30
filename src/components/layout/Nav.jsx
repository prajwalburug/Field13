import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { calProps } from '../../data/site';
import Logo from '../ui/Logo';

// One page, so the links are anchors. The only action is booking a call.
const links = [
  { href: '/#systems', label: 'What we build' },
  { href: '/#how', label: 'How it works' },
  { href: '/#run', label: 'Who runs it' },
  { href: '/#faq', label: 'FAQ' }
];

// Landing pages (/for/<slug>) keep visitors on the page: their links jump to that page's own sections.
const landingLinks = [
  { href: '#systems', label: 'What we build' },
  { href: '#how', label: 'How it works' },
  { href: '#faq', label: 'FAQ' }
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navLinks = pathname.startsWith('/for/') ? landingLinks : links;
  const close = () => setOpen(false);

  // Stop the page scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="f13-nav">
      <div className="f13-nav-inner">
        <Link to="/" className="f13-logo" onClick={close} aria-label="Field13 home">
          <Logo />
        </Link>

        <nav className={`f13-nav-links${open ? ' is-open' : ''}`} aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={close}>{l.label}</a>
          ))}
          <a {...calProps} className="f13-btn f13-btn-light f13-nav-cta-mobile" onClick={(e) => { calProps.onClick(e); close(); }}>
            Book a call
          </a>
        </nav>

        <div className="f13-nav-right">
          <a {...calProps} className="f13-btn f13-btn-light f13-btn-sm">
            Book a call
          </a>
          <button
            type="button"
            className={`f13-burger${open ? ' is-open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Nav;
