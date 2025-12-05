import Link from 'next/link';

const footerLinks = {
  vereniging: [
    { name: 'Over ons', href: '/vereniging' },
    { name: 'Agenda', href: '/agenda' },
    { name: 'Nieuws', href: '/nieuws' },
    { name: 'Sponsors', href: '/sponsors' },
  ],
  activiteiten: [
    { name: 'Oranjerock', href: '/oranjerock' },
    { name: 'Oranjedance', href: '/oranjedance' },
    { name: 'Sloepenstoet', href: '/activiteiten/sloepenstoet' },
    { name: 'Lampionnenoptocht', href: '/activiteiten/lampionnenoptocht' },
  ],
  contact: [
    { name: 'Contact', href: '/contact' },
    { name: 'Lid worden', href: '/lid-worden' },
    { name: 'Sponsoring', href: '/sponsors' },
    { name: 'Magazine', href: '/magazine' },
  ],
  juridisch: [
    { name: 'Privacy statement', href: '/privacy' },
    { name: 'Algemene voorwaarden', href: '/voorwaarden' },
  ],
};

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/OVKatwijkRijn',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/ovkatwijkadrijn',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://twitter.com/OVKatwijkrijn',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/channel/UCCkMIWhyTNeG9K00AKEC4cQ',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-blue-accent text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo & Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">OV</span>
              </div>
            </div>
            <p className="font-bold text-lg">Oranjevereniging</p>
            <p className="text-gray-300 mb-4">Katwijk a/d Rijn</p>
            <p className="text-sm text-gray-300">
              Scheepmakerstraat 6D<br />
              2222 AC Katwijk
            </p>
            <p className="text-sm text-gray-300 mt-2">Sinds 1913</p>
          </div>

          {/* Vereniging */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Vereniging</h3>
            <ul className="space-y-2">
              {footerLinks.vereniging.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-orange-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Activiteiten */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Activiteiten</h3>
            <ul className="space-y-2">
              {footerLinks.activiteiten.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-orange-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2">
              {footerLinks.contact.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-orange-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Volg ons</h3>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-orange-primary transition-colors"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Oranjevereniging Katwijk a/d Rijn. Alle rechten voorbehouden.
            </p>
            <div className="flex gap-6">
              {footerLinks.juridisch.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-orange-primary text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
