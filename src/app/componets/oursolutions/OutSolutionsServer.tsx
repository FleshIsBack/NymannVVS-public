import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ServiceContent {
    id: number;
    title: string;
    text: string;
    imageUrl: string;
}

interface ServicePage {
    id: number;
    iconURL: string;
    title: string;
    subtitle: string;
    content: ServiceContent;
}

interface OurSolutionsServerProps {
    services: ServicePage[];
}

export default function OurSolutionsServer({ services }: OurSolutionsServerProps) {
    // Fallback content if services fail to load - still SEO friendly
    const fallbackServices = [
        {
            id: 1,
            title: "Generel VVS-service",
            iconURL: "https://ram-insight.com/storage/General%20VVS%20service.png",
            content: { title: "General VVS service" }
        },
        {
            id: 2,
            title: "VVS installationer",
            iconURL: "https://ram-insight.com/storage/VVS%20installationer.png",
            content: { title: "VVS installationer" }
        },
        {
            id: 3,
            title: "Installation af varmepumpe",
            iconURL: "https://ram-insight.com/storage/Varmepumpe%20Installation.png",
            content: { title: "Installation af varmepumpe" }
        },
        {
            id: 4,
            title: "Gulvvarme installation",
            iconURL: "https://ram-insight.com/storage/Gulvarme%20service.png",
            content: { title: "Gulvvarme installation" }
        },
        {
            id: 5,
            title: "Service af fjernvarme",
            iconURL: "https://ram-insight.com/storage/Service%20Fjernvarme.png",
            content: { title: "Service af fjernvarme" }
        },
        {
            id: 6,
            title: "Radiatorudskiftning",
            iconURL: "https://ram-insight.com/storage/Radiatorudskiftning.png",
            content: { title: "Radiatorudskiftning" }
        },
        {
            id: 7,
            title: "VVS badeværelser",
            iconURL: "https://ram-insight.com/storage/VVS-nybyg&renovering.png",
            content: { title: "VVS badeværelser" }
        },
        {
            id: 8,
            title: "VVS Nybyg og Renovering",
            iconURL: "https://ram-insight.com/storage/VVS-badev%C3%A6relset.png",
            content: { title: "VVS Nybyg og Renovering" }
        },
    ];

    const displayServices = services.length > 0 ? services : fallbackServices;

    return (
        <section id="our-solutions" className="bg-white py-12 pt-20 mb-20">
            <div className="mx-auto px-6">
                {/* SEO-optimized heading structure */}
                <h2 className="text-3xl font-bold mb-6 text-center">
                    VVS Services i Svendborg og på hele Fyn
                </h2>

                {/* SEO-rich description with local keywords */}
                <div className="text-lg text-gray-700 mb-10 text-center max-w-4xl mx-auto">
                    <p className="mb-4">
                        Nymann VVS tilbyder professionelt VVS-arbejde til private og erhverv i
                        <strong> Svendborg, Nyborg, Ringe, Faaborg</strong> og resten af <strong>Fyn</strong>.
                        Med over <strong>30 års erfaring</strong> som autoriseret VVS-installatør leverer
                        vi kvalitet og pålidelig service til hver eneste kunde.
                    </p>
                    <p>
                        Vi udfører alt fra <strong>akut VVS-service</strong> og <strong>badeværelsesrenovering</strong> til
                        <strong> varmepumpeinstallation</strong>, <strong>gulvvarme</strong> og
                        <strong> afløbsrensning</strong>. Kontakt os i dag for en uforpligtende snak om dit projekt.
                    </p>
                </div>

                {/* Services grid - Responsive: 2 columns on mobile, 3 on tablet, 4 on desktop */}
                <div className="container mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                    {displayServices.map((service) => {
                        const displayTitle = service.content?.title || service.title;

                        return (
                            <Link
                                href={`/services/${service.title}`}
                                key={service.id}
                                className="cursor-pointer bg-gray-100 p-3 rounded-md shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center border border-transparent hover:border-primary"
                            >
                                <Image
                                    src={service.iconURL.trim()}
                                    alt={`${displayTitle} - VVS service i Svendborg`}
                                    width={80}
                                    height={80}
                                    className="w-16 h-16 sm:w-20 sm:h-20 mb-3 sm:mb-4"
                                    loading="lazy"
                                />
                                <h3 className="text-xs sm:text-sm md:text-base font-semibold leading-tight">
                                    {displayTitle}
                                </h3>
                            </Link>
                        );
                    })}
                </div>

                {/* Additional SEO content */}
                <div className="mt-12 max-w-4xl mx-auto text-gray-700">
                    <h3 className="text-2xl font-bold mb-4 text-center">
                        Hvorfor vælge Nymann VVS som din VVS-installatør?
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6 text-base">
                        <div>
                            <h4 className="font-semibold text-lg mb-2">
                                <span className="text-green-600 mr-2">✓</span>Autoriseret og forsikret
                            </h4>
                            <p>
                                Som autoriseret VVS-virksomhed overholder vi alle gældende regler og
                                sikrer dig det bedste håndværk.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-lg mb-2">
                                <span className="text-green-600 mr-2">✓</span>Lokal viden og erfaring
                            </h4>
                            <p>
                                Vi kender Fyn og har mange års erfaring med både nybyggeri og
                                renoveringsprojekter i området.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-lg mb-2">
                                <span className="text-green-600 mr-2">✓</span>Hurtig responstid
                            </h4>
                            <p>
                                Ved akutte VVS-problemer står vi klar til at hjælpe hurtigt.
                                Ring til os på <a href="tel:+4541333444" className="text-primary font-semibold">41 33 34 44</a>.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-lg mb-2">
                                <span className="text-green-600 mr-2">✓</span>Kvalitet og sikkerhed
                            </h4>
                            <p>
                                Vi bruger kun anerkendte materialer og arbejder efter de højeste standarder
                                for din tryghed.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Call-to-action */}
                <div className="text-center mt-10">
                    <Link
                        href="/kontakt"
                        className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
                    >
                        Få et uforpligtende tilbud
                    </Link>
                    <p className="mt-4 text-gray-600">
                        Eller ring direkte til os: <a href="tel:+4541333444" className="text-primary font-semibold text-xl">41 33 34 44</a>
                    </p>
                </div>
            </div>
        </section>
    );
}