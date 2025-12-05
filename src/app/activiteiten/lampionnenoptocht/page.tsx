import Link from 'next/link';

export default function LampionnenoptochtPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-yellow-500 to-orange-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-yellow-200 font-medium mb-2">Najaarsfeesten 2025</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Lampionnenoptocht</h1>
          <p className="text-xl lg:text-2xl text-yellow-100 max-w-2xl mb-6">
            Magische kinderoptocht door het dorp met prachtig verlichte lampionnen
          </p>
          <div className="flex flex-wrap gap-4 text-lg">
            <span className="bg-white/20 px-4 py-2 rounded-full">27 augustus 2025</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">Start: 20:00 uur</span>
            <span className="bg-orange-700 px-4 py-2 rounded-full font-bold">Thema: Caribbean</span>
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Over de Lampionnenoptocht</h2>
              <p className="text-gray-700 mb-4">
                De Lampionnenoptocht is een betoverend evenement voor kinderen en hun ouders. Met zelfgemaakte of gekochte lampionnen trekken honderden kinderen door de straten van Katwijk aan den Rijn.
              </p>
              <p className="text-gray-700 mb-4">
                Het thema van 2025 is <strong>Caribbean</strong> - maak je lampion in tropische stijl met felle kleuren, palmbomen, of zeedieren!
              </p>
              <p className="text-gray-700 mb-6">
                De optocht creëert een magische sfeer in het dorp wanneer honderden lichtjes door de avondlucht zweven. Een onvergetelijke ervaring voor jong en oud.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Route & Programma</h3>
              <div className="bg-yellow-50 rounded-xl p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Startpunt: Zanderij</p>
                      <p className="text-gray-600">Verzamelen vanaf 19:30 uur</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Aanrijroute</p>
                      <p className="text-gray-600">Via Zeewinde → Zilderschoon → Salomonszegel</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Start optocht: 20:00 uur</p>
                      <p className="text-gray-600">Duur: ongeveer 1 uur</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tips voor deelname</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Maak of koop een lampion passend bij het thema Caribbean
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Gebruik LED-lichtjes voor veiligheid
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Kom op tijd voor een goede plek in de optocht
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Trek comfortabele schoenen aan
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Praktische info</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span><strong>Datum:</strong> 27 augustus 2025</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span><strong>Start:</strong> 20:00 uur</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <span><strong>Start:</strong> Zanderij</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span><strong>Voor:</strong> Kinderen t/m 12 jaar</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-600 text-white rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Deelname</h3>
                <p className="text-yellow-100 mb-4">
                  Deelname is gratis! Iedereen met een lampion is welkom om mee te lopen.
                </p>
                <p className="text-yellow-100 text-sm">
                  Voertuigen kunnen apart worden ingeschreven via het contactformulier.
                </p>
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
            <Link href="/activiteiten/sloepenstoet" className="bg-white px-6 py-3 rounded-full border hover:border-orange-primary transition-colors">
              Sloepenstoet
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
