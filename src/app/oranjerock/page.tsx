import Link from 'next/link';

export default function OranjerockPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-500 to-red-600 text-white py-24 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-64 h-64 border-8 border-white rounded-full animate-pulse" />
          <div className="absolute bottom-10 right-20 w-48 h-48 border-8 border-white rounded-full" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-black mb-4 tracking-tight">ORANJEROCK</h1>
          <p className="text-2xl lg:text-3xl text-orange-100 mb-6">
            Het grootste muziekfestival van Katwijk aan den Rijn
          </p>
          <p className="text-xl text-white/80 mb-8">
            Live bands • Artiesten • Onvergetelijke sfeer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#programma"
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-100 transition-colors"
            >
              Bekijk programma
            </Link>
            <Link
              href="#tickets"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Tickets
            </Link>
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Over Oranjerock</h2>
              <p className="text-gray-700 mb-4">
                Oranjerock is hét muziekfestival van Katwijk aan den Rijn. Sinds 2000 brengen we jaarlijks de beste live muziek naar ons dorp met een mix van lokale bands en bekende artiesten.
              </p>
              <p className="text-gray-700 mb-4">
                Het festival trekt duizenden bezoekers en is uitgegroeid tot een van de hoogtepunten van het jaar. Van rock tot pop, van covers tot originele muziek - er is voor elk wat wils.
              </p>
              <p className="text-gray-700">
                De unieke sfeer, het gezellige publiek en de geweldige locatie maken Oranjerock tot een onvergetelijke ervaring.
              </p>
            </div>
            <div className="bg-red-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Festival Info</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Datum</p>
                    <p className="text-gray-600">Augustus 2025</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Locatie</p>
                    <p className="text-gray-600">Katwijk aan den Rijn</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Muziek</p>
                    <p className="text-gray-600">Live bands & artiesten</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Toegang</p>
                    <p className="text-gray-600">Gratis voor leden</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programma */}
      <section id="programma" className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Programma</h2>
          <p className="text-gray-600 text-center mb-12">Wordt binnenkort bekendgemaakt</p>
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Line-up 2025</h3>
            <p className="text-gray-600 mb-6">
              We werken hard aan een geweldige line-up voor Oranjerock 2025.<br />
              Houd onze website en sociale media in de gaten voor aankondigingen!
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://facebook.com/OVKatwijkRijn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-primary hover:text-orange-secondary"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/ovkatwijkadrijn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-primary hover:text-orange-secondary"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Geschiedenis */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Geschiedenis</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-orange-primary font-bold text-xl">2000</span>
                </div>
                <div className="flex-grow pb-8 border-l-2 border-orange-200 pl-6">
                  <p className="text-gray-700">Eerste editie van Oranjerock - een bescheiden begin met lokale bands</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-orange-primary font-bold text-xl">2010</span>
                </div>
                <div className="flex-grow pb-8 border-l-2 border-orange-200 pl-6">
                  <p className="text-gray-700">10-jarig jubileum met recordaantal bezoekers</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-orange-primary font-bold text-xl">2020</span>
                </div>
                <div className="flex-grow pb-8 border-l-2 border-orange-200 pl-6">
                  <p className="text-gray-700">20 jaar Oranjerock - uitgegroeid tot het grootste festival van de regio</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-orange-primary font-bold text-xl">2025</span>
                </div>
                <div className="flex-grow pl-6">
                  <p className="text-gray-700 font-semibold">25-jarig jubileum - dit wordt een editie om nooit te vergeten!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="tickets" className="py-16 bg-red-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Wees erbij!</h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Word lid van de Oranjevereniging en krijg gratis toegang tot Oranjerock en al onze andere evenementen.
          </p>
          <Link
            href="/lid-worden"
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-colors"
          >
            Word lid voor €12,50/jaar
          </Link>
        </div>
      </section>
    </>
  );
}
