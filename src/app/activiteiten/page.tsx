import Link from 'next/link';

const activiteiten = [
  {
    title: 'Sloepenstoet',
    description: 'Spectaculaire botenparade met tot 100 versierde sloepen door de wateren van Katwijk aan den Rijn.',
    date: '29 augustus 2025',
    href: '/activiteiten/sloepenstoet',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'Lampionnenoptocht',
    description: 'Magische kinderoptocht door het dorp met prachtig verlichte lampionnen.',
    date: '27 augustus 2025',
    href: '/activiteiten/lampionnenoptocht',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    title: 'Tropenstrijd',
    description: 'Spannende wedstrijden tussen buurten en verenigingen.',
    date: 'Augustus 2025',
    href: '/activiteiten/tropenstrijd',
    color: 'from-green-500 to-emerald-600',
  },
  {
    title: 'Mega Spektakelrace',
    description: 'Een spectaculaire race vol hindernissen en uitdagingen.',
    date: 'Augustus 2025',
    href: '/activiteiten/mega-spektakelrace',
    color: 'from-red-500 to-pink-600',
  },
  {
    title: 'Katwijks Kampioenschap Suppen',
    description: 'Wie wordt de beste supboarder van Katwijk?',
    date: 'Augustus 2025',
    href: '/activiteiten/suppen',
    color: 'from-teal-500 to-blue-600',
  },
  {
    title: 'Ringrijden',
    description: 'Traditioneel ringrijden op de fiets.',
    date: 'Augustus 2025',
    href: '/activiteiten/ringrijden',
    color: 'from-purple-500 to-violet-600',
  },
];

export default function ActiviteitenPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Activiteiten</h1>
          <p className="text-xl text-orange-100 max-w-2xl">
            Van spectaculaire botenparades tot gezellige kinderoptochten - er is voor iedereen wat te beleven.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activiteiten.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] card-hover"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <span className="text-sm text-white/80 mb-2">{item.date}</span>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/90 text-sm">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Festivals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/oranjerock"
              className="group relative overflow-hidden rounded-2xl aspect-[16/9] card-hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-3xl font-bold mb-2">Oranjerock</h3>
                <p className="text-white/90">Het grootste muziekfestival van Katwijk aan den Rijn</p>
              </div>
            </Link>
            <Link
              href="/oranjedance"
              className="group relative overflow-hidden rounded-2xl aspect-[16/9] card-hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-3xl font-bold mb-2">Oranjedance</h3>
                <p className="text-white/90">Dance festival met de beste DJs</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Wil je meedoen?</h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Word lid en doe mee aan al onze activiteiten en evenementen
          </p>
          <Link
            href="/lid-worden"
            className="inline-block bg-orange-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-secondary transition-colors"
          >
            Word lid
          </Link>
        </div>
      </section>
    </>
  );
}
