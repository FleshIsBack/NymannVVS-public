import React from 'react';
import Link from 'next/link';
import Image from 'next/image';


import Private from '../../../../../public/assets/car_banner.jpeg'
import Erhverv from '../../../../../public/assets/ervherv.jpeg'
export default function IntroSection() {
    return (
        <section className="bg-white pt-16 px-6">
            <div className="max-w-6xl mx-auto">

                {/* Service Areas - Clean design without emojis */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900">
                            Vi servicerer hele Fyn
                        </h2>
                        <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                            Uanset om du bor i Svendborg, Nyborg, Ringe, Faaborg eller andre steder på Fyn,
                            står vi klar med professionel VVS-service til private hjem og erhvervsvirksomheder.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-8 rounded-lg hover:border-primary hover:shadow-lg transition-all">
                            <h3 className="font-bold text-2xl mb-2 text-gray-900">Svendborg</h3>
                            <p className="text-gray-600 text-sm">Vores hovedområde med hurtigste responstid</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-8 rounded-lg hover:border-primary hover:shadow-lg transition-all">
                            <h3 className="font-bold text-2xl mb-2 text-gray-900">Nyborg</h3>
                            <p className="text-gray-600 text-sm">Hurtig og pålidelig VVS-service</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-8 rounded-lg hover:border-primary hover:shadow-lg transition-all">
                            <h3 className="font-bold text-2xl mb-2 text-gray-900">Ringe</h3>
                            <p className="text-gray-600 text-sm">Erfaren lokal VVS-partner</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-8 rounded-lg hover:border-primary hover:shadow-lg transition-all">
                            <h3 className="font-bold text-2xl mb-2 text-gray-900">Faaborg</h3>
                            <p className="text-gray-600 text-sm">Professionel service på hele Fyn</p>
                        </div>
                    </div>
                </div>

                {/* Services Overview with Images */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold mb-10 text-center text-gray-900">
                        Vores VVS-services
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Private Services */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="relative h-48">
                                <Image
                                    src={Private}
                                    alt="VVS service til private i Svendborg"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                                    Til private
                                </h3>
                                <ul className="space-y-3 text-gray-700">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Badeværelsesrenovering</strong> – Fra planlægning til færdigt resultat</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Varmepumper og gulvvarme</strong> – Energieffektive løsninger</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Vandrør og vandinstallationer</strong> – Installation og reparation</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Service og vedligeholdelse</strong> – Forebyggende VVS-service</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Business Services */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="relative h-48">
                                <Image
                                    src={Erhverv}
                                    alt="VVS til erhverv og nybyggeri på Fyn"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                                    Til erhverv og nybyggeri
                                </h3>
                                <ul className="space-y-3 text-gray-700">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Nybyggeri</strong> – Komplette VVS-installationer</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Erhvervsrenoveringer</strong> – VVS til kontor og industri</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Serviceaftaler</strong> – Fast vedligeholdelse</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-3 text-xl">✓</span>
                                        <span><strong>Projektstyring</strong> – Koordinering med andre faggrupper</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust Signals - Minimal icons in primary color */}
                <div className="mb-16">
                    <h3 className="text-3xl font-bold mb-10 text-center text-gray-900">
                        Derfor vælger kunderne Nymann VVS
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h4 className="font-bold text-xl mb-3 text-gray-900">30+ års erfaring</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Grundlagt i 2022&apos;erne har vi over tre årtiers erfaring med VVS-arbejde.
                                Vi kender området og har løst tusindvis af opgaver for tilfredse kunder.
                            </p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h4 className="font-bold text-xl mb-3 text-gray-900">Autoriseret installatør</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Som fuldt autoriseret VVS-virksomhed lever vi op til alle lovkrav og
                                sikkerhedsstandarder. Du kan stole på fagligt korrekt arbejde hver gang.
                            </p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h4 className="font-bold text-xl mb-3 text-gray-900">Kvalitet og service</h4>
                            <p className="text-gray-600 leading-relaxed">
                                Vi går aldrig på kompromis med kvaliteten. Fra materialevalg til færdigt
                                arbejde leverer vi håndværk i topklasse med fokus på din tilfredshed.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Emergency CTA - Cleaner design */}
                <div className="bg-white border-2 border-gray-200 rounded-lg p-10 text-center hover:border-primary transition-colors">
                    <div className="max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            Har du brug for akut VVS-hjælp?
                        </h3>
                        <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                            Ved akutte problemer som vandrørsbrud eller vandskade står vi klar til at hjælpe
                            dig hurtigst muligt i Svendborg og på hele Fyn.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a
                                href="tel:+4541333444"
                                className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors text-xl"
                            >
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                41 33 34 44
                            </a>
                            <span className="text-gray-500">eller</span>
                            <Link
                                href="/kontakt"
                                className="inline-block bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                            >
                                Send en besked
                            </Link>
                        </div>
                        <p className="mt-6 text-sm text-gray-500">
                            Mandag-Fredag: 07:00-16:00 | Weekend: Efter aftale
                        </p>
                    </div>
                </div>

                {/* Final CTA */}
            </div>
        </section>
    );
}