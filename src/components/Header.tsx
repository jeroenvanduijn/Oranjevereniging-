'use client';

import Link from 'next/link';
import { useState } from 'react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Agenda', href: '/agenda' },
  { name: 'Nieuws', href: '/nieuws' },
  { name: 'Vereniging', href: '/vereniging' },
  { name: 'Sponsors', href: '/sponsors' },
  {
    name: 'Activiteiten',
    href: '/activiteiten',
    submenu: [
      { name: 'Sloepenstoet', href: '/activiteiten/sloepenstoet' },
      { name: 'Lampionnenoptocht', href: '/activiteiten/lampionnenoptocht' },
      { name: 'Tropenstrijd', href: '/activiteiten/tropenstrijd' },
      { name: 'Mega Spektakelrace', href: '/activiteiten/mega-spektakelrace' },
      { name: 'Suppen', href: '/activiteiten/suppen' },
      { name: 'Ringrijden', href: '/activiteiten/ringrijden' },
    ],
  },
  {
    name: 'Festivals',
    href: '#',
    submenu: [
      { name: 'Oranjerock', href: '/oranjerock' },
      { name: 'Oranjedance', href: '/oranjedance' },
    ],
  },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">OV</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-lg text-gray-900">Oranjevereniging</p>
              <p className="text-sm text-gray-600">Katwijk a/d Rijn</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  href={item.href}
                  className="px-4 py-2 text-gray-700 hover:text-orange-primary font-medium transition-colors rounded-lg hover:bg-orange-50"
                >
                  {item.name}
                  {item.submenu && (
                    <svg className="inline-block ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>
                {item.submenu && activeSubmenu === item.name && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg py-2 border">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-primary"
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/lid-worden"
              className="bg-orange-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-orange-secondary transition-colors"
            >
              Lid worden
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-primary font-medium"
                  onClick={() => !item.submenu && setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <div className="pl-6">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-4 py-2 text-gray-600 hover:bg-orange-50 hover:text-orange-primary"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="px-4 pt-4">
              <Link
                href="/lid-worden"
                className="block text-center bg-orange-primary text-white px-6 py-3 rounded-full font-semibold"
                onClick={() => setMobileMenuOpen(false)}
              >
                Lid worden
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
