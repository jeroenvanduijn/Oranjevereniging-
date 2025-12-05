import Link from 'next/link';

const upcomingEvents = [
  {
    title: 'Kerstboutverloting',
    date: '20 december 2025',
    time: '14:30 uur',
    location: 'De Roskam',
    href: '/agenda',
  },
  {
    title: 'Oudjaarsborrel',
    date: '31 december 2025',
    time: '16:00 uur',
    location: 'De Roskam',
    href: '/agenda',
  },
  {
    title: 'Avondbingo',
    date: '28 januari 2026',
    time: '20:00 uur',
    location: 'De Roskam',
    href: '/agenda',
  },
  {
    title: 'Roskam Live',
    date: '31 januari 2026',
    time: '20:30 uur',
    location: 'De Roskam',
    href: '/agenda',
  },
];

const stats = [
  { number: '475', label: 'Vrijwilligers' },
  { number: '2.600', label: 'Leden' },
  { number: '300+', label: 'Sponsors' },
  { number: '85.000', label: 'Bezoekers per jaar' },
];

const highlights = [
  {
    title: 'Oranjerock',
    description: 'Het grootste muziekfestival van Katwijk aan den Rijn met live bands en artiesten.',
    href: '/oranjerock',
    color: 'from-orange-500 to-red-600',
  },
  {
    title: 'Oranjedance',
    description: 'Dance festival op 23 augustus met de beste DJs en een fantastische sfeer.',
    href: '/oranjedance',
    color: 'from-purple-500 to-pink-600',
  },
  {
    title: 'Sloepenstoet',
    description: 'Spectaculaire botenparade met tot 100 versierde sloepen. Thema 2025: Caribbean!',
    href: '/activiteiten/sloepenstoet',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'Lampionnenoptocht',
    description: 'Magische kinderoptocht door het dorp met prachtig verlichte lampionnen.',
    href: '/activiteiten/lampionnenoptocht',
    color: 'from-yellow-500 to-orange-600',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative hero-gradient text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-white rounded-full" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-orange-200 font-medium mb-4">Sinds 1913</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Oranjevereniging<br />Katwijk a/d Rijn
            </h1>
            <p className="text-xl lg:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto">
              Al meer dan 110 jaar vieren wij samen de verbondenheid met het Huis van Oranje en bevorderen wij de saamhorigheid in ons dorp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/agenda"
                className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-100 transition-colors"
              >
                Bekijk agenda
              </Link>
              <Link
                href="/lid-worden"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
              >
                Word lid
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl lg:text-5xl font-bold text-orange-primary">{stat.number}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Aankomende evenementen</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Bekijk wat er binnenkort te doen is bij de Oranjevereniging
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map((event) => (
              <Link
                key={event.title}
                href={event.href}
                className="bg-white rounded-xl p-6 shadow-md card-hover border border-gray-100"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{event.title}</h3>
                <p className="text-orange-primary font-medium">{event.date}</p>
                <p className="text-gray-600">{event.time}</p>
                <p className="text-gray-500 text-sm mt-2">{event.location}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/agenda"
              className="inline-flex items-center text-orange-primary hover:text-orange-secondary font-semibold"
            >
              Bekijk volledige agenda
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Onze hoogtepunten</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Van muziekfestivals tot spectaculaire optochten - er is voor iedereen wat te beleven
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-2xl aspect-[16/9] card-hover"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <h3 className="text-2xl lg:text-3xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/90">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 lg:py-24 bg-orange-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Over onze vereniging
              </h2>
              <p className="text-gray-700 mb-4">
                De Oranjevereniging Katwijk aan den Rijn werd opgericht op 15 oktober 1913 tijdens een vergadering in logement De Roskam. Sindsdien zijn we uitgegroeid tot een levendige vereniging met meer dan 2.600 leden.
              </p>
              <p className="text-gray-700 mb-6">
                Ons doel is de verbondenheid met het Huis van Oranje te vieren en de saamhorigheid in het dorp te bevorderen. Met 475 vrijwilligers organiseren we jaarlijks evenementen voor jong en oud.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/vereniging"
                  className="bg-orange-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-secondary transition-colors text-center"
                >
                  Lees meer over ons
                </Link>
                <Link
                  href="/lid-worden"
                  className="border-2 border-orange-primary text-orange-primary px-6 py-3 rounded-full font-semibold hover:bg-orange-primary hover:text-white transition-colors text-center"
                >
                  Word lid voor €12,50/jaar
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="font-bold text-xl mb-6 text-gray-900">Onze doelgroepen</h3>
              <ul className="space-y-3">
                {['Kinderen', 'Tieners', 'Jongeren', 'Midden groep', 'Senioren', 'Gehandicapten', 'Bewoners verzorgingstehuizen'].map((group) => (
                  <li key={group} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{group}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-blue-accent text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Word onderdeel van onze gemeenschap
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Steun onze activiteiten en wordt lid van de Oranjevereniging. Voor slechts €12,50 per jaar draag je bij aan onze mooie tradities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/lid-worden"
              className="bg-orange-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-secondary transition-colors"
            >
              Word nu lid
            </Link>
            <Link
              href="/sponsors"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Word sponsor
            </Link>
          </div>
        </div>
      </section>

      {/* Sponsors Preview */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Onze hoofdsponsors</h2>
            <p className="text-gray-600">Mede mogelijk gemaakt door meer dan 300 sponsors</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-70">
            {['De Tent', 'Van der Plas Group', 'Van Poelgeest', 'Goodlife Foods', 'Haasnoot Bruggen', 'KBM Groep'].map((sponsor) => (
              <div key={sponsor} className="text-center p-4">
                <div className="h-12 flex items-center justify-center">
                  <span className="text-gray-500 font-medium">{sponsor}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/sponsors"
              className="text-orange-primary hover:text-orange-secondary font-semibold"
            >
              Bekijk alle sponsors →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
