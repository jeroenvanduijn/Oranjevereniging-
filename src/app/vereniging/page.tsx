import Link from 'next/link';

const timeline = [
  { year: '1913', event: 'Oprichting tijdens vergadering in logement De Roskam op 15 oktober' },
  { year: '1920', event: 'Eerste grote Oranjefeesten georganiseerd' },
  { year: '1948', event: 'Viering van het 35-jarig jubileum met recordaantal leden' },
  { year: '1963', event: 'Gouden jubileum - 50 jaar Oranjevereniging' },
  { year: '1988', event: 'Start van de traditie Sloepenstoet' },
  { year: '2000', event: 'Eerste editie van Oranjerock' },
  { year: '2013', event: '100-jarig jubileum - eeuwfeest gevierd' },
  { year: '2023', event: '110 jaar Oranjevereniging - meer dan 2.600 leden' },
];

const bestuur = [
  { name: 'Voorzitter', description: 'Leidt de vereniging en vertegenwoordigt deze naar buiten' },
  { name: 'Secretaris', description: 'Verantwoordelijk voor communicatie en administratie' },
  { name: 'Penningmeester', description: 'Beheert de financiën van de vereniging' },
  { name: 'Algemeen bestuurslid', description: 'Ondersteunt het bestuur bij diverse taken' },
];

const stats = [
  { number: '475', label: 'Vrijwilligers' },
  { number: '2.600+', label: 'Leden' },
  { number: '300+', label: 'Sponsors' },
  { number: '110+', label: 'Jaar traditie' },
];

export default function VerenigingPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-orange-200 font-medium mb-2">Over ons</p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Onze Vereniging</h1>
          <p className="text-xl text-orange-100 max-w-2xl">
            Al meer dan 110 jaar vieren wij de verbondenheid met het Huis van Oranje en bevorderen wij de saamhorigheid in Katwijk aan den Rijn.
          </p>
        </div>
      </section>

      {/* Stats */}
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

      {/* About */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Onze Geschiedenis</h2>
              <p className="text-gray-700 mb-4">
                De Oranjevereniging Katwijk aan den Rijn werd opgericht op 15 oktober 1913 tijdens een vergadering in logement De Roskam. De oprichters hadden een duidelijk doel voor ogen: het vieren van de verbondenheid met het Huis van Oranje en het bevorderen van de saamhorigheid in het dorp.
              </p>
              <p className="text-gray-700 mb-4">
                Door de jaren heen is de vereniging uitgegroeid tot een belangrijk onderdeel van de gemeenschap. Met inmiddels meer dan 2.600 leden en 475 vrijwilligers organiseren we jaarlijks tientallen evenementen voor jong en oud.
              </p>
              <p className="text-gray-700">
                Van het winterprogramma met gezellige activiteiten in De Roskam tot de grootse najaarsfeesten met de befaamde Sloepenstoet en Lampionnenoptocht - er is altijd wat te beleven.
              </p>
            </div>
            <div className="bg-orange-light rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Onze Missie</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-orange-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Verbondenheid vieren</p>
                    <p className="text-gray-600">Met het Huis van Oranje en onze Nederlandse tradities</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-orange-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Saamhorigheid bevorderen</p>
                    <p className="text-gray-600">Door het organiseren van evenementen voor alle inwoners</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-orange-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Tradities bewaren</p>
                    <p className="text-gray-600">En doorgeven aan volgende generaties</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Tijdlijn</h2>
          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 transform lg:-translate-x-px h-full w-0.5 bg-orange-200" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-4 lg:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-primary rounded-full border-4 border-white" />
                  <div className={`ml-12 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                      <span className="text-orange-primary font-bold text-lg">{item.year}</span>
                      <p className="text-gray-700 mt-1">{item.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doelgroepen */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Voor iedereen</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Onze activiteiten zijn voor alle inwoners van Katwijk aan den Rijn
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {['Kinderen', 'Tieners', 'Jongeren', 'Midden groep', 'Senioren', 'Gehandicapten', 'Verzorgingstehuizen'].map((group) => (
              <div key={group} className="bg-orange-50 rounded-xl p-4 text-center">
                <div className="w-12 h-12 bg-orange-primary rounded-full mx-auto mb-3 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="font-medium text-gray-900 text-sm">{group}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bezoekersaantallen */}
      <section className="py-16 bg-blue-accent text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Onze impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold text-orange-primary">~7.000</p>
              <p className="text-xl mt-2">Winterprogramma bezoekers</p>
              <p className="text-gray-300 mt-1">1.000 actieve deelnemers</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-orange-primary">~10.000</p>
              <p className="text-xl mt-2">Voorjaarsprogramma bezoekers</p>
              <p className="text-gray-300 mt-1">3.000 actieve deelnemers</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-orange-primary">~85.000</p>
              <p className="text-xl mt-2">Najaarsfeesten bezoekers</p>
              <p className="text-gray-300 mt-1">6.000 actieve deelnemers</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Word onderdeel van onze vereniging</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Voor slechts €12,50 per jaar steun je onze activiteiten en ben je onderdeel van een geweldige gemeenschap.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/lid-worden"
              className="bg-orange-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-secondary transition-colors"
            >
              Word lid
            </Link>
            <Link
              href="/contact"
              className="border-2 border-orange-primary text-orange-primary px-8 py-3 rounded-full font-semibold hover:bg-orange-primary hover:text-white transition-colors"
            >
              Neem contact op
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
