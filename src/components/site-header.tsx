'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRightIcon, CloseIcon, MenuIcon } from './icons';
import { Logo } from './logo';

const links = [
  { href: '/how-it-works', label: 'How we help' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/travel-to-india', label: 'Travel to India' },
  { href: '/hospitals', label: 'For hospitals' },
  { href: '/security', label: 'Privacy' },
  { href: '/about', label: 'About' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="container">
        <div className="header-inner">
          <Link href="/" aria-label="Medical Facilitation - home">
            <Logo />
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                data-active={pathname === link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/enquiry" className="btn btn-primary btn-sm">
              Request a consultation
              <ArrowRightIcon />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-nav" className="mobile-nav" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} data-active={pathname === link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/enquiry" className="btn btn-primary">
            Request a consultation
            <ArrowRightIcon />
          </Link>
        </nav>
      </div>
    </header>
  );
}
