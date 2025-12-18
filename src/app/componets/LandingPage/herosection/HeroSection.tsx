'use client';

import Link from 'next/link';
import Image from 'next/image';
import heroImage from '../../../../../public/assets/banner_services.webp'; // Adjust the path as necessary

export default function HeroSection() {
    return (
        <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <Image
                    src={heroImage}
                    alt="VVS Hero"
                    priority
                    fill
                    sizes="100vw"
                    className="object-cover"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
                <div className="max-w-[700px]">
                    <h1 className="mb-6 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
                        Autoriseret <span className="text-primary">VVS&apos;er</span> i <br /> Svendborg <br /> - Vi kører på hele Fyn
                    </h1>
                    <p className="text-lg md:text-xl mt-4 text-white drop-shadow-md">
                        Er du interesseret i at høre mere om, hvordan du sikrer, der er ordentlige VVS-installationer i dit nybyggeri eller renoveringsprojekt?
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-5 gap-4 mt-8 w-full">
                        <button
                            onClick={() => {
                                const section = document.getElementById('our-solutions');
                                if (section) {
                                    section.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="cursor-pointer w-full sm:w-auto px-6 py-3 rounded-full border-2 border-white text-white font-medium bg-transparent hover:bg-white hover:text-black transition duration-300 shadow-lg hover:shadow-xl"
                        >
                            Vores Services
                        </button>

                        <Link href="/kontakt" className="w-full sm:w-auto">
                            <button className="cursor-pointer w-full sm:w-auto px-6 py-3 rounded-full border-2 border-primary text-white font-medium bg-primary hover:bg-white hover:text-primary transition duration-300 shadow-lg hover:shadow-xl">
                                Kontakt os
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}