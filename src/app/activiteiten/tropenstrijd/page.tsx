import Link from 'next/link';

export default function TropenstrijdPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-green-500 to-emerald-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-green-200 font-medium mb-2">Najaarsfeesten 2025</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Tropenstrijd</h1>
          <p className="text-xl lg:text-2xl text-green-100 max-w-2xl mb-6">
            Spannende wedstrijden tussen buurten en verenigingen
          </p>
          <span className="bg-white/20 px-4 py-2 rounded-full">Augustus 2025</span>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Over de Tropenstrijd</h2>
          <p className="text-gray-700 mb-4">
            De Tropenstrijd is een spannende competitie waarbij buurten en verenigingen het tegen elkaar opnemen in diverse spelonderdelen. Het is een fantastische manier om de saamhorigheid in de buurt te versterken.
          </p>
          <p className="text-gray-700 mb-8">
            Teams strijden om de felbegeerde titel en de eeuwige roem in Katwijk aan den Rijn. De sfeer is altijd gezellig en competitief!
          </p>

          <div className="bg-green-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Praktische info</h3>
            <p className="text-gray-600">Meer informatie volgt binnenkort. Houd onze website in de gaten!</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/activiteiten" className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors">
              Alle activiteiten
            </Link>
            <Link href="/contact" className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-600 hover:text-white transition-colors">
              Meer info aanvragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
