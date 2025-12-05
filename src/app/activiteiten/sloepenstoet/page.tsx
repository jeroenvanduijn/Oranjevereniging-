import Link from 'next/link';

export default function SloepenstoetPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-500 to-cyan-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-blue-200 font-medium mb-2">Najaarsfeesten 2025</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Sloepenstoet</h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-2xl mb-6">
            Spectaculaire botenparade met tot 100 versierde sloepen door de wateren van Katwijk aan den Rijn
          </p>
          <div className="flex flex-wrap gap-4 text-lg">
            <span className="bg-white/20 px-4 py-2 rounded-full">29 augustus 2025</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">Start: 20:30 uur</span>
            <span className="bg-orange-500 px-4 py-2 rounded-full font-bold">Thema: Caribbean</span>
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Over de Sloepenstoet</h2>
              <p className="text-gray-700 mb-4">
                De Sloepenstoet is een van de hoogtepunten van de najaarsfeesten. Tot 100 boten kunnen inschrijven voor deze spectaculaire botenparade door de wateren van Katwijk aan den Rijn.
              </p>
              <p className="text-gray-700 mb-4">
                Deelnemers versieren hun boot volgens het jaarlijkse thema. In 2025 is het thema <strong>Caribbean</strong> - tijd voor tropische sferen, felle kleuren en zomerse vibes!
              </p>
              <p className="text-gray-700 mb-6">
                Duizenden toeschouwers staan langs de route om de prachtig versierde boten te bewonderen. De sfeer is onbeschrijfelijk als de verlichte sloepen langzaam door het water glijden.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">De Route</h3>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <ol className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                    <div>
                      <p className="font-semibold">Start: Katwijkse Zeeverkenners</p>
                      <p className="text-gray-600">Verzamelen en briefing</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                    <div>
                      <p className="font-semibold">Richting Valkenburg</p>
                      <p className="text-gray-600">Langs de Oude Rijn</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                    <div>
                      <p className="font-semibold">Draaipunt: Oud gemeentehuis</p>
                      <p className="text-gray-600">Keerpunt van de route</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                    <div>
                      <p className="font-semibold">Finish: Langs Overrijn en Roskam</p>
                      <p className="text-gray-600">Terug naar startpunt</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Praktische info</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span><strong>Datum:</strong> 29 augustus 2025</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span><strong>Start:</strong> 20:30 uur</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <span><strong>Start:</strong> Katwijkse Zeeverkenners</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span><strong>Briefing:</strong> 28 aug, 19:00 uur</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-900 text-white rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Meedoen?</h3>
                <p className="text-blue-100 mb-4">
                  Tot 100 boten kunnen inschrijven. Schrijf je boot nu in en doe mee aan dit spectaculaire evenement!
                </p>
                <Link
                  href="/contact"
                  className="block w-full bg-orange-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                >
                  Schrijf je in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Bekijk ook andere activiteiten</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/activiteiten/lampionnenoptocht" className="bg-white px-6 py-3 rounded-full border hover:border-orange-primary transition-colors">
              Lampionnenoptocht
            </Link>
            <Link href="/oranjerock" className="bg-white px-6 py-3 rounded-full border hover:border-orange-primary transition-colors">
              Oranjerock
            </Link>
            <Link href="/oranjedance" className="bg-white px-6 py-3 rounded-full border hover:border-orange-primary transition-colors">
              Oranjedance
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
