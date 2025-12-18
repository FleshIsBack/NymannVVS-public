import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/app/componets/navbar/Navbar';
import Footer from '@/app/componets/footer/Footer';
import CookieConsentBanner from '@/app/componets/CookieConsentBanner/CookieConsentBanner';

export const metadata: Metadata = {
    title: 'Side ikke fundet - 404 | Nymann VVS',
    description: 'Den side du leder efter findes ikke. Find VVS-services i Svendborg, kontakt os eller gå tilbage til forsiden.',
    robots: {
        index: false,
        follow: true,
    },
};

export default function NotFound() {
    return (
        <>
            <CookieConsentBanner />
            <Navbar />

            <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
                <div className="container mx-auto max-w-4xl">

                    {/* 404 Hero */}
                    <div className="text-center mb-12">
                        <div className="inline-block mb-6">
                            <div className="text-9xl font-bold text-primary/20">404</div>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Siden blev ikke fundet
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Vi kunne desværre ikke finde den side, du leder efter. Den kan være flyttet,
                            slettet eller måske har du tastet en forkert adresse.
                        </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white border-2 border-gray-200 rounded-lg p-8 mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                            Hvad kan du gøre nu?
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-lg mb-2">Gå til forsiden</h3>
                                <p className="text-gray-600 mb-4">
                                    Start forfra og find den information du søger
                                </p>
                                <Link
                                    href="/"
                                    className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                                >
                                    Gå til forsiden
                                </Link>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-lg mb-2">Ring til os</h3>
                                <p className="text-gray-600 mb-4">
                                    Kontakt os direkte, så hjælper vi dig videre
                                </p>
                                <a
                                    href="tel:+4541333444"
                                    className="inline-block bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                                >
                                    Ring 41 33 34 44
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Popular Pages */}
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                            Populære sider
                        </h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <Link
                                href="/"
                                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary hover:shadow-md transition-all group"
                            >
                                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors">
                                    Forside
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Se alle vores VVS-services på Fyn
                                </p>
                            </Link>

                            <Link
                                href="/om-os"
                                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary hover:shadow-md transition-all group"
                            >
                                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors">
                                    Om os
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Læs om vores 30+ års erfaring med VVS
                                </p>
                            </Link>

                            <Link
                                href="/kontakt"
                                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary hover:shadow-md transition-all group"
                            >
                                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors">
                                    Kontakt
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Send os en besked eller ring til os
                                </p>
                            </Link>

                            <Link
                                href="/services"
                                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary hover:shadow-md transition-all group"
                            >
                                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors">
                                    Services
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Se alle vores VVS-ydelser
                                </p>
                            </Link>

                            <Link
                                href="/references"
                                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary hover:shadow-md transition-all group"
                            >
                                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors">
                                    Referencer
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Se vores tidligere projekter
                                </p>
                            </Link>

                            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                                <h3 className="font-bold text-lg mb-2 text-gray-900">
                                    Brug for hjælp?
                                </h3>
                                <p className="text-gray-600 text-sm mb-3">
                                    Vi står klar til at hjælpe dig
                                </p>
                                <a
                                    href="tel:+4541333444"
                                    className="text-primary font-semibold text-sm hover:underline"
                                >
                                    Ring 41 33 34 44 →
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Search Suggestions */}
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">
                            Søger du efter VVS-hjælp i Svendborg?
                        </h2>
                        <p className="text-gray-700 mb-6">
                            Nymann VVS er din autoriserede VVS-installatør på Fyn med over 30 års erfaring.
                            Vi udfører alt VVS-arbejde i Svendborg, Nyborg, Ringe, Faaborg og resten af Fyn.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/"
                                className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                            >
                                Se vores services
                            </Link>
                            <Link
                                href="/kontakt"
                                className="inline-block bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
                            >
                                Kontakt os
                            </Link>
                        </div>
                    </div>

                    {/* SEO-friendly content */}
                    <div className="mt-12 text-center text-sm text-gray-500">
                        <p>
                            Nymann VVS ApS | Autoriseret VVS-installatør | Svendborg, Fyn |
                            <a href="tel:+4541333444" className="text-primary hover:underline ml-1">41 33 34 44</a>
                        </p>
                    </div>

                </div>
            </main>

            <Footer />
        </>
    );
}