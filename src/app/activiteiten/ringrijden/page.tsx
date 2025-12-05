import Link from 'next/link';

export default function RingrijdenPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-purple-500 to-violet-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-purple-200 font-medium mb-2">Najaarsfeesten 2025</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Ringrijden</h1>
          <p className="text-xl lg:text-2xl text-purple-100 max-w-2xl mb-6">
            Traditioneel ringrijden op de fiets
          </p>
          <span className="bg-white/20 px-4 py-2 rounded-full">Augustus 2025</span>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Over het Ringrijden</h2>
          <p className="text-gray-700 mb-4">
            Ringrijden is een traditionele Hollandse sport waarbij deelnemers op een fiets door een parcours rijden en proberen met een stokje ringen te steken die aan een lijn hangen.
          </p>
          <p className="text-gray-700 mb-8">
            Dit evenement vraagt om behendigheid, concentratie en een beetje geluk. Het is een gezellige wedstrijd waar jong en oud aan mee kunnen doen.
          </p>

          <div className="bg-purple-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Praktische info</h3>
            <p className="text-gray-600">Meer informatie en inschrijving volgen binnenkort. Houd onze website in de gaten!</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/activiteiten" className="bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors">
              Alle activiteiten
            </Link>
            <Link href="/contact" className="border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-colors">
              Meer info aanvragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
