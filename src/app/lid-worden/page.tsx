'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LidWordenPage() {
  const [formData, setFormData] = useState({
    voornaam: '',
    achternaam: '',
    email: '',
    telefoon: '',
    adres: '',
    postcode: '',
    plaats: '',
    geboortedatum: '',
    iban: '',
    akkoord: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Bedankt voor uw aanmelding! U ontvangt een bevestiging per e-mail.');
  };

  const voordelen = [
    'Gratis toegang tot alle evenementen',
    'Korting bij sponsorbedrijven',
    'Maandelijkse nieuwsbrief',
    'Stemrecht op ledenvergaderingen',
    'Toegang tot het Oranjevereniging magazine',
    'Deel van een hechte gemeenschap',
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Word lid</h1>
            <p className="text-xl text-orange-100 mb-6">
              Word lid van de Oranjevereniging Katwijk aan den Rijn en steun onze activiteiten voor de gemeenschap.
            </p>
            <div className="inline-block bg-white/20 px-6 py-3 rounded-full">
              <span className="text-3xl font-bold">€12,50</span>
              <span className="text-orange-100"> per jaar</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Voordelen van lidmaatschap</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {voordelen.map((voordeel) => (
              <div key={voordeel} className="flex items-center gap-3 bg-orange-50 rounded-lg p-4">
                <div className="w-8 h-8 bg-orange-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">{voordeel}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Aanmeldformulier</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Persoonlijke gegevens */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Persoonlijke gegevens</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="voornaam" className="block text-sm font-medium text-gray-700 mb-2">
                      Voornaam *
                    </label>
                    <input
                      type="text"
                      id="voornaam"
                      required
                      value={formData.voornaam}
                      onChange={(e) => setFormData({ ...formData, voornaam: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="achternaam" className="block text-sm font-medium text-gray-700 mb-2">
                      Achternaam *
                    </label>
                    <input
                      type="text"
                      id="achternaam"
                      required
                      value={formData.achternaam}
                      onChange={(e) => setFormData({ ...formData, achternaam: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="geboortedatum" className="block text-sm font-medium text-gray-700 mb-2">
                    Geboortedatum *
                  </label>
                  <input
                    type="date"
                    id="geboortedatum"
                    required
                    value={formData.geboortedatum}
                    onChange={(e) => setFormData({ ...formData, geboortedatum: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  />
                </div>
              </div>

              {/* Contactgegevens */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contactgegevens</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefoon" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefoon
                    </label>
                    <input
                      type="tel"
                      id="telefoon"
                      value={formData.telefoon}
                      onChange={(e) => setFormData({ ...formData, telefoon: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="adres" className="block text-sm font-medium text-gray-700 mb-2">
                    Adres *
                  </label>
                  <input
                    type="text"
                    id="adres"
                    required
                    value={formData.adres}
                    onChange={(e) => setFormData({ ...formData, adres: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="Straat en huisnummer"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label htmlFor="postcode" className="block text-sm font-medium text-gray-700 mb-2">
                      Postcode *
                    </label>
                    <input
                      type="text"
                      id="postcode"
                      required
                      value={formData.postcode}
                      onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                      placeholder="1234 AB"
                    />
                  </div>
                  <div>
                    <label htmlFor="plaats" className="block text-sm font-medium text-gray-700 mb-2">
                      Plaats *
                    </label>
                    <input
                      type="text"
                      id="plaats"
                      required
                      value={formData.plaats}
                      onChange={(e) => setFormData({ ...formData, plaats: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Betaalgegevens */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Betaalgegevens</h3>
                <p className="text-sm text-gray-600 mb-4">
                  De contributie van €12,50 per jaar wordt via automatische incasso geïnd.
                </p>
                <div>
                  <label htmlFor="iban" className="block text-sm font-medium text-gray-700 mb-2">
                    IBAN *
                  </label>
                  <input
                    type="text"
                    id="iban"
                    required
                    value={formData.iban}
                    onChange={(e) => setFormData({ ...formData, iban: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="NL00 BANK 0000 0000 00"
                  />
                </div>
              </div>

              {/* Akkoord */}
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.akkoord}
                    onChange={(e) => setFormData({ ...formData, akkoord: e.target.checked })}
                    className="mt-1 w-5 h-5 text-orange-primary border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-600">
                    Ik ga akkoord met de{' '}
                    <Link href="/voorwaarden" className="text-orange-primary hover:text-orange-secondary">
                      algemene voorwaarden
                    </Link>{' '}
                    en het{' '}
                    <Link href="/privacy" className="text-orange-primary hover:text-orange-secondary">
                      privacy statement
                    </Link>
                    . Ik geef toestemming voor automatische incasso van de jaarlijkse contributie. *
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-secondary transition-colors"
              >
                Word lid
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Veelgestelde vragen</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Hoe kan ik opzeggen?</h3>
              <p className="text-gray-600">
                U kunt uw lidmaatschap opzeggen door een e-mail te sturen naar info@oranjeverenigingkatwijk.nl. Opzegging dient voor 1 december te gebeuren voor het volgende jaar.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Wanneer wordt de contributie afgeschreven?</h3>
              <p className="text-gray-600">
                De contributie wordt jaarlijks in januari via automatische incasso afgeschreven.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Kan ik ook vrijwilliger worden?</h3>
              <p className="text-gray-600">
                Jazeker! We zijn altijd op zoek naar vrijwilligers. Neem contact met ons op via het{' '}
                <Link href="/contact" className="text-orange-primary hover:text-orange-secondary">
                  contactformulier
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
