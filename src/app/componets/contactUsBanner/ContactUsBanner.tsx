'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiPhone } from 'react-icons/fi';

export default function ContactUsBanner() {
    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) return null;

    return (
        <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end space-y-2">

            {/* Mobile: Bigger Phone icon + number */}
            <a
                href="tel:+4589885060"
                className="sm:hidden flex items-center bg-primary text-white px-4 py-3 rounded-full shadow-lg hover:bg-primary/90 transition"
            >
                <FiPhone size={24} className="mr-3" />
                <span className="text-base font-semibold">41 33 34 44</span>
            </a>

            {/* Desktop: Full Banner */}
            <div className="hidden sm:flex flex-col items-center bg-white rounded-xl shadow-xl w-72 p-4 text-center border border-gray-200 relative">

                {/* Close button */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-2 right-3 text-gray-400 hover:text-gray-600 text-sm cursor-pointer"
                    aria-label="Luk"
                >
                    ✕
                </button>

                {/* Phone */}
                <p className="text-sm text-gray-600">Ring</p>
                <p className="text-2xl font-bold text-primary leading-tight">
                    <a href="tel:+4589885060">41 33 34 44</a>
                </p>

                {/* Hours */}
                <p className="text-xs text-gray-500 mt-2">Man-fre: 07:00 - 16:00</p>
                <p className="text-xs text-gray-500">Weekend: Efter aftale</p>

                <Link href="/kontakt" className="w-full sm:w-auto">
                    <button className="cursor-pointer w-full sm:w-auto mt-4 px-4 py-2 rounded-full border border-primary text-white font-medium bg-primary hover:bg-white hover:text-primary transition duration-300 shadow-sm hover:shadow-md">
                        Kontakt os
                    </button>
                </Link>
            </div>
        </div>
    );
}
