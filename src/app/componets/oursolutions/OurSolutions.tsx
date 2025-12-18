'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
interface ServiceContent {
    id: number;
    title: string;
    text: string;
    imageUrl: string;
}

export interface ServicePage {
    id: number;
    iconURL: string;
    title: string;
    subtitle: string;
    content: ServiceContent;
}

export default function OurSolutions() {
    const [services, setServices] = useState<ServicePage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch('https://ram-insight.com/api/ServicePages');

                if (!response.ok) {
                    throw new Error('Failed to fetch services');
                }

                const data = await response.json();
                setServices(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return (
            <section id="our-solutions" className="bg-white py-12 pt-20 mb-20">
                <div className="mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        Udforsk vores services og løsninger
                    </h2>
                    <div className="text-center text-gray-600">Indlæser services...</div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="our-solutions" className="bg-white py-12 pt-20 mb-20">
                <div className="mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        Udforsk vores services og løsninger
                    </h2>
                    <div className="text-center text-red-600">Kunne ikke indlæse services</div>
                </div>
            </section>
        );
    }

    return (
        <section id="our-solutions" className="bg-white py-12 pt-20 mb-20">
            <div className="mx-auto px-6">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    Udforsk vores services og løsninger
                </h2>
                <p className="text-lg text-gray-700 mb-10 text-center max-w-4xl mx-auto">
                    Vi tilbyder solidt VVS-arbejde til dig, der ønsker en lokal fagmand
                    med fokus på god kommunikation, kvalitet og tillid. Hver opgave bliver
                    udført med omhu – uanset om det handler om reparation, installation
                    eller rådgivning.
                </p>
                <div className="container mx-auto flex flex-wrap justify-center gap-5 items-stretch">
                    {services.map((service) => {
                        // Use subtitle if available, otherwise use content.title
                        const displayTitle = service.content.title;

                        return (
                            <Link
                                href={`/services/${service.title}`}
                                key={service.id}
                                className="cursor-pointer w-64 bg-gray-100 p-3 rounded-md shadow-md hover:shadow-lg duration-400 flex flex-col items-center text-center border border-transparent hover:border-primary"
                            >
                                <Image
                                    src={service.iconURL.trim()}
                                    alt={displayTitle}
                                    width={48}
                                    height={48}
                                    className="w-20 h-20 mb-4"
                                    loading="lazy"
                                />
                                <h4 className="text-sm sm:text-base md:text-md font-semibold">
                                    {displayTitle}
                                </h4>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}