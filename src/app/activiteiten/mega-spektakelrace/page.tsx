import Link from 'next/link';

export default function MegaSpektakelracePage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-red-500 to-pink-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-red-200 font-medium mb-2">Najaarsfeesten 2025</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Mega Spektakelrace</h1>
          <p className="text-xl lg:text-2xl text-red-100 max-w-2xl mb-6">
            Een spectaculaire race vol hindernissen en uitdagingen
          </p>
          <span className="bg-white/20 px-4 py-2 rounded-full">Augustus 2025</span>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Over de Mega Spektakelrace</h2>
          <p className="text-gray-700 mb-4">
            De Mega Spektakelrace is een actie-evenement waarbij deelnemers een parcours vol hindernissen en uitdagingen moeten afleggen. Van modderpoelen tot klimwanden - alles komt voorbij!
          </p>
          <p className="text-gray-700 mb-8">
            Dit evenement is geschikt voor iedereen die houdt van een sportieve uitdaging en niet bang is om vies te worden!
          </p>

          <div className="bg-red-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Praktische info</h3>
            <p className="text-gray-600">Meer informatie en inschrijving volgen binnenkort. Houd onze website in de gaten!</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/activiteiten" className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors">
              Alle activiteiten
            </Link>
            <Link href="/contact" className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-red-600 hover:text-white transition-colors">
              Meer info aanvragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
