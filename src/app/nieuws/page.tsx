import Link from 'next/link';

const nieuwsItems = [
  {
    title: 'Thema 2025 bekend: Caribbean!',
    date: '15 november 2024',
    excerpt: 'Het thema voor de najaarsfeesten 2025 is bekendgemaakt. Dit jaar gaan we voor Caribbean! Denk aan tropische kleuren, palmbomen en zomerse vibes.',
    category: 'Najaarsfeesten',
  },
  {
    title: 'Inschrijving Sloepenstoet geopend',
    date: '1 november 2024',
    excerpt: 'Vanaf vandaag kunnen bootbezitters zich inschrijven voor de Sloepenstoet 2025. Er is plaats voor 100 boten.',
    category: 'Sloepenstoet',
  },
  {
    title: 'Kerstboutverloting op 20 december',
    date: '20 oktober 2024',
    excerpt: 'De traditionele kerstboutverloting vindt dit jaar plaats op zaterdag 20 december. Kaarten zijn verkrijgbaar bij De Roskam.',
    category: 'Winterprogramma',
  },
  {
    title: 'Terugblik: Succesvolle najaarsfeesten 2024',
    date: '5 september 2024',
    excerpt: 'De najaarsfeesten 2024 waren een groot succes! Met meer dan 80.000 bezoekers was het weer een onvergetelijk evenement.',
    category: 'Algemeen',
  },
  {
    title: 'Nieuwe sponsors welkom',
    date: '1 augustus 2024',
    excerpt: 'De Oranjevereniging is altijd op zoek naar nieuwe sponsors. Word onderdeel van ons netwerk en verbind uw merk met de lokale gemeenschap.',
    category: 'Sponsoring',
  },
];

export default function NieuwsPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Nieuws</h1>
          <p className="text-xl text-orange-100 max-w-2xl">
            Blijf op de hoogte van het laatste nieuws van de Oranjevereniging
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main news */}
            <div className="lg:col-span-2 space-y-8">
              {nieuwsItems.map((item, index) => (
                <article
                  key={item.title}
                  className={`bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover ${
                    index === 0 ? 'lg:flex' : ''
                  }`}
                >
                  {index === 0 && (
                    <div className="lg:w-2/5 bg-gradient-to-br from-orange-400 to-orange-600 h-48 lg:h-auto" />
                  )}
                  <div className={`p-6 ${index === 0 ? 'lg:w-3/5' : ''}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                      <span className="text-gray-500 text-sm">{item.date}</span>
                    </div>
                    <h2 className={`font-bold text-gray-900 mb-3 ${index === 0 ? 'text-2xl' : 'text-xl'}`}>
                      {item.title}
                    </h2>
                    <p className="text-gray-600 mb-4">{item.excerpt}</p>
                    <button className="text-orange-primary hover:text-orange-secondary font-semibold inline-flex items-center">
                      Lees meer
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Categorieën</h3>
                <ul className="space-y-2">
                  {['Algemeen', 'Najaarsfeesten', 'Winterprogramma', 'Sloepenstoet', 'Sponsoring', 'Oranjerock', 'Oranjedance'].map((cat) => (
                    <li key={cat}>
                      <button className="text-gray-600 hover:text-orange-primary transition-colors">
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Feed */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Volg ons</h3>
                <div className="space-y-3">
                  <a
                    href="https://facebook.com/OVKatwijkRijn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
                    </svg>
                    Facebook
                  </a>
                  <a
                    href="https://instagram.com/ovkatwijkadrijn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-600 hover:text-pink-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                    Instagram
                  </a>
                  <a
                    href="https://twitter.com/OVKatwijkrijn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-600 hover:text-black transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    X (Twitter)
                  </a>
                </div>
              </div>

              {/* Newsletter CTA */}
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Nieuwsbrief</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Ontvang het laatste nieuws in je inbox
                </p>
                <Link
                  href="/lid-worden"
                  className="block w-full bg-orange-primary text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-secondary transition-colors"
                >
                  Word lid
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
