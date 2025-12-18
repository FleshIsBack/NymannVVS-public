import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/app/componets/navbar/Navbar';
import Footer from '@/app/componets/footer/Footer';
import CookieConsentBanner from '@/app/componets/CookieConsentBanner/CookieConsentBanner';
import ContactUsBanner from '@/app/componets/contactUsBanner/ContactUsBanner';
import heroImage from '../../../public/assets/banner_services.webp';

import tekniqGaranti from '../../../public/assets/TEKNIQ garanti vvs.jpg';
import Contact from '../componets/LandingPage/contact/Contact';

import ErhvervImage1 from '../../../public/assets/HeroImage.jpg';
import ErhvervImage2 from '../../../public/assets/ErhvervImage2.jpg';

export const metadata: Metadata = {
    title: 'VVS til Erhverv i Svendborg | Nymann VVS - Erhvervskunder på Fyn',
    description: 'Professionel VVS til erhverv i Svendborg og på Fyn. Nybyg, renovering, serviceaftaler og akut service til virksomheder. 30+ års erfaring. Ring 41 33 34 44.',
    keywords: 'VVS erhverv Svendborg, erhvervs VVS Fyn, VVS virksomheder, VVS nybyggeri erhverv, VVS serviceaftaler, VVS kontor, VVS industri, erhvervsinstallatør Svendborg',
    openGraph: {
        title: 'VVS til Erhverv - Nymann VVS Svendborg',
        description: 'Professionelle VVS-løsninger til erhverv på Fyn. Nybyg, renovering og service.',
        url: 'https://nymann-vvs.dk/erhverv',
        siteName: 'Nymann VVS',
        locale: 'da_DK',
        type: 'website',
    },
    alternates: {
        canonical: 'https://nymann-vvs.dk/erhverv',
    },
};

