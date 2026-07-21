'use client'

import { useState } from 'react'
import styles from './Nav.module.css'

const navLinks = [
  { index: '01', label: 'Work', href: '#projects' },
  { index: '02', label: 'Skills', href: '#skills' },
  { index: '03', label: 'Open Source', href: '#open-source' },
  { index: '04', label: 'Contact', href: '#contact' },
]

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleMobile = () => setMobileOpen((prev) => !prev)
  const closeMobile = () => setMobileOpen(false)

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.brand} onClick={closeMobile}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandName}>nasrullaunais</span>
          <span className={styles.brandSep} aria-hidden="true">/</span>
          <span className={styles.brandMeta}>portfolio</span>
        </a>

        <ul className={styles.desktopLinks}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.desktopLink}>
                <span className={styles.desktopLinkIndex}>{link.index}</span>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
          onClick={toggleMobile}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`}>
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMobile} className={styles.mobileLink}>
                <span className={styles.mobileLinkIndex}>{link.index}</span>
                <span>{link.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
