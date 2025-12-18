'use client'

import React from 'react';
import Image, { StaticImageData } from 'next/image';

// Logos
import A3 from '../../../../../public/assets/samarbejdspartnere/3A.png';
import KKNielsen from '../../../../../public/assets/samarbejdspartnere/Tømrermestre K-K Nielsen Aps.png';
import GROHE from '../../../../../public/assets/samarbejdspartnere/GROHE.svg';
import Skelmose from '../../../../../public/assets/samarbejdspartnere/Skelmose-white.png';
import IFO from '../../../../../public/assets/samarbejdspartnere/ifoe-logo.svg';
import ElVandVarme from '../../../../../public/assets/samarbejdspartnere/ElVandVarmer.webp';
import Oase from '../../../../../public/assets/samarbejdspartnere/denGrønneOaseLogo.svg';
import BD from '../../../../../public/assets/samarbejdspartnere/BD.svg';

interface Customer {
    logo: StaticImageData;
    name: string;
    linkto: string;
}

export default function CustomerReviews() {
    const customers: Customer[] = [
        { logo: A3, name: '3A', linkto: 'https://3a.dk/' },
        { logo: GROHE, name: 'GROHE', linkto: 'https://www.grohe.dk/' },
        { logo: Oase, name: 'DEN GRØNNE OASE', linkto: 'https://xn--dengrnneoase-zjb.dk/' },
        { logo: BD, name: 'BD', linkto: 'https://www.bd.dk/' },
        { logo: KKNielsen, name: 'Tømrermestre K-K Nielsen ApS', linkto: 'https://k-k-nielsen.dk/' },
        { logo: Skelmose, name: 'SKELMOSE TØMRER & SNEDKER', linkto: 'https://xn--skelmose-tmrer-zqb.dk/' },
        { logo: IFO, name: 'IFO', linkto: 'https://www.ifo.dk/' },
        { logo: ElVandVarme, name: 'ElVandVarme', linkto: 'https://elvandvarmer.dk/' },
    ];

    return (
        <section className="bg-gray-100 py-14 px-4">
            <div className="mx-auto">
                <h2 className="text-center text-3xl font-bold text-gray-800">Nogle af vores Samarbejds Partnere</h2>
                <div className="border border-primary mx-auto w-24 mt-3"></div>

                <div className="flex flex-wrap justify-center items-center gap-8 mt-6">
                    {customers.map((customer, index) => (
                        <a
                            href={customer.linkto}
                            key={index}
                            className="flex items-center justify-center my-4 transition-transform duration-300 hover:scale-110"
                        >
                            <div className="relative w-20 sm:w-24 md:w-28 lg:w-45 h-20 sm:h-20 md:h-24 lg:h-28">
                                <Image
                                    src={customer.logo}
                                    alt={customer.name}
                                    fill
                                    className="object-contain"
                                    loading="lazy"
                                />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