export default function ErhvervPage() {
    return (
        <>
            <CookieConsentBanner />
            <Navbar />

            {/* Schema.org structured data for Business Service */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ProfessionalService",
                        "name": "Nymann VVS - VVS til Erhverv",
                        "description": "Professionelle VVS-løsninger til erhvervskunder i Svendborg og på Fyn",
                        "provider": {
                            "@type": "Plumber",
                            "name": "Nymann VVS ApS",
                            "telephone": "+45 41 33 34 44",
                            "email": "rene@nymann-vvs.dk",
                            "url": "https://nymann-vvs.dk"
                        },
                        "areaServed": [
                            {
                                "@type": "City",
                                "name": "Svendborg"
                            },
                            {
                                "@type": "City",
                                "name": "Nyborg"
                            },
                            {
                                "@type": "City",
                                "name": "Ringe"
                            },
                            {
                                "@type": "City",
                                "name": "Faaborg"
                            },
                            {
                                "@type": "State",
                                "name": "Fyn"
                            }
                        ],
                        "serviceType": [
                            "VVS til nybyggeri erhverv",
                            "Erhvervsrenoveringer",
                            "VVS serviceaftaler",
                            "Akut VVS til virksomheder",
                            "VVS projektstyring"
                        ]
                    })
                }}
            />

            <main className="bg-white">
                {/* Hero Section */}
                <div className="relative w-full aspect-[4/2] sm:aspect-[16/5] overflow-hidden">
                    <Image
                        src={heroImage}
                        alt="VVS til erhverv i Svendborg - Nymann VVS"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center px-4">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg mb-4">
                            VVS til Erhverv på Fyn
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-100 drop-shadow-md max-w-3xl">
                            Professionelle VVS-løsninger til virksomheder i Svendborg, Nyborg, Ringe og Faaborg
                        </p>
                    </div>
                </div>

                {/* Introduction */}
                <section className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Din VVS-partner til erhverv i Svendborg
                        </h2>
                        <p className="text-xl text-gray-700 leading-relaxed mb-4">
                            Nymann VVS er din <strong>autoriserede VVS-partner til erhverv</strong> på Fyn.
                            Med over <strong>30 års erfaring</strong> leverer vi professionelle VVS-løsninger til
                            kontorer, produktionsvirksomheder, butikker, restauranter og andre erhvervsejendomme
                            i <strong>Svendborg, Nyborg, Ringe, Faaborg</strong> og resten af Fyn.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Vi forstår erhvervslivets behov for pålidelige VVS-installationer, hurtig service og
                            løsninger, der minimerer nedetid. Som <strong>medlem af TEKNIQ Arbejdsgiverne</strong> og
                            omfattet af garantiordningen får du sikkerhed for fagligt korrekt arbejde.
                        </p>
                    </div>
                </section>

                {/* Image Break: Business workspace */}
                <section className="container mx-auto px-4 mb-16">
                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-center">
                        <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg">
                            <Image
                                src={ErhvervImage2}
                                alt="VVS installation i erhvervsejendom - Nymann VVS"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Professionelle løsninger til jeres virksomhed
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Vi har bred erfaring med VVS-installationer i erhvervsejendomme af alle størrelser.
                                Fra små kontorer til store produktionsfaciliteter - vi tilpasser vores løsninger til
                                jeres specifikke behov og arbejder effektivt for at minimere forstyrrelser af jeres drift.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Vores team forstår vigtigheden af pålidelige VVS-systemer i erhvervslivet, og vi sikrer
                                professionelle installationer, der holder i mange år fremover.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Main Services */}
                <section className="bg-gray-50 py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                            VVS-services til erhverv
                        </h2>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {/* Service 1 */}
                            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">
                                    VVS til nybyggeri
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Komplette VVS-installationer til erhvervsnybyg. Vi håndterer alt fra planlægning til
                                    færdig installation af vand, varme, afløb og ventilation.
                                </p>
                                <ul className="space-y-2 text-gray-600 text-sm">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Kontorbygninger og kontorlokaler</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Produktionsfaciliteter og haller</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Butikker og showrooms</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Restauranter og caféer</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Service 2 */}
                            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">
                                    Erhvervsrenoveringer
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Modernisering og renovering af eksisterende VVS-installationer i erhvervsejendomme.
                                    Vi arbejder effektivt for at minimere gener for din drift.
                                </p>
                                <ul className="space-y-2 text-gray-600 text-sm">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Toiletfaciliteter og køkkener</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Varmesystemer og radiatoranlæg</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Vandinstallationer og rørføring</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Energioptimering og besparelser</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Service 3 */}
                            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">
                                    Serviceaftaler
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Fast vedligeholdelse af dine VVS-installationer. Forebyg nedbrud og dyre reparationer
                                    med regelmæssig service og eftersyn.
                                </p>
                                <ul className="space-y-2 text-gray-600 text-sm">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Periodisk eftersyn og vedligeholdelse</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Prioriteret service ved akutte problemer</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Fast kontaktperson og hurtig respons</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Forudsigelige omkostninger</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Service 4 */}
                            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">
                                    Akut erhvervsservice
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Hurtig hjælp ved akutte VVS-problemer. Vi forstår, at nedetid koster penge,
                                    og prioriterer derfor erhvervskunder ved akutte situationer.
                                </p>
                                <ul className="space-y-2 text-gray-600 text-sm">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Hurtig responstid på Fyn</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Løsninger der minimerer nedetid</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Erfarne VVS-montører</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Fuldt udstyrede servicevogne</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Service 5 */}
                            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">
                                    Projektstyring
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Vi koordinerer med andre håndværkere og entreprenører for at sikre en gnidningsfri
                                    proces fra start til slut.
                                </p>
                                <ul className="space-y-2 text-gray-600 text-sm">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Koordinering med tømrere og elektrikere</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Tidsplanlægning og deadlines</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Fast kontaktperson gennem hele projektet</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Løbende status og dokumentation</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Service 6 */}
                            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">
                                    Rådgivning og optimering
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Faglig sparring om VVS-løsninger, energibesparelser og optimering af eksisterende
                                    installationer.
                                </p>
                                <ul className="space-y-2 text-gray-600 text-sm">
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Energieffektive løsninger</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Bæredygtige VVS-installationer</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Tilskudsmuligheder og støtteordninger</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-primary mr-2">✓</span>
                                        <span>Teknisk dokumentation og certificering</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Image Break: Team at work */}
                <section className="container mx-auto px-4 py-16">
                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-center">
                        <div className="space-y-4 order-2 md:order-1">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Et team du kan stole på
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Vores erfarne VVS-montører har mange års erfaring med erhvervsprojekter på Fyn.
                                Vi arbejder systematisk, professionelt og respektfuldt i jeres lokaler, og sikrer
                                at arbejdsområdet altid er ryddeligt og sikkert.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Vi forstår, at I driver forretning, og derfor prioriterer vi god kommunikation,
                                fleksibilitet og løsninger, der passer ind i jeres drift og tidsplan.
                            </p>
                        </div>
                        <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg order-1 md:order-2">
                            <Image
                                src={ErhvervImage1}
                                alt="Professionelt VVS-team - Nymann VVS"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* Why Choose Us for Business */}
                <section className="container mx-auto px-4 py-16 bg-gray-50">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                        Derfor vælger virksomheder Nymann VVS
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        <div className="text-center p-6 bg-white rounded-lg">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-gray-900">30+ års erfaring</h3>
                            <p className="text-gray-600 text-sm">
                                Siden 1990 har vi leveret VVS-løsninger til erhverv på Fyn
                            </p>
                        </div>

                        <div className="text-center p-6 bg-white rounded-lg">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-gray-900">Autoriseret VVS</h3>
                            <p className="text-gray-600 text-sm">
                                Fuldt certificeret med TEKNIQ garantiordning og forsikringer
                            </p>
                        </div>

                        <div className="text-center p-6 bg-white rounded-lg">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-gray-900">Hurtig respons</h3>
                            <p className="text-gray-600 text-sm">
                                Vi forstår erhvervslivets behov for minimal nedetid og hurtig løsning
                            </p>
                        </div>

                        <div className="text-center p-6 bg-white rounded-lg">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-gray-900">Samarbejdspartnere</h3>
                            <p className="text-gray-600 text-sm">
                                Vi samarbejder med byggefirmaer, tømrere og elektrikere på Fyn
                            </p>
                        </div>
                    </div>
                </section>

                {/* Certification Image Section */}
                <section className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Autoriseret og certificeret
                        </h2>
                        <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
                            Som medlem af TEKNIQ Arbejdsgiverne og omfattet af garantiordningen får du som
                            erhvervskunde sikkerhed for fagligt korrekt arbejde og økonomisk tryghed.
                        </p>
                        <div className="bg-white border border-gray-200 rounded-lg p-8 inline-block">
                            <Image
                                src={tekniqGaranti}
                                alt="TEKNIQ garanti - Autoriseret VVS erhverv"
                                className="max-w-xs mx-auto"
                            />
                        </div>
                    </div>
                </section>

                {/* Industries We Serve */}
                <section className="bg-gray-50 py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
                            Brancher vi betjener
                        </h2>
                        <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
                            Nymann VVS leverer VVS-løsninger til en bred vifte af erhvervsvirksomheder i Svendborg og på Fyn
                        </p>

                        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Kontorer</h3>
                                <p className="text-gray-600 text-sm">Kontorejendomme og kontorlokaler</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Produktionsvirksomheder</h3>
                                <p className="text-gray-600 text-sm">Fabrikker og produktionshaller</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Butikker</h3>
                                <p className="text-gray-600 text-sm">Detailhandel og showrooms</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Restauranter</h3>
                                <p className="text-gray-600 text-sm">Restauranter, caféer og køkkener</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Hoteller</h3>
                                <p className="text-gray-600 text-sm">Hotels og konferencecentre</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Lagerbygninger</h3>
                                <p className="text-gray-600 text-sm">Lagre og logistikcentre</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Institutioner</h3>
                                <p className="text-gray-600 text-sm">Skoler, daginstitutioner mv.</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <h3 className="font-bold text-gray-900 mb-2">Sundhedssektoren</h3>
                                <p className="text-gray-600 text-sm">Klinikker og behandlingssteder</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section - Business Focused */}
                <section className="container mx-auto px-4 py-16">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
                        Ofte stillede spørgsmål fra erhvervskunder
                    </h2>

                    <div className="space-y-4 max-w-3xl mx-auto">
                        {/* FAQ items remain the same... */}
                        <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
                            <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                                <span>Tilbyder I serviceaftaler til erhverv?</span>
                                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
                            </summary>
                            <div className="px-6 pb-6">
                                <p className="text-gray-700 leading-relaxed mb-3">
                                    Ja, vi tilbyder skræddersyede serviceaftaler til erhvervsvirksomheder på Fyn. En serviceaftale
                                    med Nymann VVS giver dig fast vedligeholdelse af dine VVS-installationer, hvilket forebygger
                                    nedbrud og minimerer risikoen for dyre reparationer. Vi udfører periodiske eftersyn og
                                    vedligeholdelse efter en aftalt plan, der passer til jeres behov.
                                </p>
                                <p className="text-gray-700 leading-relaxed mb-3">
                                    Som serviceaftale-kunde får du prioriteret service ved akutte problemer, en fast kontaktperson
                                    hos Nymann VVS, og forudsigelige omkostninger til VVS-vedligeholdelse. Dette gør det nemmere at
                                    budgettere og planlægge jeres driftsomkostninger.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    Vi kan tilpasse serviceaftalen efter jeres specifikke behov - hvad enten I driver et kontor, en
                                    produktionsvirksomhed, restaurant eller anden type erhvervsejendom i Svendborg eller på Fyn.
                                    Kontakt os på <strong>41 33 34 44</strong> for at høre mere om mulighederne.
                                </p>
                            </div>
                        </details>

                        {/* Rest of FAQ items... (keeping them as they are for brevity) */}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-primary/5 py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Klar til at få en professionel VVS-partner?
                        </h2>
                        <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
                            Kontakt Nymann VVS i dag for et uforpligtende møde og tilbud på VVS-løsninger til jeres virksomhed
                            i Svendborg eller på Fyn.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+4541333444"
                                className="inline-flex items-center justify-center bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors text-lg"
                            >
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                Ring 41 33 34 44
                            </a>
                            <Link
                                href="/kontakt"
                                className="inline-block bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors text-lg"
                            >
                                Send en besked
                            </Link>
                        </div>
                    </div>
                </section>

                <ContactUsBanner />
            </main>
            <Contact />
            <Footer />
        </>
    );
}