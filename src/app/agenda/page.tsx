import Link from 'next/link';

const events = [
  {
    month: 'December 2025',
    items: [
      {
        title: 'Kerstboutverloting',
        date: 'Zaterdag 20 december',
        time: '14:30 uur',
        location: 'De Roskam',
        description: 'Traditionele kerstboutverloting voor alle leden.',
        category: 'Winterprogramma',
        highlight: false,
      },
      {
        title: 'Oudjaarsborrel',
        date: 'Woensdag 31 december',
        time: '16:00 uur',
        location: 'De Roskam',
        description: 'Gezellig het oude jaar uitluiden met een drankje.',
        category: 'Winterprogramma',
        highlight: false,
      },
    ],
  },
  {
    month: 'Januari 2026',
    items: [
      {
        title: 'Avondbingo',
        date: 'Woensdag 28 januari',
        time: '20:00 uur',
        location: 'De Roskam',
        description: 'Gezellige bingoavond met mooie prijzen.',
        category: 'Winterprogramma',
        highlight: false,
      },
      {
        title: 'Roskam Live',
        date: 'Zaterdag 31 januari',
        time: '20:30 uur',
        location: 'De Roskam',
        description: 'Live muziekavond met lokale artiesten.',
        category: 'Winterprogramma',
        highlight: false,
      },
    ],
  },
  {
    month: 'Augustus 2025',
    items: [
      {
        title: 'Oranjedance',
        date: 'Zaterdag 23 augustus',
        time: '20:00 uur',
        location: 'Katwijk a/d Rijn',
        description: 'Het grootste dancefestival van de regio met top DJs.',
        category: 'Festival',
        highlight: true,
      },
      {
        title: 'Lampionnenoptocht',
        date: 'Woensdag 27 augustus',
        time: '20:00 uur',
        location: 'Start: Zanderij',
        description: 'Magische kinderoptocht met verlichte lampionnen. Thema: Caribbean!',
        category: 'Najaarsfeesten',
        highlight: true,
      },
      {
        title: 'Sloepenstoet',
        date: 'Vrijdag 29 augustus',
        time: '20:30 uur',
        location: 'Start: Katwijkse Zeeverkenners',
        description: 'Spectaculaire botenparade met tot 100 versierde sloepen. Thema: Caribbean!',
        category: 'Najaarsfeesten',
        highlight: true,
      },
    ],
  },
];

const categories = [
  { name: 'Alles', color: 'bg-gray-100 text-gray-700' },
  { name: 'Winterprogramma', color: 'bg-blue-100 text-blue-700' },
  { name: 'Voorjaarsprogramma', color: 'bg-green-100 text-green-700' },
  { name: 'Najaarsfeesten', color: 'bg-orange-100 text-orange-700' },
  { name: 'Festival', color: 'bg-purple-100 text-purple-700' },
];

export default function AgendaPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Agenda</h1>
          <p className="text-xl text-orange-100 max-w-2xl">
            Bekijk alle aankomende evenementen van de Oranjevereniging
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b sticky top-20 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${cat.color} hover:opacity-80`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {events.map((monthGroup) => (
            <div key={monthGroup.month} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 sticky top-36 bg-gray-50 py-2">
                {monthGroup.month}
              </h2>
              <div className="space-y-4">
                {monthGroup.items.map((event) => (
                  <div
                    key={event.title}
                    className={`bg-white rounded-xl p-6 shadow-sm border ${
                      event.highlight ? 'border-orange-300 ring-2 ring-orange-100' : 'border-gray-100'
                    } card-hover`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-orange-100 rounded-xl flex flex-col items-center justify-center">
                          <svg className="w-8 h-8 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            event.category === 'Festival' ? 'bg-purple-100 text-purple-700' :
                            event.category === 'Najaarsfeesten' ? 'bg-orange-100 text-orange-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {event.category}
                          </span>
                          {event.highlight && (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500 text-white">
                              Highlight
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mb-3">{event.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <span className="flex items-center gap-1 text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {event.date}
                          </span>
                          <span className="flex items-center gap-1 text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {event.time}
                          </span>
                          <span className="flex items-center gap-1 text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {event.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Mis geen enkel evenement</h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Word lid en ontvang updates over alle activiteiten van de Oranjevereniging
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
