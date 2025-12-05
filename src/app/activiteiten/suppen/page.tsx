import Link from 'next/link';

export default function SuppenPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-teal-500 to-blue-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-teal-200 font-medium mb-2">Najaarsfeesten 2025</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Katwijks Kampioenschap Suppen</h1>
          <p className="text-xl lg:text-2xl text-teal-100 max-w-2xl mb-6">
            Wie wordt de beste supboarder van Katwijk?
          </p>
          <span className="bg-white/20 px-4 py-2 rounded-full">Augustus 2025</span>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Over het Suppen Kampioenschap</h2>
          <p className="text-gray-700 mb-4">
            Het Katwijks Kampioenschap Suppen is dé watersporthappening van de najaarsfeesten. Deelnemers strijden op een supboard om de titel van beste supboarder van Katwijk.
          </p>
          <p className="text-gray-700 mb-8">
            Of je nu een ervaren supboarder bent of nog nooit op een board hebt gestaan - er zijn categorieën voor elk niveau. Het belangrijkste is plezier hebben op het water!
          </p>

          <div className="bg-teal-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Praktische info</h3>
            <p className="text-gray-600">Meer informatie en inschrijving volgen binnenkort. Houd onze website in de gaten!</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/activiteiten" className="bg-teal-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors">
              Alle activiteiten
            </Link>
            <Link href="/contact" className="border-2 border-teal-600 text-teal-600 px-6 py-3 rounded-full font-semibold hover:bg-teal-600 hover:text-white transition-colors">
              Meer info aanvragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
