import Link from 'next/link';

const hoofdsponsors = [
  { name: "Partytentverhuur 'Dé Tent'", website: 'detent.nl' },
  { name: 'Van der Plas Group', website: 'floraltradegroup.com' },
  { name: 'Van Poelgeest BMW/MINI', website: 'vanpoelgeest.nl' },
  { name: 'Technisch ontwerp & tekenbureau AVD B.V.', website: '' },
  { name: 'Goodlife Foods Katwijk', website: '' },
  { name: 'Haasnoot Bruggen BV', website: '' },
];

const sponsors = [
  'VOKR - Vereniging Ondernemersbelang Katwijk aan den Rijn',
  'B&J Verhuur',
  'GBI Van Dijk Sassenheim',
  'Novèns Accountants Katwijk',
  'Cornelis Vrolijk Visserijmaatschappij',
  'KBM Groep',
  'Bakkerij Van der Poel',
  'Autobedrijf Remmerswaal',
  'Schildersbedrijf De Jong',
  'Bouwbedrijf Katwijk',
  'Elektra Installaties Rijn',
  'Tuincentrum Overduin',
];

const sponsorBenefits = [
  {
    title: 'Zichtbaarheid',
    description: 'Uw logo op al onze evenementen, website en promotiematerialen',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: 'Bereik',
    description: 'Bereik jaarlijks meer dan 85.000 bezoekers tijdens onze evenementen',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Community',
    description: 'Verbind uw merk met de lokale gemeenschap en tradities',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Netwerk',
    description: 'Maak deel uit van een netwerk van 200+ ondernemers',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function SponsorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Onze Sponsors</h1>
          <p className="text-xl text-orange-100 max-w-2xl">
            Dankzij meer dan 300 sponsors kunnen wij jaarlijks geweldige evenementen organiseren voor de gemeenschap.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-primary">300+</p>
              <p className="text-gray-600 mt-1">Sponsors</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-primary">200</p>
              <p className="text-gray-600 mt-1">Bedrijven in sponsorgroep</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-primary">85.000</p>
              <p className="text-gray-600 mt-1">Bezoekers bereik</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-primary">110+</p>
              <p className="text-gray-600 mt-1">Jaar samenwerking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hoofdsponsors */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Hoofdsponsors</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Onze hoofdsponsors maken het mogelijk om grootse evenementen te organiseren
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hoofdsponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="bg-white border-2 border-orange-200 rounded-xl p-8 text-center card-hover"
              >
                <div className="w-20 h-20 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-orange-primary font-bold text-2xl">
                    {sponsor.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{sponsor.name}</h3>
                {sponsor.website && (
                  <p className="text-orange-primary text-sm">{sponsor.website}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Sponsors</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor}
                className="bg-white rounded-lg p-4 text-center border border-gray-100"
              >
                <p className="text-gray-700 font-medium text-sm">{sponsor}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-8">En nog 280+ andere bedrijven...</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Waarom sponsor worden?</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Als sponsor van de Oranjevereniging profiteert u van vele voordelen
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sponsorBenefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center text-orange-primary">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-accent text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Word ook sponsor</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Sluit u aan bij ons netwerk van 300+ sponsors en verbind uw merk met de lokale gemeenschap.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-orange-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-secondary transition-colors"
            >
              Neem contact op
            </Link>
            <a
              href="mailto:sponsors@oranjeverenigingkatwijk.nl"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Mail ons
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
