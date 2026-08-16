'use client'

import { useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/locations', label: 'Locations' },
  { href: '/reviews', label: 'Press' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-ivory/95 backdrop-blur border-b border-taupe/15">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 h-full flex items-center justify-between">
        <Link href="/" className="font-display text-xl sm:text-2xl tracking-wide text-charcoal">
          Maison Lumière
        </Link>

        <nav className="hidden md:flex items-center gap-10 font-body text-sm tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-charcoal hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/locations"
          className="hidden md:inline-block bg-charcoal hover:bg-gold text-ivory hover:text-charcoal font-body text-sm tracking-wide px-6 py-2.5 transition-colors duration-300"
        >
          Reserve
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-charcoal"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden bg-ivory border-t border-taupe/15 px-6 py-6 flex flex-col gap-5 font-body">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-charcoal hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/locations"
            onClick={() => setIsOpen(false)}
            className="inline-block bg-charcoal text-ivory text-center px-6 py-2.5 mt-2"
          >
            Reserve
          </Link>
        </nav>
      )}
    </header>
  )
}