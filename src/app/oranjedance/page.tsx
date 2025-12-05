import Link from 'next/link';

export default function OranjedancePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-purple-500 to-pink-600 text-white py-24 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-10 w-64 h-64 border-8 border-white rounded-full animate-pulse" />
          <div className="absolute bottom-20 left-20 w-48 h-48 border-8 border-white rounded-full" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-black mb-4 tracking-tight">ORANJEDANCE</h1>
          <p className="text-2xl lg:text-3xl text-purple-100 mb-6">
            Dance festival met de beste DJs
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-lg mb-8">
            <span className="bg-white/20 px-6 py-2 rounded-full">23 augustus 2025</span>
            <span className="bg-white/20 px-6 py-2 rounded-full">20:00 - 02:00</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#programma"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-100 transition-colors"
            >
              Bekijk line-up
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
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Over Oranjedance</h2>
              <p className="text-gray-700 mb-4">
                Oranjedance is hét dance-evenement van Katwijk aan den Rijn. Op 23 augustus 2025 transformeren we het dorp in één groot feestterrein met de beste DJs en een onvergetelijke sfeer.
              </p>
              <p className="text-gray-700 mb-4">
                Van house tot hardstyle, van techno tot trance - we brengen een gevarieerd programma dat iedereen aan het dansen krijgt. De professionele licht- en geluidsinstallatie zorgt voor een echte festivalervaring.
              </p>
              <p className="text-gray-700">
                Dans mee op de beats, geniet van de sfeer en maak herinneringen die je nooit zult vergeten!
              </p>
            </div>
            <div className="bg-purple-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Festival Info</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Datum</p>
                    <p className="text-gray-600">Zaterdag 23 augustus 2025</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Tijd</p>
                    <p className="text-gray-600">20:00 - 02:00 uur</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white">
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
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Leeftijd</p>
                    <p className="text-gray-600">18+</p>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Line-up</h2>
          <p className="text-gray-600 text-center mb-12">Wordt binnenkort bekendgemaakt</p>
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="w-24 h-24 bg-purple-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">DJs 2025</h3>
            <p className="text-gray-600 mb-6">
              We zijn druk bezig met het samenstellen van een geweldige line-up!<br />
              Volg ons op sociale media voor de laatste aankondigingen.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://facebook.com/OVKatwijkRijn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 hover:text-purple-600"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/ovkatwijkadrijn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 hover:text-purple-600"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Media */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Sfeerimpressie</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white/50 text-sm">Foto {i}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-6">Foto's van vorige edities komen binnenkort</p>
        </div>
      </section>

      {/* CTA */}
      <section id="tickets" className="py-16 bg-purple-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Dans mee!</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Word lid van de Oranjevereniging en krijg korting op Oranjedance en toegang tot al onze andere evenementen.
          </p>
          <Link
            href="/lid-worden"
            className="inline-block bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-colors"
          >
            Word lid voor €12,50/jaar
          </Link>
        </div>
      </section>
    </>
  );
}
